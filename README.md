# 🥗 Fat Loss Diet Plan Creator (Kerala Meals Edition) — Animated Edition ✨

A clean, modern, interactive, and beautifully animated web application that generates personalized, science-backed 7-day fat-loss diet plans featuring authentic **Kerala cuisine**. 

Everything operates **100% inside the browser**—no server, no backend, no database, no login, and zero external APIs required.

---

## 🎬 Animation & Interactive Experience Suite

- **Interactive Ambient Particle Canvas**:
  - Live 60fps canvas engine rendering floating Kerala spice motes, organic curry leaves, warm mustard embers, and water droplets.
  - Interactive mouse repulsion: particles react dynamically to your cursor on desktop.
  - Power-saving lifecycle: automatically pauses when the browser tab is hidden or minimized.
- **Ambient Glowing Gradient Orbs**:
  - Atmospheric blurred color meshes drifting in the background (`orbDrift`).
- **Rotating Headline Word Showcase**:
  - Smooth 3D slide transitions cycling through traditional Kerala dishes (*Traditional Kerala Foods*, *Puttu & Kadala Curry*, *Nadan Fish Curries*, *Appam & Veg Stew*, *Refreshing Sambharam*).
- **3D Magnetic Card Perspectives**:
  - Interactive perspective tilt on activity cards, dietary preference cards, metric cards, and Kerala rule cards with real-time specular lighting overlays.
- **Dynamic Numeric Count-Up & Meter Bars**:
  - Numbers dynamically roll up smoothly using exponential easing (`animateCounter`).
  - Animated calorie deficit comparison bar comparing target intake vs total daily energy expenditure (TDEE).
  - Multi-segment animated macronutrient split bar (Protein, Carbs, Fats).
- **Interactive Water Tracker with Liquid Wave & Splash Effects**:
  - Liquid wave progress animation filling up across your daily glasses.
  - Tap-to-drink with custom water droplet particle bursts.
  - 100% goal achievement triggers a vibrant celebratory confetti storm!
- **Day Tabs Glider Slider**:
  - Smooth spring-like pill indicator gliding beneath the active day tab.
- **3D Card Shuffle / Deal**:
  - Clicking "Shuffle Meals" deals fresh meal cards with a physical 3D perspective flip animation.
- **Interactive Strikethrough Grocery Checklist**:
  - Tap ingredients as you pack them; animated checkboxes and strikethroughs with real-time progress counter (*e.g., 8 / 25 Packed*).
- **Motion Mode Controller & Accessibility**:
  - Toggle between **Dynamic Motion**, **Gentle Motion**, or **Motion: Off** directly from the header.
  - Full native support for `prefers-reduced-motion: reduce`.

---

## ✨ Core Features

- **Personalized Calorie & Macro Target Engine**:
  - Calculates **BMR (Basal Metabolic Rate)** using the **Mifflin-St Jeor formula**.
  - Computes **TDEE (Total Daily Energy Expenditure)** based on your daily activity level.
  - Generates safe caloric deficits tailored to your chosen goal speed:
    - **Gentle** (-250 kcal/day &bull; ~0.25 kg/week)
    - **Recommended** (-500 kcal/day &bull; ~0.50 kg/week)
    - **Accelerated** (-700 kcal/day &bull; ~0.75 kg/week)
  - Enforces biological safety floors (1,200 kcal for females, 1,500 kcal for males).
  - High-protein macro distribution (25–30% protein) to spare muscle mass during fat loss.

- **Authentic Kerala Food Library**:
  - Tailored to four dietary preferences:
    - **Non-Vegetarian**: Chicken breast, Fish (Mathi, Ayala), Eggs, Lentils, Veggies.
    - **Fish & Egg (Pescatarian)**: Traditional coastal Kerala staples rich in Omega-3.
    - **Eggetarian**: Eggs, Green gram (Cherupayar), Black chickpeas (Kadala), Soya, Paneer.
    - **Pure Vegetarian**: Parippu, Kadala, Cherupayar, Soya, Paneer, Mushroom, Thoran, Moru.
  - Covers every meal of the day:
    - **Breakfast**: Puttu & Kadala, Appam & Egg Roast, Oats Upma, Idiyappam, Red Rice Idli & Sambar, Cherupayar Dosa.
    - **Lunch**: Measured Kerala Matta Rice, Nadan Fish Curry (Kudampuli style), Thoran (Cabbage, Beans, Cheera), Moru curry, Rasam.
    - **4 PM Snack**: Refreshing Sambharam (spiced buttermilk), Kattan Chaya / Sukku Kaapi, Boiled Cherupayar, Karikku (tender coconut).
    - **Dinner**: Whole Wheat Chapatis, Tawa Grilled Fish, Nadan Chicken Pepper roast, Kerala Egg Porichathu, Matta Kanji with Payar.

- **Smart Hydration Engine**:
  - Computes optimal water intake based on body weight (35ml/kg) + activity allowance.
  - Interactive **Tap-to-Drink Water Tracker** with live progress count and celebratory confetti.

- **Interactive User Experience**:
  - **Single Day Tabs** or **"View All 7 Days"** continuous view.
  - **"Shuffle Meals"** button to generate fresh dish variations without changing caloric targets.
  - **"Copy Text Plan"** to easily paste into WhatsApp, Notes, or email.
  - **"Print / Save PDF"** with clean print stylesheet.
  - **"Edit Details / Re-calculate"** to quickly revise goals.
  - **Dynamic Grocery Checklist** customized to your dietary preference.
  - **Local Persistence**: Saves your details in `localStorage` so you never lose your progress on refresh.

---

## 🚀 How to Run

1. Open [`index.html`](file:///c:/Users/Admin/Desktop/programs/index.html) directly in any web browser (Chrome, Edge, Firefox, Safari).
2. Or serve using any static web server:
   ```bash
   npx serve .
   # or
   python -m http.server 8080
   ```
3. Enter your age, gender, weight, activity level, dietary preference, and goal speed.
4. Click **"Generate 7-Day Kerala Diet Plan"** to experience the animation celebration!
