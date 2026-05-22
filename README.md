# MeasureMate — Premium Measurement Converter

**MeasureMate** is a high-fidelity, visually stunning, and highly interactive web-based measurement converter. Crafted using modern web standards (pure HTML, Vanilla CSS, and JavaScript), it features a deep-obsidian glassmorphic design, dynamic real-time bidirectional calculations, live formula explanations, and persistent local storage conversion logs.

---

## ✨ Features

- **💫 High-Fidelity Glassmorphism**: Semi-transparent frosted cards (`backdrop-filter: blur(20px)`) overlaying slow-drifting glowing gradients in a deep-obsidian dark space theme.
- **🔄 Instant Bidirectional Binding**: Typing in the "From" input automatically updates the "To" input, and vice versa. Swapping selectors dynamically recalculates the values.
- **⚡ Dynamic Category Swapping**: Switch seamlessly between 8 categories, each with its own customized neon color theme (Purple, Cyan, or Orange) and glowing inline SVG icons.
- **📐 Mathematical breakdowns**: View instant step-by-step formula explanations and mathematical values underneath every conversion.
- **📋 Premium Action Buttons**: Redesigned glowing utility copy buttons featuring tactile click physics (`scale(0.95)`) and floating visual feedback tooltips.
- **💾 Caching History Log**: Persistent log saves up to 20 recent conversions in Local Storage. Click a history record to restore it instantly or clear the log with one click.
- **📱 Fluid Responsiveness**: Designed from the ground up for desktop screens, laptops, tablets, and mobile viewports.

---

## 📊 Supported Categories & Units

MeasureMate offers high-precision conversions across 8 categories:

| Category | Supported Units |
| :--- | :--- |
| **📏 Length** | Kilometers (km), Meters (m), Centimeters (cm), Millimeters (mm), Miles (mi), Yards (yd), Feet (ft), Inches (in) |
| **⚖️ Weight & Mass** | Metric Tons (t), Kilograms (kg), Grams (g), Milligrams (mg), Pounds (lbs), Ounces (oz), Stones (st) |
| **🌡️ Temperature** | Celsius (°C), Fahrenheit (°F), Kelvin (K) |
| **📐 Area** | Square Kilometers (km²), Square Meters (m²), Square Miles (mi²), Acres (ac), Hectares (ha) |
| **🧪 Volume** | Cubic Meters (m³), Liters (L), Milliliters (mL), Gallons (gal), Quarts (qt), Cups (cup) |
| **💾 Data Storage** | Terabytes (TB), Gigabytes (GB), Megabytes (MB), Kilobytes (KB), Bytes (B) |
| **🚀 Speed** | Meters per second (m/s), Kilometers per hour (km/h), Miles per hour (mph), Knots (kn) |
| **⏱️ Time** | Years (yr), Weeks (wk), Days (d), Hours (hr), Minutes (min), Seconds (s) |

---

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5 (native select models, custom buttons, custom inline SVGs).
- **Styling**: Vanilla CSS3
  - Custom property variables (`:root`) for color tokens and animations.
  - Backdrop-filter frosted glassmorphism elements.
  - Custom keyframe animations for slow-drifting background glowing blobs.
  - Custom scrollbars, styled selectors, and suppressed native spinner wheels.
- **Logic**: Vanilla ES6+ JavaScript
  - Dual bidirectional input event registers.
  - Custom algebraic temperature formula models.
  - Persistent Local Storage state syncing.
  - Modern `navigator.clipboard` browser hooks.

---

## 🚀 Getting Started

No installations, bundling, or packages are required! MeasureMate is 100% server-less and framework-free.

### Run Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/Nirushanth-07/MeasureMate.git
   ```
2. Navigate into the directory:
   ```bash
   cd MeasureMate
   ```
3. Open `index.html` directly in any web browser:
   - On Linux: `xdg-open index.html`
   - On macOS: `open index.html`
   - On Windows: `start index.html`

Alternatively, you can run a simple local HTTP server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx -y serve
```
Then visit `http://localhost:8000` or `http://localhost:3000`.

---

## 📁 File Structure

```text
├── index.html     
├── styles.css 
├── app.js         
└── README.md      
```

---

## 📝 License

This project is licensed under the MIT License. Feel free to copy, modify, and expand!
