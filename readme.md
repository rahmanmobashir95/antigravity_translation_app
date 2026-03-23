# LinguistAI | Real-Time Voice Translator (En-Fi)

LinguistAI is a high-performance, premium web application designed for seamless voice-to-text translation between **English** and **Finnish**. It leverages the browser's native **Web Speech API** for ultra-low latency transcription and the **MyMemory API** for real-time translation.

## 🌟 Key Features
- **Live Voice Processing**: Captured audio is transcribed instantly as you speak.
- **Bi-directional Translation**: Easily toggle between translating **English to Finnish** or **Finnish to English**.
- **Modern UI**: A premium, responsive design featuring glassmorphism, animated gradients, and high-quality typography.
- **Privacy Focused**: Uses client-side speech recognition where possible (browser-dependent).

---

## 🚀 How to Use

### 1. Launch the Application
- **Directly**: Open the `index.html` file in your web browser (Google Chrome or Microsoft Edge recommended).
- **Via Server**: If you have Node.js installed, run `npm install` and then `npm run dev` to start a local development server.

### 2. Grant Permissions
- Click the **"Start Listening"** button.
- A browser prompt will appear asking for **Microphone Access**. Click **"Allow"**.

### 3. Translate
- **Speak Clearly**: Your words will appear in the "Original" box in real-time.
- **View Results**: The translation will appear in the "Translation" box almost instantly.
- **Switch Languages**: Click the toggle button (⇄) at the top to swap between English and Finnish.

---

## 🛠️ Technical Implementation
- **Frontend**: HTML5, Vanilla CSS3 (Custom properties, Keyframe animations).
- **Logic**: Vanilla JavaScript (ES6+).
- **Speech-To-Text**: `window.SpeechRecognition` (Web Speech API).
- **Translation Engine**: MyMemory Translated API integration.
- **Development**: Powered by Vite for fast builds (optional).

## ⚠️ Important Notes
- **Browser Compatibility**: Requires **Google Chrome** or **Microsoft Edge** for stable voice recognition support.
- **Internet Connection**: An active internet connection is required for the translation service to fetch results.
- **Microphone**: Ensure your microphone is correctly configured in your system settings.

---

*Enjoy seamless communication with LinguistAI!*
