# MockChat Gen - WhatsApp Mockup Generator

A high-fidelity, client-side Single Page Application (SPA) for creating pixel-perfect WhatsApp conversation mockups with iOS and Android styling.

## 🚀 Features

- **Dual OS Support**: Switch between iOS and Android interfaces with accurate styling
- **Theme Toggle**: Light and Dark mode support
- **Customizable Header**: Set profile name, picture, and status
- **Status Bar Control**: Customize time, battery, signal strength, and WiFi
- **Message Management**: Add, edit, and delete messages as sender or receiver
- **Custom Backgrounds**: Upload custom wallpapers
- **Export Functionality**: Download conversations as high-quality PNG images
- **Real-time Preview**: See changes instantly in the phone preview

## 📋 Requirements

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎨 Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **html2canvas** - Image export
- **react-icons** - Icon library

## 📱 Usage

1. **Select OS**: Choose between iOS or Android styling
2. **Choose Theme**: Toggle between Light and Dark mode
3. **Configure Status Bar**: Set time, battery level, signal, and WiFi
4. **Setup Chat Header**: Add contact name, profile picture, and status
5. **Add Messages**: Type messages and add them as sender (green/blue) or receiver (gray/white)
6. **Customize Background**: Upload a custom wallpaper (optional)
7. **Export**: Click "Export as PNG" to download your mockup

## 🎯 Key Differences

### iOS Mode
- San Francisco font
- Blue sender bubbles (#007AFF)
- Gray receiver bubbles (#E5E5EA)
- Centered chat header
- Curved bubble tails

### Android Mode
- Roboto font
- Teal sender bubbles (#00A884)
- White receiver bubbles
- Left-aligned header with profile picture
- Material Design icons
- Squarer bubble corners

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## ⚠️ Disclaimer

This is a mockup generator tool. The generated images are for demonstration and design purposes only.
