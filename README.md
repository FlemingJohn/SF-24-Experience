# SF-24 Scuderia - Interactive Scroll Experience 🏎️

An immersive, scroll-driven web experience showcasing the **Ferrari SF-24** Formula 1 car. This project uses a high-performance canvas sequence to visualize the car "exploding" into its technical components, accompanied by live telemetry data.

![F1 Preview](./public/assests/ezgif-frame-001.jpg)

## 🌟 Features

*   **240-Frame Canvas Animation**: Smooth, high-resolution frame scrubbing optimized for high-DPI displays.
*   **Physics-Based Scrolling**: Integrated **Lenis** for a weighted, mechanical scroll feel.
*   **Live Telemetry HUD**: Real-time dashboard reacting to scroll velocity:
    *   **Speed & Gear**: Dynamic calculation based on scroll intensity.
    *   **RPM**: Simulated engine revs with redline logic.
    *   **Throttle/Brake**: Visual bars indicating input force.
    *   **DRS**: Automatically activates in the "Exploded View" zone.
*   **Interactive Hotspots**: Explore key components (Power Unit, Aero, Suspension) in the exploded view.
*   **Responsive Design**: Fully optimized for mobile and desktop.

## 🛠️ Tech Stack

*   **Core**: React 19, Vite
*   **Styling**: Tailwind CSS v4
*   **Animation**: Framer Motion, Lenis Scroll
*   **Fonts**: Formula1 (Orbitron)

## 🚀 Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## 📂 Project Structure

*   `src/components/F1ScrollAnimation.jsx`: Core canvas rendering logic.
*   `src/components/TelemetryHUD.jsx`: Heads-up display with simulated physics.
*   `src/components/InteractiveHotspots.jsx`: clickable details for the exploded view.
*   `public/assests`: Frame sequence source (frames 001-240).

---

*Designed for speed. Built with React.*
