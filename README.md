# Save Tabs by Domain (ZIP)

A lightweight Chrome extension that exports all currently open browser tabs into a single ZIP archive, automatically grouped by domain.

Each website receives its own folder containing Windows `.url` shortcut files and a downloaded favicon, making it easy to organize, archive, and revisit browsing sessions outside the browser.

## Features

* Saves tabs from all open browser windows
* Groups bookmarks by domain name
* Creates standard Windows `.url` Internet Shortcut files
* Downloads and stores favicons for each website
* Automatically resolves duplicate tab titles
* Removes emojis and invalid filename characters
* Dynamically limits filename lengths for Windows compatibility
* Generates timestamped ZIP archives
* Uses Manifest V3

## Example Output

```text
tabs_2026-06-27T14-30.zip

├── github.com/
│   ├── icon.png
│   ├── OpenAI ChatGPT.url
│   └── Repository Name.url
│
├── wikipedia.org/
│   ├── icon.png
│   └── Article Title.url
│
└── stackoverflow.com/
    ├── icon.png
    └── Question Title.url
```

## How It Works

The extension:

1. Enumerates all open Chrome windows and tabs.
2. Filters out non-HTTP/HTTPS URLs.
3. Groups tabs by their hostname.
4. Downloads a favicon for each domain using Google's favicon service.
5. Creates sanitized `.url` files using tab titles.
6. Packs everything into a ZIP archive using JSZip.
7. Starts an automatic download of the generated file.

## Installation

### Developer Mode

1. Download or clone this repository:

```bash
git clone https://github.com/yourusername/save-open-tabs-url.git
```

2. Open Chrome and navigate to:

```text
chrome://extensions
```

3. Enable **Developer Mode**.

4. Click **Load unpacked**.

5. Select the project directory.

The extension will now appear in the toolbar.

## Usage

1. Open all tabs you want to save.
2. Click the extension icon.
3. Press **Save tabs by domain (ZIP)**.
4. A ZIP archive containing all open tabs will be downloaded automatically.

## Technical Details

### Permissions

| Permission   | Purpose                       |
| ------------ | ----------------------------- |
| `tabs`       | Access open tabs              |
| `windows`    | Enumerate all browser windows |
| `downloads`  | Save generated ZIP files      |
| `<all_urls>` | Read URLs from all websites   |

### Technologies

* JavaScript (ES2020)
* Chrome Extension Manifest V3
* JSZip
* Google S2 Favicon API

## Filename Handling

The extension takes special care to produce Windows-compatible filenames:

* Removes emojis and non-BMP Unicode characters
* Replaces forbidden characters (`<>:"/\\|?*`)
* Trims control characters
* Dynamically limits filename length based on domain length
* Automatically appends numeric suffixes to duplicate names:

```text
Article.url
Article (1).url
Article (2).url
```

## License

This project is distributed under the MIT License. See `LICENSE` for details.
