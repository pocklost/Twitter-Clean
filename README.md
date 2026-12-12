# X/Twitter Cleanup | Hide Menu and Sidebar · Customizable Settings

A privacy-focused Chrome extension that cleans up the X/Twitter interface. Synced with the X/Twitter clean menu userscript 4.1: same hide rules, same centered larger post area, same four-language labels.

## 🔒 Privacy & Security

- **No data collection**: This extension does not collect, store, or transmit any personal data
- **Local operation**: All functionality runs locally within your browser
- **Minimal permissions**: Only the `storage` permission, plus host access to x.com / twitter.com
- **Content Security Policy**: Implements CSP for enhanced security
- **Open source**: Code is transparent and auditable

## ✨ Features

### Hide Elements
- Hide Grok icon actions (including the Grok dock button and image generation)
- Hide Premium sign-up and the Premium subscription card
- Hide Verified Orgs promotions
- Hide other promotional entries (Jobs, Premium Business, Ads)

### Navigation Customization
- Hide Explore, Notifications, Messages, Calls, Communities, History, Articles, Creators Studio
- Hide the floating chat button
- Hide muted account notices

### Layout Options
- Hide the right sidebar with a larger, window-centered post area (default width 800px, adjustable 400–1200px)
- The post column stays centered, the left navigation keeps its sticky scrolling, and the layout adapts to the window width
- The centered layout is skipped on chat pages and narrow windows
- Adjust right sidebar spacing

### Settings
- Changes apply instantly to open X tabs, no page reload needed
- Settings UI available in English, 繁體中文, 简体中文, and 日本語

## 🛡️ Permissions Explained

- **Storage**: Saves your UI preferences in Chrome sync storage
- **Host Permissions**: Only for twitter.com and x.com domains

## 📋 Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the extension folder
5. The extension will be available in your Chrome toolbar

Requires Chrome 105 or later (the hide rules use the CSS `:has()` selector).

## 🔧 Usage

1. Click the extension icon in your toolbar
2. Toggle what you want to hide; changes save and apply automatically
3. Visit Twitter/X to see the changes

## 🚫 What This Extension Does NOT Do

- Collect personal information
- Track browsing activity
- Send data to external servers
- Access your Twitter/X account data
- Modify your posts or interactions

## 🔍 Security Features

- Content Security Policy (CSP) implementation
- Minimal permission requests
- Local-only operation
- No external network requests
- Domain-restricted functionality

## 📄 Privacy Policy

This extension operates with complete privacy protection:
- No data collection or transmission
- All preferences stored locally
- No third-party integrations
- No tracking or analytics

For detailed information, see [privacy.html](privacy.html).

## 🛠️ Development

This extension is built with:
- Manifest V3
- Vanilla JavaScript
- Chrome Extension APIs
- CSS for UI modifications

Settings defaults and the page CSS live in `shared/settings.js`, shared by the content script, popup, and options page so they cannot drift apart.

## 📝 License

This project is open source. Please ensure you comply with Twitter/X's terms of service when using this extension.

## ⚠️ Disclaimer

This extension is not affiliated with Twitter/X. It's a third-party tool designed to improve user experience by hiding unwanted UI elements. Use at your own discretion and ensure compliance with platform terms of service.
