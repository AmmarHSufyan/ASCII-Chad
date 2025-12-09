# ASCII Chad

An interactive web-based ASCII art mosaic generator that converts video and image content into ASCII art in real-time.

## Features

- **Real-time ASCII Conversion**: Convert video frames to ASCII art using p5.js
- **Interactive Canvas**: Display and manipulate ASCII art visualizations
- **Video Support**: Play and process video files with ASCII transformation
- **Recording Capability**: Record ASCII art animations as video files
- **Customizable Characters**: Use custom character sets for ASCII rendering
- **Multiple Demos**: Several HTML files showcasing different variations and use cases

## Project Structure

- `sketch.js` - Main p5.js sketch with ASCII art generation logic
- `index.html` - Primary HTML interface
- `index2.html`, `index3.html`, `index4.html` - Alternative demos and variations
- `recordCanvas.js` - Canvas recording utilities
- `download.js` - Download functionality for generated content
- `CCapture.js` - Capture and recording library
- `webm-writer-0.2.0.js` - WebM video format writer

## Getting Started

1. Clone this repository
2. Open any of the HTML files in a modern web browser
3. The application will automatically initialize and display ASCII art from the video source
4. Use the interactive controls (buttons and input fields) to modify parameters

## Requirements

- Modern web browser with HTML5 Canvas support
- p5.js library (loaded via CDN)

## Usage

The application uses:
- **Canvas**: 2000x2000 pixel display
- **Cell Grid**: Configurable cell width (86px) and height (80px)
- **ASCII Characters**: Custom character set for rendering: `PLp0@8xTthH<>|(){}[]/$-+=~\`';:,._ DXCBTl\\`
- **Video Input**: Loads and processes video.mp4 file

## Future Enhancements

- Add live camera/webcam input support
- Implement real-time character set customization UI
- Enhance video recording quality options
- Add export formats (PNG, GIF, WebM)
- Create mobile-responsive version

## License

MIT

## Author

Created by Ammar
