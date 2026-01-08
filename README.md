# Text Editor Desktop

A simple, cross-platform desktop text editor built with Electron, featuring a clean interface and essential editing capabilities.

## Features

- **Clean Interface**: Modern UI built with Photon CSS framework
- **Font Size Controls**: Increase/decrease text size with toolbar buttons
- **File Operations**: Save files with native file dialogs
- **Cross-Platform**: Works on Windows, macOS, and Linux
- **Keyboard Shortcuts**: Standard shortcuts for save operations (Ctrl+S, Ctrl+Shift+S)
- **Native Menus**: Platform-appropriate application menus

## Tech Stack

- **Framework**: Electron 38.2.2
- **UI Framework**: Photon CSS
- **Language**: JavaScript (ES Modules)
- **Package Manager**: Yarn 4.10.3
- **Node Version**: 22.20.0

## Prerequisites

- Node.js 22.20.0 or later
- Yarn 4.10.3 or later

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd text-editor-desktop
   ```

2. Install dependencies:

   ```bash
   yarn install
   ```

## Usage

### Development

Run the application in development mode:

```bash
yarn start
```

This launches the Electron application with deprecation warnings enabled for debugging.

### File Operations

- **Save**: Click the Save button or use `Ctrl+S` to save the current file
- **Save As**: Use `Ctrl+Shift+S` to save with a new filename/location
- **Font Size**: Use the +/- buttons in the toolbar to adjust text size

### Menus

The application includes standard menus for:

- File operations (Save, Save As, Quit)
- Edit operations (Undo, Redo, Cut, Copy, Paste, Select All)
- View options (Reload, Developer Tools, Zoom controls)
- Window management

## Project Structure

```
text-editor-desktop/
├── main.js              # Main Electron process
├── preload.js           # Preload script for security
├── renderer.js          # Renderer process logic
├── index.html           # Main UI layout
├── package.json         # Project configuration
├── yarn.lock            # Dependency lock file
├── .yarnrc.yml          # Yarn configuration
├── css/
│   └── photon.css       # UI styling framework
└── fonts/               # Photon icon fonts
    ├── photon-entypo.eot
    ├── photon-entypo.svg
    ├── photon-entypo.ttf
    └── photon-entypo.woff
```

## Development Notes

### Known Issues

If you encounter `DEP0180` deprecation warnings related to `fs.Stats`, ensure your `.yarnrc.yml` is configured correctly:

```yaml
nodeLinker: node-modules
```

Then reinstall dependencies:

```bash
yarn install
```

## Building for Distribution

To build the application for distribution:

1. Install electron-builder:

   ```bash
   yarn add -D electron-builder
   ```

2. Build for your platform:

   ```bash
   yarn dist
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

Copyright © 2026 Johnson Elugbadebo. All rights reserved.

See [LICENSE](LICENSE) for details.

## Author

Johnson Elugbadebo
