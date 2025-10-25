# SamedBlocker

A browser extension that blocks ads, trackers, and pop-ups. Named after myself.
**Works with:** Chrome, Edge, Brave, Opera and other Chromium-based browsers.

<img width="305" height="333" alt="image" src="https://github.com/user-attachments/assets/5ba3d662-673b-4034-a7e8-b693020d098f" />

## Download

Download the extension from GitHub:
- Click the green "Code" button on this page and select "Download ZIP"
- Extract the ZIP file to a location on your computer

Or clone with git:
```bash
git clone https://github.com/SBalcioglu/SamedBlocker.git
```

## Installation

1. Open your browser and go to the extensions page:
   - Chrome/Brave: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Opera: `opera://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the `SamedBlocker` directory
5. Done! The SamedBlocker icon will appear in your toolbar

## Usage

Click the SamedBlocker icon to:
- View how many ads have been blocked
- Enable/disable the ad blocker
- See the current status (Active/Disabled)

## Features

- Blocks common ad networks (Google Ads, DoubleClick, Facebook trackers, etc.)
- Hides ad elements from web pages
- Real-time blocked ads counter
- Clean popup interface with your SB initials

## Customization

To regenerate icons with different initials, edit `generate_icons.py` and run:
```bash
python3 generate_icons.py
```

To add more blocking rules, edit `rules.json`.
