# AI Chat App

A single-screen React Native mobile chat app built with Expo and the Gemini API.

## Features
- Complete single-screen chat interface
- Real-time AI responses using Google's Gemini 2.0 Flash model
- Animated typing indicator
- Graceful error handling and display for API errors (rate limits, network failure, etc.)
- Persistent conversation history across app restarts using AsyncStorage
- Keyboard-aware layout and auto-scrolling

## Tech Stack
- **Framework:** React Native via Expo (SDK 54)
- **AI Integration:** Google Gemini REST API
- **Storage:** `@react-native-async-storage/async-storage`
- **Config:** `expo-constants` + `.env` via `app.config.js`
- **Language:** JavaScript

## Prerequisites
- Node.js installed
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)
- Expo Go app on your physical device for testing

## Setup Instructions

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Copy the example environment file and add your API key.
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Start the app:**
   ```bash
   npx expo start -c
   ```
   *Note: We use `-c` to clear the bundler cache so `app.config.js` picks up the `.env` variables fresh.*

4. **Run on your device:**
   Scan the QR code in your terminal using the Expo Go app on your physical device (Android or iOS).

## File Structure

The project has been refactored to separate concerns properly:
- `src/components/`: Reusable UI elements (`MessageBubble`, `ChatInput`, `TypingIndicator`)
- `src/screens/`: Main application screens (`ChatScreen`)
- `src/services/`: External API logic (`geminiService.js`) isolated from React
- `src/storage/`: Async storage wrappers (`chatStorage.js`)
- `src/constants/`: Global theme and styling (`theme.js`)

## Known Limitations & Security

> [!WARNING]  
> **API Key Security in Mobile Apps**  
> In this project, the Gemini API key is bundled directly into the client app via `expo-constants`. This is **NOT secure for production**. Any secret shipped inside a mobile app bundle can be extracted by a determined user. In a real-world deployment, you should proxy requests through a secure backend server that securely holds the API key and manages requests on behalf of the mobile client.

## Troubleshooting

- If you receive a "No API key found" error, verify that `.env` is correctly populated in the root directory and you have restarted the bundler with `npx expo start -c`.
- Rate limit errors or 500 status codes from Gemini will gracefully appear as pink error bubbles directly in the chat interface. You can retry sending your message without the app crashing.
