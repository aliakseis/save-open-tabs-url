document.getElementById("save").onclick = async () => {
    const zip = new JSZip();

    // Global counters for unique filenames
    const nameCounters = {};

    const windows = await chrome.windows.getAll({ populate: true });

    for (const win of windows) {
        for (const tab of win.tabs) {

            if (!tab.url || !tab.url.startsWith("http")) continue;

            const url = new URL(tab.url);

            // Minimal folder sanitizing (only path separators)
            const domain = sanitizeFolder(url.hostname);
            const folder = zip.folder(domain);

            // Fetch favicon (optional)
            try {
                const iconBlob = await fetch(
                    `https://www.google.com/s2/favicons?sz=64&domain=${url.hostname}`
                ).then(r => r.blob());

                folder.file("icon.png", iconBlob);
            } catch (e) {
                // Ignore favicon errors
            }

            // Base filename (sanitized, emoji removed, length-limited)
            const base = sanitizeFile(tab.title || tab.url, domain);

            // Unique filename
            const uniqueBase = uniqueName(base, nameCounters);

            const safeName = uniqueBase + ".url";

            // .url file content
            const content =
                `[InternetShortcut]\n` +
                `URL=${tab.url}\n` +
                `IconFile=icon.png\n` +
                `IconIndex=0\n`;

            folder.file(safeName, content);
        }
    }

    // ZIP filename with timestamp
    const now = new Date();
    const timestamp = now.toISOString().replace(/[:]/g, "-").slice(0, 16);
    const zipName = `tabs_${timestamp}.zip`;

    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);

    chrome.downloads.download({
        url,
        filename: zipName,
        conflictAction: "overwrite"
    });

    alert("Saved as ZIP!");
};

// Remove emoji and non-BMP characters (Windows cannot handle them)
function removeEmoji(str) {
    return str.replace(/[\u{1F000}-\u{1FFFF}]/gu, "");
}

// Minimal folder sanitizing (only path separators)
function sanitizeFolder(name) {
    return name.replace(/[\/\\]/g, "_");
}

// Filename sanitizing + dynamic length limit
function sanitizeFile(name, folderName) {
    // Remove emoji
    let safe = removeEmoji(name);

    // Remove Windows-forbidden characters
    safe = safe
        .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_")
        .trim();

    // Dynamic max length (shorter when folder name is long)
    const maxLen = Math.max(20, 120 - folderName.length);

    if (safe.length > maxLen)
        safe = safe.substring(0, maxLen);

    return safe || "tab";
}

// Unique filename generator: base, base (1), base (2), ...
function uniqueName(base, counters) {
    if (!counters[base]) {
        counters[base] = 1;
        return base;
    }
    const n = counters[base]++;
    return `${base} (${n})`;
}
