# AI Clickbait Detector

A production-ready Windows 11 desktop application that uses advanced AI and machine learning to detect clickbait in text, headlines, and articles.

![AI Clickbait Detector](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%2011-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

### 🤖 AI-Powered Detection
- Advanced machine learning model using TensorFlow.js
- Natural language processing with sentiment analysis
- Real-time text analysis with confidence scores
- Batch analysis support for multiple texts

### 🎨 Modern Windows 11 UI
- Native Windows 11 design language
- Light and dark theme support
- Smooth animations and transitions
- Responsive and intuitive interface

### 📊 Comprehensive Analysis
- Detailed clickbait score (0-100)
- Feature detection (emotional words, suspense, superlatives, etc.)
- Confidence levels for predictions
- Actionable suggestions for improvement

### 🔔 Smart Features
- Auto-analyze as you type
- Analysis history with export
- Desktop notifications for high clickbait scores
- Adjustable sensitivity settings

### 🔄 Auto-Updates
- Automatic update checking
- Background downloads
- Seamless update installation
- Version management

### 💾 Local Storage
- Persistent settings
- Analysis history tracking
- No data sent to external servers
- Complete privacy

## Installation

### Prerequisites
- Windows 11 (64-bit)
- 4GB RAM minimum
- 200MB free disk space

### Install from Release
1. Download the latest installer from the [Releases](https://github.com/coco11211/ai-clickbait-detector/releases) page
2. Run `AI-Clickbait-Detector-1.0.0-x64.exe`
3. Follow the installation wizard
4. Launch from Start Menu or Desktop shortcut

### Build from Source

#### Requirements
- Node.js 18 or higher
- npm 9 or higher
- Git

#### Steps
```bash
# Clone the repository
git clone https://github.com/coco11211/ai-clickbait-detector.git
cd ai-clickbait-detector

# Install dependencies
npm install

# Build the application
npm run build

# Package for Windows
npm run package

# The installer will be in the release/ directory
```

## Development

### Setup Development Environment
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# The app will open with hot-reload enabled
```

### Available Scripts
- `npm run dev` - Start development mode with hot reload
- `npm run build` - Build the application for production
- `npm run package` - Create Windows installer
- `npm run dist` - Build and package in one step
- `npm run lint` - Lint TypeScript code
- `npm run clean` - Clean build artifacts

### Project Structure
```
ai-clickbait-detector/
├── src/
│   ├── electron/          # Electron main process
│   │   ├── main.ts       # Main process entry
│   │   ├── preload.ts    # Preload script for IPC
│   │   └── detector.ts   # AI detection engine
│   └── renderer/          # React frontend
│       ├── components/   # React components
│       ├── styles/       # CSS stylesheets
│       ├── types/        # TypeScript definitions
│       └── main.tsx      # React entry point
├── build/                 # Build resources (icons)
├── public/               # Static assets
├── dist/                 # Compiled output
└── release/              # Packaged installers
```

## How It Works

### AI Detection Engine

The clickbait detector uses a multi-faceted approach:

1. **Machine Learning Model**
   - Neural network trained on clickbait patterns
   - TensorFlow.js for in-browser inference
   - Features: punctuation, sentiment, structure

2. **Natural Language Processing**
   - Tokenization and text analysis
   - Sentiment scoring
   - Keyword detection

3. **Rule-Based Analysis**
   - Pattern matching for common clickbait phrases
   - Structural analysis (word count, caps, punctuation)
   - Emotional language detection

4. **Feature Detection**
   - Excessive punctuation (!!!, ???)
   - All-caps words
   - Numbers and lists
   - Emotional/sensational words
   - Questions and suspense
   - Superlatives and absolutes

### Scoring System

- **0-20**: Not clickbait - Professional, factual content
- **20-40**: Low clickbait - Minor attention-getting elements
- **40-60**: Moderate clickbait - Some sensational language
- **60-80**: High clickbait - Strong attention-seeking patterns
- **80-100**: Extreme clickbait - Multiple clickbait indicators

## Usage

### Analyzing Text

1. **Single Analysis**
   - Paste or type text in the input area
   - Click "Analyze" or enable auto-analyze
   - Review the results and suggestions

2. **Auto-Analyze**
   - Enable in Settings
   - Analysis happens as you type
   - 500ms debounce for performance

3. **Viewing History**
   - Click "History" tab
   - See all previous analyses
   - Export history as JSON

### Settings

- **Theme**: Switch between light and dark mode
- **Auto-Analyze**: Enable/disable real-time analysis
- **Sensitivity**: Adjust detection threshold (0-100%)
- **Updates**: Check for application updates

## Privacy & Security

- ✅ All analysis performed locally
- ✅ No data sent to external servers
- ✅ No user tracking or analytics
- ✅ Open source and auditable
- ✅ Secure IPC with context isolation

## Technologies Used

### Frontend
- React 18
- TypeScript
- CSS3 with CSS Variables
- Vite for bundling

### Backend
- Electron 28
- TensorFlow.js Node
- Natural (NLP library)
- Sentiment Analysis

### Build & Distribution
- electron-builder
- NSIS installer
- Auto-updater support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Known Limitations

- Currently optimized for English language only
- Requires internet connection for initial updates only
- Windows 11 only (cross-platform support planned)

## Roadmap

- [ ] Multi-language support
- [ ] Browser extension version
- [ ] macOS and Linux support
- [ ] Batch file analysis
- [ ] API for developers
- [ ] Custom training data
- [ ] Cloud sync (optional)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/coco11211/ai-clickbait-detector/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/coco11211/ai-clickbait-detector/discussions)
- 📧 **Contact**: Create an issue for any questions

## Acknowledgments

- TensorFlow.js team for ML capabilities
- Natural library for NLP features
- Electron team for the framework
- The open-source community

---

Made with ❤️ for a better internet

**Note**: This tool is designed to help identify potential clickbait patterns. It should be used as a guide, not absolute truth.
