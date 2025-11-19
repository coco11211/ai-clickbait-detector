# Contributing to AI Clickbait Detector

Thank you for your interest in contributing to AI Clickbait Detector! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, app version, etc.)

### Suggesting Features

Feature requests are welcome! Please:
- Check existing issues first
- Describe the feature and use case
- Explain why it would be valuable
- Consider providing mockups or examples

### Pull Requests

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-clickbait-detector.git
   cd ai-clickbait-detector
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make Your Changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

5. **Test Your Changes**
   ```bash
   npm run lint
   npm run build
   npm run dev  # Test the app
   ```

6. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add feature: description"
   ```

7. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   Then create a Pull Request on GitHub

## Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use meaningful variable names
- Keep functions small and focused
- Add JSDoc comments for public APIs

### File Structure

```
src/
├── electron/       # Backend (Electron main process)
│   ├── main.ts    # Entry point
│   ├── preload.ts # IPC bridge
│   └── detector.ts # AI engine
└── renderer/       # Frontend (React)
    ├── components/ # React components
    ├── styles/    # CSS files
    └── types/     # TypeScript definitions
```

### Component Guidelines

- One component per file
- Use functional components with hooks
- Keep components focused and reusable
- Extract common logic to custom hooks
- Use TypeScript interfaces for props

### Testing

While we don't have automated tests yet (contributions welcome!), please manually test:
- All UI interactions
- Different text inputs
- Theme switching
- Settings persistence
- Window behavior

### Performance

- Avoid unnecessary re-renders
- Debounce expensive operations
- Use React.memo for pure components
- Profile before optimizing

## Project Architecture

### Electron Main Process
- Window management
- IPC handlers
- Auto-updates
- System tray
- File system access

### Electron Renderer Process
- React UI
- User interactions
- State management
- Styling

### AI Detection Engine
- TensorFlow.js model
- NLP analysis
- Feature extraction
- Scoring algorithm

### IPC Communication
```typescript
// Renderer -> Main
window.electronAPI.analyzeText(text)

// Main -> Renderer
mainWindow.webContents.send('update-status', status)
```

## Building and Packaging

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Package for Windows
```bash
npm run dist
```

## Commit Message Guidelines

Use clear, descriptive commit messages:

- `feat: Add new feature`
- `fix: Fix bug in component`
- `docs: Update documentation`
- `style: Format code`
- `refactor: Restructure code`
- `test: Add tests`
- `chore: Update dependencies`

## Questions?

- Open an issue for questions
- Check existing issues and PRs
- Read the README first

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
