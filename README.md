# 🚁 AI-Driven Disaster Response Drone System --- Mobile Application (React Native)

This repository contains the **mobile application** for an AI-powered
drone delivery and reconnaissance system designed for disaster
response.\
The app enables disaster-management teams to **coordinate drone
missions, monitor live telemetry, track deliveries, and communicate
during network outages**.

This project is bootstrapped using **`@react-native-community/cli`** and
integrates with custom drone hardware running **ArduPilot**, AI
navigation modules, and cloud-based mission control.

------------------------------------------------------------------------

# 📌 Project Overview

## ❗ Problem Statement

During natural disasters such as **floods, earthquakes, and cyclones**,
affected regions often become inaccessible due to damaged
infrastructure. Delivering medical supplies, communication devices, or
reconnaissance support becomes extremely challenging.

## 🎯 Objective

Develop a **drone-based autonomous system** capable of delivering
essential supplies and restoring communication in remote or
disaster-affected zones, with:

-   **AI-driven real-time navigation & obstacle avoidance**
-   **Minimum 5 kg payload capacity**
-   **Communication fallback modes for low-connectivity environments**
-   **A mobile app for mission coordination and tracking**

------------------------------------------------------------------------

# ✅ Proposed Solution

The solution is an **AI-driven disaster response drone ecosystem**
integrated with a React Native mobile application.

## 🚁 Drone System Features

-   Carbon-fiber body supporting **5 kg payload**
-   **LiDAR, ultrasonic sensors, weather sensors**, and **4K camera**
-   AI-powered navigation:
    -   Visual SLAM
    -   Obstacle avoidance
    -   Landing zone recognition
-   Operates safely in **GPS-denied environments**
-   Supports **communication fallback** (4G/5G → LoRaWAN → Satellite →
    Mesh)
-   Modular payload design for:
    -   Medical kits
    -   Communication devices
    -   Reconnaissance sensors
-   Swarm-based coordination for multi-drone operations
-   Thermal imaging for survivor detection

## 📱 Mobile App Features (React Native)

-   Real-time drone location tracking (Map + Telemetry)
-   Mission creation & dispatch panel
-   Live camera feed (if supported by hardware)
-   Delivery status updates
-   Offline-first design for low-network areas
-   Push notifications for alerts
-   Drone swarm overview dashboard
-   Logs & analytics for disaster-response teams

## 🎯 Expected Impact

✔ Delivery response time reduced by **20%+** in inaccessible regions\
✔ Increased safety for human rescue teams\
✔ Rapid deployment in large-scale disasters\
✔ Restores communication networks in blackout zones

------------------------------------------------------------------------

# 📱 Mobile App --- Tech Stack

  Category            Technology
  ------------------- -------------------------------
  Framework           React Native
  Navigation          React Navigation
  State Management    Redux Toolkit / Zustand
  Styling             NativeWind (Tailwind for RN)
  Networking          Axios / Fetch API
  Real-time Updates   Socket.IO / MQTT
  Maps                react-native-maps / Mapbox
  Video Streaming     react-native-video
  Backend             Node.js / Firebase / Supabase
  Drone Integration   MAVLink / ArduPilot APIs

------------------------------------------------------------------------

# 🚀 Getting Started

Ensure you have followed React Native's setup guide:\
https://reactnative.dev/docs/set-up-your-environment

## Step 1 --- Start Metro

``` sh
npm start
# or
yarn start
```

## Step 2 --- Run the App

### For Android:

``` sh
npm run android
# or
yarn android
```

### For iOS:

Install CocoaPods:

``` sh
bundle install
bundle exec pod install
```

Run:

``` sh
npm run ios
# or
yarn ios
```

------------------------------------------------------------------------

# 📂 Project Structure

    /project-root
    │── app/
    │   ├── screens/
    │   ├── components/
    │   ├── navigation/
    │   ├── hooks/
    │   ├── services/
    │   ├── store/
    │   ├── utils/
    │── assets/
    │── ios/
    │── android/
    │── App.tsx
    │── README.md

------------------------------------------------------------------------

# 🧪 Testing in Simulator

-   Press **R** twice (Android)
-   Press **Cmd + R** (iOS Simulator)
-   Use Developer Menu:
    -   **Android** → `Ctrl + M`
    -   **iOS** → `Cmd + M`

------------------------------------------------------------------------

# 🎉 Outcome

This system enables:

-   Faster disaster response\
-   Safe and autonomous supply delivery\
-   Real-time situational awareness\
-   Communication restoration in remote zones

The mobile app serves as the **central command and control interface**
for the entire drone fleet.

------------------------------------------------------------------------

# 📚 Learn More

-   React Native Docs: https://reactnative.dev\
-   ArduPilot: https://ardupilot.org\
-   MAVLink Protocol: https://mavlink.io/en/
