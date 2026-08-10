# SolarLog: Weather Dashboard
### ESP32 + Google Apps Script + React (Vite) + Tailwind v4

An end-to-end IoT monitoring solution designed to track micro-climates. This project captures environmental data via an ESP32, pipes it through a serverless Google Apps Script backend, and visualises it in a high-performance React dashboard with a "Solarpunk" glassmorphic UI.

![Dashboard Vibe](https://img.shields.io/badge/Aesthetic-Solarpunk-emerald)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20Tailwind%20v4-blue)
![Hardware](https://img.shields.io/badge/Hardware-ESP32-red)

---

## Overview
This project was built to monitor a 5-hour evening window of weather at home. It goes beyond simple data logging by providing a real-time, interactive experience that compares internal sensor data with localized city-wide weather patterns.

### Key Features
- **Real-Time Data Stream:** Live Temperature and Humidity updates via ESP32.
- **Dual-Axis Analytics:** Interactive Recharts implementation with independent scales for Temperature (°C) and Humidity (%).
- **City Comparison:** Integration with OpenWeather API to compare "Home Micro-climate" vs "Coimbatore City Weather."
- **Solarpunk UI:** A modern, eco-friendly aesthetic featuring glassmorphism, soft greens, and responsive "Solar Yellow" accents.
- **Mobile First:** Designed to be viewed on smartphones via local network broadcasting.

---

## Tech Stack

### Frontend
- **React 18 (Vite):** Ultra-fast development and optimized production builds.
- **Tailwind CSS v4:** Next-generation styling using CSS-first configuration.
- **Recharts:** Composable charting library for the dual-axis trend analysis.
- **Lucide React:** Minimalist iconography for a clean weather station feel.

### Backend & Storage
- **Google Sheets:** Used as a lightweight NoSQL database.
- **Google Apps Script:** Acts as a serverless JSON API to bridge the gap between hardware and web.

### Hardware
- **ESP32:** Microcontroller with Wi-Fi capabilities.
- **DHT11/22 Sensor:** High-precision environmental sensing.

---

## Data Insights: 5-Hour Evening Analysis
During the 5-hour monitoring window (17:00 - 22:00), the following trends were observed:
- **Inverse Correlation:** As the evening progressed and Temperature dropped, Relative Humidity showed a steady climb, peaking at ~68%.
- **Thermal Inertia:** The internal station recorded a slower cooling rate compared to the city average (OpenWeather), highlighting the insulation properties of the indoor environment.

---

## Installation & Setup

### 1. Backend Setup
1. Create a Google Sheet with headers: `Timestamp`, `Temperature`, `Humidity`.
2. Open **Extensions > Apps Script** and deploy the provided script as a **Web App**.
3. Set access to **"Anyone"**. Copy the provided URL.

### 2. Frontend Installation
```bash
# Clone the project
git clone [your-repo-link]
cd solar-weather-app

# Install dependencies
npm install

# Create environment variables
touch .env
```

### 3. Environment Variables
Add the following to your `.env` file:
```env
VITE_APPS_SCRIPT_URL = your_google_script_url_here
VITE_OPENWEATHER_KEY = your_openweather_api_key_here
```

### 4. Running the App
To view on your laptop and smartphone simultaneously:
```bash
npm run dev -- --host
```
*Access the `Network` link shown in your terminal from your mobile browser.*

---

## Global Warming & Impact
This project isn't just about data; it's about awareness. The "Action" tab in the app provides insights into:
- **Urban Heat Island Effect:** Understanding why city temperatures fluctuate.
- **Solar Adoption:** Promoting renewable energy as a primary power source for IoT.
- **Micro-Forestry:** Encouraging native planting to lower localized heat.

---

## License
MIT License - Feel free to use this project for your own EEE/IoT learning!

---

**developed with 💚 by deeksha balaji**
Disclaimer: Some parts of the code were generated using the aid of AI
*Hashtags: #ESP32 #ReactJS #IoT #Solarpunk #EmbeddedSystems #EEE*