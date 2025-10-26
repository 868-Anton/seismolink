# Seismolink 🌍⚡

**AI-powered Earthquake Simulation Tool** (Educational Use Only)

Seismolink is an educational science-fair style simulation tool that allows students to analyze earthquake data, predict aftershock patterns, and visualize risk zones using theoretical seismological formulas.

## 🌟 Features

- **Earthquake Analysis**: Input custom earthquake data or select from preset historical events (Haiti 2010, Japan 2011, Turkey–Syria 2023)
- **Aftershock Forecasting**: Visualize predicted aftershock decay patterns using Omori's Law
- **Risk Zone Mapping**: Interactive visualizations showing epicenter, intensity rings, and directional probability sectors
- **Educational Formulas**: Learn about Omori's Law, Gutenberg-Richter Law, energy calculations, and risk zone estimation
- **AI Learning Progress**: Track simulated model improvements over time
- **Dark Theme UI**: Beautiful cyan/blue seismic-wave inspired interface

## 🛠️ Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- Vite
- Lucide React Icons

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## ⚠️ Disclaimer

**Seismolink is an educational simulator. Not for real emergency response.**

All predictions, probabilities, and risk assessments are simulated values for educational purposes only.

## 📚 Educational Value

This app demonstrates key seismological concepts including:
- **Omori's Law** (aftershock decay): `n(t) = K / (c + t)^p`
- **Gutenberg-Richter Law**: `log₁₀ N = a - bM`
- **Energy Formula**: `E = 10^(1.5M + 4.8) Joules`
- **Risk Zone Calculation**: `R = (10^(0.5M)) × DepthFactor`

---

Built for educational purposes • Science fair project • Not for real seismic prediction
