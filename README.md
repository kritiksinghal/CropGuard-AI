# 🌾 CropGuard AI — Precision Agro-Intelligence & Biosphere Diagnostics

[![React](https://img.shields.io/badge/React-19.0.0-blue?logo=react&logoColor=white)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_API-3.5_Flash_&_3_Flash-purple?logo=google&logoColor=white)](https://ai.google.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_&_Firestore-orange?logo=firebase&logoColor=white)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**CropGuard AI** is a state-of-the-art, full-stack, precision-agriculture application designed to empower modern farmers with localized ecological forensics, real-time climate monitoring, and automated AI crop diagnostics. Powered by Google's Gemini models and integrated with Firebase, CropGuard AI converts complex biological variables into clear, non-chemical, actionable Integrated Pest Management (IPM) guidelines.

---

## 🚀 Key Modules & Capabilities

### 1. Multi-Step Farmer Onboarding Flow (`Onboarding.tsx`)
*   **Farm Profile Initialization**: Seamless, elegant 3-step setup flow gathering critical agricultural contexts (farm name, size in acres/hectares, primary crops, farming method like Certified Organic or Conventional, language preference, and location).
*   **Interactive AI Tutorial**: High-fidelity tutorial detailing optimal photography guidelines (lighting, focus distance, leaf contrast) for high-accuracy scanner results.
*   **Fully Accessible & Skippable**: Designed with full visual negative space, clear steps, and quick transitions powered by `motion/react`.

### 2. Interactive SVG Farm Map & Sector Overlays (`FarmMap.tsx`)
*   **Dynamic Visual Sectors**: High-precision SVG polygon representation of the crop fields, broken down into manageable zones (*Sector Alpha*, *Bio-Cluster B*, *Hydration Sector*, and *Expansion Zone*).
*   **Micro-Climatic Overlays**: Clicking any specific sector triggers an automated, localized weather query fetching specific coordinate-based climate metrics, instantly identifying wind speed, humidity, and rainfall probability for that exact zone.

### 3. AI-Powered Pest & Disease Scanner (`Scanner.tsx`)
*   **Advanced Diagnostics**: Upload or capture photos of crops to run deep structural analyses.
*   **Smart Multi-Factor Guidance**: The diagnostics model analyzes image pixels alongside reported metadata (crop type, previous failed treatments) using `gemini-3-flash-preview` to prevent recommendation repetition.
*   **Structured Outputs**: Delivers high-fidelity diagnostic cards displaying confidence levels, severity scales (1 to 5), target life stages, and botanical, physical, and biological remedies.

### 4. Climate-Grounded Smart Recommendation Engine (`Recommendations.tsx`)
*   **Weather-Adjusted Protocols**: Analyzes current temperature, wind drift, and impending rainfall forecasts before recommending spray protocols:
    *   *High Humidity*: Issues automatic warnings for elevated fungal risk.
    *   *Upcoming Rainfall*: Advises against expensive bio-sprays prone to immediate runoff.
    *   *High Temperature / High Wind*: Restricts spray applications to prevent rapid evaporation or drift.
*   **Conversational Assistant**: Seamless, state-persisted agricultural companion for custom follow-up requests.

### 5. Secure Backend Weather Proxy (`server.ts`)
*   **Secure API Keys**: Exposes a zero-leak, server-side weather route `/api/weather` to fetch live data from OpenWeatherMap without exposing secret API keys to client browsers.
*   **Bulletproof Demo-Mode Fallback**: Built-in intelligent fallback to synthetic, highly accurate demo climate data if API keys are missing, invalid, or experience network limits.

### 6. Dynamic Growth & Crop Timeline Planner (`PlantPlanner.tsx`)
*   **Crop Lifecycle Tracking**: Custom user workspace where farmers can catalog active plant groups, track plant ages, and document varieties.
*   **Interactive AI Timeline Generator**: Instantly builds tailored crop timelines with automatic updates synced with Firebase Firestore.

### 7. Core Agricultural Knowledge Base (`KnowledgeBase.tsx`)
*   **Searchable Protocol Handbook**: Segmented protocols for pests, nutrition management, organic soil regeneration, and companion crop layouts.
*   **AI Ask-Companion**: Ask custom on-field questions backed by context-aware Gemini AI.

---

## 🛠 Tech Stack & Architecture

### Frontend
*   **Framework**: React 19 (TypeScript, SPA architecture with custom routers).
*   **Styling**: Tailwind CSS v4.0 (utilizing custom theme variables and full responsive prefixes).
*   **Animations**: `motion/react` for fluid, hardware-accelerated transitions.
*   **Visualization**: `recharts` for yield projections, seasonal soil charts, and health indices.
*   **Iconography**: `lucide-react` for crisp vector visuals.

### Backend & Database
*   **Runtime Environment**: Node.js & Express server running server-side APIs on port `3000`.
*   **AI Integration**: `@google/genai` Node.js SDK leveraging modern structured outputs and system directives.
*   **Persistence**: Firebase Firestore database utilizing secure, isolated user document paths.
*   **Authentication**: Firebase Auth supporting credential-based signups and Google Sign-in.

---

## 📦 Directory Structure

```bash
├── server.ts                  # Express Backend Proxy & API Controller
├── firestore.rules            # Firestore Database Security Rules
├── firebase-blueprint.json    # Initial Database Schemas and Metadata
├── src/
│   ├── App.tsx                # Main Application Shell
│   ├── main.tsx               # Primary Client Entrypoint
│   ├── UserContext.tsx        # Global User Profile State Provider
│   ├── index.css              # Custom Font Imports & Tailwind Directives
│   ├── components/            # High-Fidelity UI Modules
│   │   ├── Onboarding.tsx     # 3-Step Guided Farmer Onboarding
│   │   ├── FarmMap.tsx        # Interactive SVG Fields & Micro-Weather
│   │   ├── Scanner.tsx        # Camera/Upload Pest Vision Scanner
│   │   ├── Recommendations.tsx# Weather-Grounded Chatbot
│   │   ├── KnowledgeBase.tsx  # Searchable Agricultural Manual
│   │   ├── PlantPlanner.tsx   # Dynamic Crop timeline & Timeline Planner
│   │   ├── Dashboard.tsx      # Main Forensics Center & Trend Charts
│   │   ├── AppLayout.tsx      # Application Frame with Custom Sidebars
│   │   └── Auth.tsx           # Signup & Google Login Interface
│   └── lib/
│       └── firebase.ts        # Firebase Client Initialization & Utilities
```

---

## ⚙️ Installation & Configuration

### Prerequisites
*   Node.js (v18 or higher)
*   Firebase Project Credentials
*   OpenWeatherMap API Key

### Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/cropguard-ai.git
   cd cropguard-ai
   ```

2. **Configure Environment Variables**
   Create a `.env` file in the root folder using `.env.example` as a blueprint:
   ```env
   # .env
   GEMINI_API_KEY="your_google_gemini_api_key"
   OPENWEATHER_API_KEY="your_openweather_api_key"
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Launch Development Server**
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

5. **Build for Production**
   ```bash
   npm run build
   ```
   This bundles the application static assets with Vite and compiles the TypeScript server file cleanly using `esbuild` into `/dist/server.cjs`.

---

## 🛡 Security Rules & Data Privacy
CropGuard AI uses client-side and server-side data isolation. All user profiles, crop planners, and scanned diagnostics are protected by Firebase Firestore rules:
*   Users can only read and write to documents with matching authenticated `userId` credentials (`request.auth.uid == userId`).
*   External API keys are securely processed server-side in `server.ts` to prevent disclosure in browser inspector portals.

---

## 📄 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for more details.
