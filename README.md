# ClipForge - Professional Offline Video Editor

> **Production-ready iOS-first video editing app built with React Native**

ClipForge is a LumaFusion-class offline video editor featuring multi-track editing, LUTs, transitions, titles, and professional export options. Built entirely with JavaScript/React Native tooling for maximum maintainability.

## Features

### Core Editing
- **Multi-track timeline** with unlimited video, audio, and title tracks
- **Professional transitions** - crossfade, wipe, slide, zoom, and more
- **LUT color grading** - Real-time color correction with industry-standard LUTs
- **Text overlays** - Animated titles and lower thirds
- **Audio mixing** - Multi-track audio with waveform visualization
- **Transform tools** - Position, scale, rotation, opacity controls

### Offline-First Architecture
- ✅ Works completely offline - no internet required
- ✅ All data stored locally with SQLite/WatermelonDB
- ✅ Local proxy generation for smooth 60fps scrubbing
- ✅ Privacy-first - your data never leaves your device

### Performance
- **60fps timeline scrubbing** with optimized proxy media
- **Physics-based animations** using Reanimated 3
- **Gesture-first UX** with haptic feedback
- **Efficient rendering** with AVFoundation GPU pipeline

### Monetization
- **Pro Pack** - Unlock advanced features
- **Transition Packs** - Professional transition libraries
- **LUT Packs** - Cinematic color grades
- **Template Packs** - Animated title templates

## Tech Stack

- **React Native** 0.75+ with New Architecture (Fabric/TurboModules)
- **TypeScript** for type safety
- **Reanimated 3** for buttery-smooth 60fps animations
- **React Native Skia** for custom rendering and effects
- **React Navigation** native-stack for navigation
- **Zustand** for state management
- **WatermelonDB** for offline-first data persistence
- **AVFoundation** bridges for video processing
- **react-native-iap** for In-App Purchases

## Project Structure

```
ClipForge/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── TimelineClip.tsx
│   │   ├── Waveform.tsx
│   │   ├── ProjectCard.tsx
│   │   └── SplashScreen.tsx
│   ├── screens/          # Main app screens
│   │   ├── ProjectsScreen.tsx
│   │   ├── EditorScreen.tsx
│   │   ├── LibraryScreen.tsx
│   │   ├── ExportScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── store/            # Zustand state management
│   │   ├── library.ts
│   │   ├── timeline.ts
│   │   ├── tools.ts
│   │   ├── render.ts
│   │   └── iap.ts
│   ├── theme/            # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   └── spacing.ts
│   ├── types/            # TypeScript definitions
│   │   ├── database.ts
│   │   ├── components.ts
│   │   └── store.ts
│   ├── utils/            # Utility functions
│   │   ├── animations.ts  # Reanimated worklets
│   │   ├── skia.ts       # Skia helpers
│   │   └── gestures.ts   # Gesture handlers
│   └── navigation/       # Navigation setup
│       └── AppNavigator.tsx
├── ios/                  # iOS native code
├── android/             # Android native code
└── App.tsx              # Root component
```

## Development Setup

### Prerequisites
- Node.js >= 18
- Xcode 15+ (for iOS)
- CocoaPods
- React Native CLI

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd ClipForge

# Install dependencies
npm install

# iOS setup
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Available Scripts

```bash
npm start          # Start Metro bundler
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type checking
npm test           # Run Jest tests
```

## Architecture

### State Management
ClipForge uses **Zustand** for lightweight, performant state management:
- `libraryStore` - Projects and media library
- `timelineStore` - Timeline playback and editing
- `toolsStore` - Editor tools and preferences
- `renderStore` - Export queue and rendering
- `iapStore` - In-app purchase management

### Data Layer
**WatermelonDB** provides offline-first data persistence:
- Projects, Sequences, Tracks, Clips
- LUTs and color presets
- Export jobs and settings
- User preferences

### Animation System
**Reanimated 3** powers all animations:
- Gesture-driven timeline scrubbing
- Press feedback with spring physics
- Card morphs and transitions
- Particle effects (splash screen)

### Rendering Pipeline
**AVFoundation + Skia** for video processing:
- GPU-accelerated color grading
- Real-time LUT application
- Waveform generation
- Timeline visualization

## Design System

### Colors
- Accessible palette with light/dark variants
- Semantic colors (success, warning, error, info)
- Timeline-specific colors for clip types

### Typography
- SF Pro Text/Display
- Dynamic Type support
- Accessible font scaling

### Spacing
- 8pt grid system
- Consistent padding/margins
- Large hit targets (44pt minimum)

### Animations
- Spring configs: gentle, medium, bouncy
- Duration presets: fast (150ms), normal (250ms), slow (350ms)
- Physics-based motion for natural feel

## Performance Considerations

### Timeline Scrubbing
- Proxy media generated on import (720p max)
- Throttled waveform rendering
- Virtualized clip rendering
- 60fps maintained during playback

### Memory Management
- Clip unloading when offscreen
- Waveform data caching
- Thumbnail generation with size limits

### Export Optimization
- Background rendering with progress callbacks
- Chunk-based encoding to avoid memory spikes
- Quality presets: low, medium, high, ultra

## Accessibility

- **VoiceOver** support throughout
- **Dynamic Type** scaling
- **Semantic labels** on all interactive elements
- **Haptic feedback** for actions
- **High contrast** mode support

## License

Proprietary - All rights reserved

## Credits

Built with React Native, Reanimated, and Skia.
Designed for professional video editors who demand offline reliability.

---

**ClipForge** - Professional video editing, anywhere, anytime.
