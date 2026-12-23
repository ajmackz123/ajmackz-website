/**
 * Fat Loss Diet Plan Creator - Kerala Meals Edition
 * 100% Client-side, no login, zero external dependencies.
 */

// ============================================================================
// 1. Kerala Meals Database (Nutritionally balanced for fat loss)
// ============================================================================
const KERALA_MEAL_DATABASE = {
  breakfast: {
    nonveg: [
      {
        dish: "Red Rice Puttu with Nadan Kadala Curry & Boiled Egg",
        portion: "1 small cup Steamed Puttu + 1 bowl Kadala curry + 1 whole boiled egg",
        cals: 380, p: 18, c: 54, f: 9,
        tip: "Cook Kadala curry with onion, tomato, and spices. Skip coconut paste to save 120 calories."
      },
      {
        dish: "Soft Appams (2) with Kerala Egg Roast",
        portion: "2 medium fermented Appams + 2 boiled eggs in spicy shallot-tomato gravy",
        cals: 390, p: 19, c: 48, f: 12,
        tip: "Roast shallots with green chilies and curry leaves using 1 tsp cold-pressed coconut oil."
      },
      {
        dish: "Kerala Style Oats Upma with Boiled Egg White",
        portion: "1 large bowl roasted Oats cooked with mustard, ginger, carrots, beans + 2 egg whites",
        cals: 340, p: 17, c: 46, f: 8,
        tip: "Loaded with soluble beta-glucan fiber to keep you full until lunch."
      },
      {
        dish: "Steamed Idiyappam (3) with Nadan Chicken Stew",
        portion: "3 string hoppers + 1 bowl chicken breast stew cooked in light coconut milk",
        cals: 410, p: 26, c: 50, f: 10,
        tip: "Use skinless chicken breast and second/thin extract coconut milk."
      },
      {
        dish: "Kerala Red Rice Idlis (3) with Vegetable Sambar & Egg White",
        portion: "3 steamed Matta idlis + 1 large bowl drumstick-vegetable sambar + 2 boiled egg whites",
        cals: 360, p: 18, c: 58, f: 5,
        tip: "Sambar provides abundant plant protein and micronutrients; no oil needed for steaming."
      },
      {
        dish: "Cherupayar (Green Gram) Dosa with Mint Chutney & Boiled Egg",
        portion: "2 thin green gram dosas + 2 tbsp mint-coriander chammandi + 1 boiled egg",
        cals: 375, p: 20, c: 47, f: 11,
        tip: "Whole sprouted mung beans provide sustained low-GI energy without insulin spikes."
      },
      {
        dish: "Ragi (Finger Millet) Puttu with Steamed Cherupayar & Egg Whites",
        portion: "1 cup steamed Ragi puttu + 1/2 bowl spiced green gram + 2 boiled egg whites",
        cals: 365, p: 19, c: 52, f: 7,
        tip: "Ragi is exceptionally rich in calcium and dietary fiber, keeping mid-morning cravings away."
      }
    ],
    pescatarian: [
      {
        dish: "Red Rice Puttu with Nadan Kadala Curry & Boiled Egg",
        portion: "1 small cup Steamed Puttu + 1 bowl Kadala curry + 1 whole boiled egg",
        cals: 380, p: 18, c: 54, f: 9,
        tip: "Cook Kadala curry with onion, tomato, and spices. Skip coconut paste to save 120 calories."
      },
      {
        dish: "Soft Appams (2) with Kerala Egg Roast",
        portion: "2 medium fermented Appams + 2 boiled eggs in spicy shallot-tomato gravy",
        cals: 390, p: 19, c: 48, f: 12,
        tip: "Roast shallots with green chilies and curry leaves using 1 tsp cold-pressed coconut oil."
      },
      {
        dish: "Kerala Style Oats Upma with 2 Boiled Egg Whites",
        portion: "1 large bowl roasted Oats cooked with mustard, ginger, carrots, beans + 2 egg whites",
        cals: 340, p: 17, c: 46, f: 8,
        tip: "Loaded with soluble beta-glucan fiber to keep you full until lunch."
      },
      {
        dish: "Steamed Idiyappam (3) with Light Vegetable Stew & Egg",
        portion: "3 string hoppers + 1 bowl veggie stew (light coconut milk) + 1 boiled egg",
        cals: 380, p: 15, c: 54, f: 10,
        tip: "Add carrots, potatoes, and green peas for natural sweetness and fullness."
      },
      {
        dish: "Kerala Red Rice Idlis (3) with Vegetable Sambar & Egg",
        portion: "3 steamed Matta idlis + 1 large bowl drumstick-vegetable sambar + 1 boiled egg",
        cals: 370, p: 16, c: 58, f: 7,
        tip: "Steamed fermentation aids gut microbiome and easy digestion."
      },
      {
        dish: "Cherupayar (Green Gram) Dosa with Mint Chutney & Egg Whites",
        portion: "2 thin green gram dosas + 2 tbsp mint-coriander chammandi + 2 boiled egg whites",
        cals: 365, p: 20, c: 47, f: 9,
        tip: "High plant protein combined with lean egg whites."
      },
      {
        dish: "Ragi Puttu with Kadala Curry",
        portion: "1 cup steamed Ragi puttu + 1 bowl spicy black chickpea curry",
        cals: 370, p: 14, c: 60, f: 7,
        tip: "Tempered with mustard, curry leaves, and a dash of turmeric."
      }
    ],
    eggetarian: [
      {
        dish: "Red Rice Puttu with Nadan Kadala Curry & Boiled Egg",
        portion: "1 cup Steamed Puttu + 1 bowl Kadala curry + 1 whole boiled egg",
        cals: 380, p: 18, c: 54, f: 9,
        tip: "Cook Kadala curry with onion, tomato, and spices without heavy coconut paste."
      },
      {
        dish: "Soft Appams (2) with Kerala Egg Roast",
        portion: "2 medium fermented Appams + 2 boiled eggs in spicy shallot-tomato gravy",
        cals: 390, p: 19, c: 48, f: 12,
        tip: "Rich in vitamin B12 and high bioavailable protein."
      },
      {
        dish: "Kerala Style Oats Upma with 2 Boiled Eggs",
        portion: "1 bowl Oats with veggies, mustard & curry leaves + 2 boiled eggs",
        cals: 395, p: 20, c: 44, f: 14,
        tip: "A low-carb, high-satiety breakfast that powers morning focus."
      },
      {
        dish: "Steamed Idiyappam (3) with Egg Curry (Nadan Style)",
        portion: "3 string hoppers + 2 eggs simmered in onion-tomato-coriander gravy",
        cals: 410, p: 19, c: 52, f: 13,
        tip: "Use only 1 tsp cold pressed coconut oil for seasoning."
      },
      {
        dish: "Kerala Red Rice Idlis (3) with Sambar & Boiled Egg",
        portion: "3 steamed idlis + 1 bowl vegetable sambar + 1 boiled egg",
        cals: 370, p: 16, c: 58, f: 7,
        tip: "Classic nutritious start with authentic flavor."
      },
      {
        dish: "Cherupayar Dosa with Egg Bhurji (Kerala Spiced)",
        portion: "2 green gram dosas + scrambled eggs with shallots & crushed pepper",
        cals: 410, p: 23, c: 42, f: 15,
        tip: "Black pepper enhances curcumin absorption and fires up metabolism."
      },
      {
        dish: "Ragi Puttu with Steamed Cherupayar & Boiled Egg",
        portion: "1 cup Ragi puttu + 1/2 bowl spiced green gram + 1 boiled egg",
        cals: 380, p: 17, c: 54, f: 9,
        tip: "Rich in calcium, iron, and fiber."
      }
    ],
    vegetarian: [
      {
        dish: "Red Rice Puttu with Nadan Kadala Curry",
        portion: "1 cup Steamed Puttu + 1.25 bowl Kadala (black chickpea) curry",
        cals: 380, p: 15, c: 64, f: 7,
        tip: "Black chickpeas are packed with resistant starch and protein for prolonged satiety."
      },
      {
        dish: "Soft Appams (2) with Kerala Vegetable Stew",
        portion: "2 fermented appams + 1 large bowl potato, carrot, bean stew in light coconut milk",
        cals: 360, p: 8, c: 56, f: 10,
        tip: "Flavored naturally with cinnamon, cloves, green chilies, and crushed ginger."
      },
      {
        dish: "Kerala Style Oats Upma with Roasted Peanuts & Veggies",
        portion: "1 large bowl spiced oats with carrots, peas + 1 tbsp roasted peanuts",
        cals: 350, p: 12, c: 48, f: 11,
        tip: "Peanuts add healthy monounsaturated fats and satisfying crunch."
      },
      {
        dish: "Steamed Idiyappam (3) with Green Peas & Coconut Milk Curry",
        portion: "3 string hoppers + 1 bowl green peas curry (light coconut milk)",
        cals: 390, p: 14, c: 62, f: 9,
        tip: "Green peas are naturally sweet and high in gut-friendly prebiotics."
      },
      {
        dish: "Kerala Red Rice Idlis (3) with Thick Sambar & Mint Chammandi",
        portion: "3 steamed Matta idlis + 1.5 bowl thick dal sambar + 1 tbsp mint-coriander chammandi",
        cals: 370, p: 14, c: 66, f: 5,
        tip: "Make sambar dense with yellow dal and pumpkin to boost plant protein."
      },
      {
        dish: "Cherupayar (Whole Green Gram) Dosa with Tomato-Shallot Chutney",
        portion: "2 hearty green gram dosas + 2 tbsp roasted tomato-shallot chutney",
        cals: 360, p: 16, c: 54, f: 8,
        tip: "No rice batter needed; 100% whole lentil batter offers sustained energy."
      },
      {
        dish: "Ragi Puttu with Steamed Cherupayar & Grated Coconut (1 tsp)",
        portion: "1 cup steamed finger millet puttu + 1 bowl spiced green gram + hint of fresh coconut",
        cals: 370, p: 14, c: 62, f: 6,
        tip: "Measure grated coconut strictly with a teaspoon to manage fat intake."
      }
    ]
  },

  lunch: {
    nonveg: [
      {
        dish: "Kerala Matta Rice with Nadan Ayala (Mackerel) Curry & Cabbage Thoran",
        portion: "1 cup cooked Matta rice (150g) + 1 portion Ayala fish curry (Kudampuli style) + 1 bowl cabbage thoran + 1 glass Moru",
        cals: 520, p: 32, c: 62, f: 14,
        tip: "Ayala is loaded with fat-burning Omega-3 fatty acids. Kudampuli provides natural hydroxycitric acid (HCA)."
      },
      {
        dish: "Matta Rice with Nadan Chicken Pepper Roast & Cheera (Spinach) Thoran",
        portion: "1 cup Matta rice + 120g skinless chicken breast roast (dry style) + 1 bowl red cheera thoran + Rasam",
        cals: 510, p: 38, c: 58, f: 12,
        tip: "Dry-roasted with shallots and black pepper; no cream, cashew, or thick oil paste."
      },
      {
        dish: "Matta Rice with Mathi (Sardine) Pollichathu & Beans Thoran",
        portion: "1 cup Matta rice + 2 Sardines roasted in banana leaf on tawa + 1 bowl French beans thoran + Moru curry",
        cals: 490, p: 30, c: 59, f: 13,
        tip: "Wrapping in banana leaf locks in moisture and smoky flavor without deep frying."
      },
      {
        dish: "Matta Rice with Nadan Fish Curry, Kovakka Mezhukkupuratti & Spiced Curd",
        portion: "1 cup Matta rice + 1 portion Kingfish/Seer fish curry (red chili & Kudampuli) + 1 bowl ivy gourd sauté + 1/2 cup curd",
        cals: 530, p: 33, c: 64, f: 13,
        tip: "Kovakka (ivy gourd) helps stabilize post-meal blood sugar levels."
      },
      {
        dish: "Matta Rice with Kerala Style Egg Curry (2 eggs) & Beetroot Thoran",
        portion: "1 cup Matta rice + 2 whole boiled eggs in roasted masala gravy + 1 bowl beetroot thoran + Moru",
        cals: 505, p: 22, c: 63, f: 16,
        tip: "Beetroot is rich in dietary nitrates which boost workout endurance and circulation."
      },
      {
        dish: "Matta Rice with Kozhi Kurumulaku (Black Pepper Chicken) & Padavalanga Thoran",
        portion: "1 cup Matta rice + 120g Kerala pepper chicken breast + 1 bowl snake gourd thoran + clear Rasam",
        cals: 500, p: 36, c: 58, f: 11,
        tip: "Snake gourd is extremely low in calories and water-dense, filling your stomach naturally."
      },
      {
        dish: "Matta Rice with Meen Peera Pattichathu (Fish with Shallots & Bird's Eye Chili) & Dal",
        portion: "1 cup Matta rice + 1 portion steamed fish with crushed kanthari & shallots + 1/2 bowl parippu + cucumber salad",
        cals: 515, p: 34, c: 61, f: 12,
        tip: "Kanthari (bird's eye chili) contains capsaicin which mildly elevates thermogenesis."
      }
    ],
    pescatarian: [
      {
        dish: "Kerala Matta Rice with Nadan Ayala (Mackerel) Curry & Cabbage Thoran",
        portion: "1 cup cooked Matta rice + 1 portion Ayala fish curry (Kudampuli style) + 1 bowl cabbage thoran + 1 glass Moru",
        cals: 520, p: 32, c: 62, f: 14,
        tip: "Rich in Omega-3 EPA & DHA. Authentic Kudampuli gives intense flavor with zero oil."
      },
      {
        dish: "Matta Rice with Mathi (Sardine) Pollichathu & Cheera Thoran",
        portion: "1 cup Matta rice + 2 leaf-wrapped tawa roasted Sardines + 1 bowl red spinach thoran + Rasam",
        cals: 495, p: 31, c: 58, f: 13,
        tip: "Sardines offer calcium, vitamin D, and heart-healthy fats."
      },
      {
        dish: "Matta Rice with Nadan Fish Curry, Kovakka Mezhukkupuratti & Spiced Curd",
        portion: "1 cup Matta rice + 1 portion fish curry (red chili & Malabar tamarind) + 1 bowl ivy gourd sauté + 1/2 cup curd",
        cals: 510, p: 32, c: 62, f: 13,
        tip: "Ivy gourd is revered in Ayurveda for metabolic balance."
      },
      {
        dish: "Matta Rice with Kerala Style Egg Curry (2 eggs) & Beetroot Thoran",
        portion: "1 cup Matta rice + 2 eggs in spicy onion-tomato gravy + 1 bowl beetroot thoran + Moru",
        cals: 505, p: 22, c: 63, f: 16,
        tip: "High satiety meal keeping you energized for the afternoon."
      },
      {
        dish: "Matta Rice with Karimeen / Pomfret Tawa Roast & Beans Thoran",
        portion: "1 cup Matta rice + 1 tawa roasted fish with crushed spices + 1 bowl green beans thoran + Rasam",
        cals: 515, p: 34, c: 60, f: 13,
        tip: "Roast on an iron skillet with 1 tsp oil instead of deep frying."
      },
      {
        dish: "Matta Rice with Meen Peera (Steamed Fish with Green Chili) & Parippu",
        portion: "1 cup Matta rice + 1 portion steamed fish peera + 1/2 bowl yellow dal + Moru curry",
        cals: 510, p: 33, c: 62, f: 12,
        tip: "Steaming retains delicate nutrients and keeps calories strictly controlled."
      },
      {
        dish: "Matta Rice with Anchovy (Netholi) Curry, Padavalanga Thoran & Salad",
        portion: "1 cup Matta rice + 1 portion Netholi fish curry + 1 bowl snake gourd thoran + cucumber-tomato slices",
        cals: 485, p: 29, c: 60, f: 12,
        tip: "Small fish eaten with bones provide bioavailable calcium."
      }
    ],
    eggetarian: [
      {
        dish: "Matta Rice with Kerala Style Egg Curry (2 eggs) & Cabbage-Cherupayar Thoran",
        portion: "1 cup Matta rice + 2 boiled eggs in spicy gravy + 1 bowl cabbage with green gram thoran + Moru",
        cals: 515, p: 24, c: 62, f: 16,
        tip: "Adding green gram to cabbage thoran doubles the protein and fiber content."
      },
      {
        dish: "Matta Rice with Kerala Parippu Curry, Boiled Egg & Cheera Thoran",
        portion: "1 cup Matta rice + 1 bowl parippu curry (yellow dal with cumin) + 1 boiled egg + 1 bowl red spinach thoran",
        cals: 500, p: 22, c: 65, f: 14,
        tip: "Dal provides lysine while rice provides methionine, forming a complete amino acid profile."
      },
      {
        dish: "Matta Rice with Kerala Paneer Pepper Fry & Beetroot Pachadi",
        portion: "1 cup Matta rice + 80g roasted paneer with shallots & pepper + 1 bowl beetroot yogurt pachadi + Rasam",
        cals: 525, p: 21, c: 61, f: 18,
        tip: "Paneer provides steady, slow-digesting casein protein."
      },
      {
        dish: "Matta Rice with Mutta Thoran (Egg Scramble with Veggies) & Sambar",
        portion: "1 cup Matta rice + 2 eggs scrambled with onions, carrots, curry leaves + 1 bowl vegetable sambar",
        cals: 495, p: 21, c: 60, f: 15,
        tip: "A quick, satisfying meal loaded with vitamins and essential fats."
      },
      {
        dish: "Matta Rice with Soya Chunks Nadan Roast & Kovakka Mezhukkupuratti",
        portion: "1 cup Matta rice + 1 bowl Kerala spiced soya chunks roast + 1 bowl ivy gourd sauté + 1 glass Moru",
        cals: 510, p: 32, c: 64, f: 11,
        tip: "Soya chunks contain over 50% pure plant protein by dry weight."
      },
      {
        dish: "Matta Rice with Green Peas Masala, 1 Boiled Egg & Beans Thoran",
        portion: "1 cup Matta rice + 1 bowl green peas curry + 1 boiled egg + 1 bowl green beans thoran",
        cals: 505, p: 21, c: 66, f: 13,
        tip: "Fiber-rich combination that prevents afternoon energy slumps."
      },
      {
        dish: "Matta Rice with Erissery (Pumpkin & Red Cowpeas), Boiled Egg & Rasam",
        portion: "1 cup Matta rice + 1 bowl Vanpayar Erissery + 1 boiled egg + spicy tomato rasam",
        cals: 510, p: 22, c: 66, f: 13,
        tip: "Red cowpeas (vanpayar) are powerhouse sources of iron and resistant starch."
      }
    ],
    vegetarian: [
      {
        dish: "Kerala Matta Rice with Nadan Parippu Curry, Cabbage-Cherupayar Thoran & Moru",
        portion: "1 cup Matta rice + 1 bowl thick yellow dal curry + 1 bowl cabbage with green gram thoran + 1 glass spiced Moru",
        cals: 495, p: 19, c: 72, f: 11,
        tip: "Moru curry gives probiotic gut benefits with almost zero fat."
      },
      {
        dish: "Matta Rice with Soya Chunks Kerala Roast & Cheera (Red Spinach) Thoran",
        portion: "1 cup Matta rice + 1 large bowl spicy soya chunks dry roast + 1 bowl red spinach thoran + Rasam",
        cals: 515, p: 32, c: 64, f: 11,
        tip: "Soya chunks provide top-tier vegetarian protein to protect muscle mass during a calorie deficit."
      },
      {
        dish: "Matta Rice with Kerala Paneer Pepper Fry & Beetroot Pachadi",
        portion: "1 cup Matta rice + 80g tawa paneer cubes with shallots & crushed pepper + 1 bowl beetroot yogurt pachadi",
        cals: 525, p: 20, c: 62, f: 18,
        tip: "Use low-fat paneer and shallow roast on non-stick pan with 1/2 tsp coconut oil."
      },
      {
        dish: "Matta Rice with Kerala Drumstick Sambar, Beans Thoran & Curd",
        portion: "1 cup Matta rice + 1.5 bowl thick dal sambar with drumsticks + 1 bowl French beans thoran + 1/2 cup curd",
        cals: 490, p: 18, c: 74, f: 10,
        tip: "Drumsticks (Moringa) are loaded with antioxidants and regulate lipid profile."
      },
      {
        dish: "Matta Rice with Erissery (Red Cowpeas & Pumpkin) & Kovakka Mezhukkupuratti",
        portion: "1 cup Matta rice + 1 large bowl Vanpayar Erissery + 1 bowl ivy gourd sauté + clear Rasam",
        cals: 505, p: 18, c: 75, f: 11,
        tip: "Pumpkin adds rich beta-carotene and creamy body without needing extra coconut."
      },
      {
        dish: "Matta Rice with Kerala Mushroom Pepper Roast & Parippu Curry",
        portion: "1 cup Matta rice + 1 bowl spicy button mushroom roast + 1/2 bowl yellow moong dal + Moru",
        cals: 480, p: 19, c: 68, f: 11,
        tip: "Mushrooms provide deep umami flavor, ergothioneine, and high water volume."
      },
      {
        dish: "Matta Rice with Olan (Ash Gourd & Red Cowpeas) & Pavakka (Bitter Gourd) Stir Fry",
        portion: "1 cup Matta rice + 1 large bowl Olan (light coconut milk) + 1 bowl crispy sliced bitter gourd sauté",
        cals: 485, p: 16, c: 70, f: 12,
        tip: "Bitter gourd is renowned for improving cellular insulin sensitivity."
      }
    ]
  },

  snacks: [
    {
      dish: "Chilled Kerala Sambharam (Spiced Buttermilk) + Roasted Kadala",
      portion: "1 tall glass buttermilk (with crushed ginger, green chili, curry leaves) + 2 tbsp roasted chickpeas",
      cals: 160, p: 8, c: 22, f: 3,
      tip: "The quintessential Kerala refresher. Zero junk calories, aids gut digestion instantly."
    },
    {
      dish: "Kattan Chaya (Kerala Black Tea) + Boiled Cherupayar (Green Gram)",
      portion: "1 cup unsweetened black tea with cardamom + 1/2 cup salted boiled green gram with a hint of coconut",
      cals: 175, p: 9, c: 26, f: 2,
      tip: "Satisfies 4 PM savory cravings with pure fiber and plant protein."
    },
    {
      dish: "Tender Coconut Water (Karikku) + Handful of Roasted Almonds (8-10)",
      portion: "1 fresh tender coconut water + 10 raw/roasted almonds",
      cals: 190, p: 5, c: 15, f: 12,
      tip: "Natural electrolyte restoration with magnesium and vitamin E."
    },
    {
      dish: "Kattan Kaapi (Black Coffee with Dry Ginger/Sukku) + 2 Boiled Egg Whites",
      portion: "1 cup Sukku black coffee (no sugar) + 2 boiled egg whites sprinkled with black pepper",
      cals: 85, p: 8, c: 4, f: 1,
      tip: "Lean protein hit with thermogenic caffeine and ginger."
    },
    {
      dish: "Fresh Papaya or Guava Slices + Sambharam",
      portion: "1 medium bowl fresh local papaya or guava with black salt + 1 glass spiced buttermilk",
      cals: 130, p: 4, c: 24, f: 2,
      tip: "High in digestive enzymes (papain) and vitamin C."
    },
    {
      dish: "Steamed Nendran Banana (Half portion) + Sukku Chaya",
      portion: "1/2 ripe Nendran banana steamed + 1 cup spiced dry ginger tea",
      cals: 155, p: 2, c: 36, f: 1,
      tip: "Steaming Nendran satisfies evening sweet cravings naturally without processed sugar."
    },
    {
      dish: "Cucumber & Tomato Salad with Kerala Spiced Moru",
      portion: "1 plate sliced kakka (cucumber) and tomatoes seasoned with pepper + 1 tall glass Moru",
      cals: 95, p: 4, c: 14, f: 2,
      tip: "Ultra hydrating, zero-guilt snack with almost zero caloric impact."
    }
  ],

  dinner: {
    nonveg: [
      {
        dish: "Whole Wheat Chapatis (2) with Grilled Tawa Fish & Cucumber Salad",
        portion: "2 thin oil-free chapatis + 120g pan-seared fish with Kerala spices + fresh salad",
        cals: 420, p: 32, c: 45, f: 9,
        tip: "Light, clean dinner that digests smoothly before sleep."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Nadan Chicken Breast Pepper Curry",
        portion: "2 soft chapatis + 120g chicken breast in onion, tomato, and black pepper gravy",
        cals: 430, p: 35, c: 46, f: 10,
        tip: "Black pepper helps with nighttime metabolism and clears airways."
      },
      {
        dish: "Steamed Idiyappam (2) with Kerala Egg Roast & Salad",
        portion: "2 string hoppers + 2 boiled eggs in thick shallot masala + cucumber slices",
        cals: 390, p: 18, c: 46, f: 12,
        tip: "Keep dinner light by replacing rice with steamed idiyappam."
      },
      {
        dish: "Kerala Spiced Chicken Vegetable Soup with 1 Whole Wheat Chapati",
        portion: "1 large bowl shredded chicken breast soup with carrots, beans, pepper + 1 chapati",
        cals: 360, p: 29, c: 36, f: 8,
        tip: "Warm and comforting, perfect for rainy evenings or restful sleep."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Kerala Egg Porichathu (Bhurji) & Dal",
        portion: "2 chapatis + scrambled eggs with shallots, curry leaves, chili + 1/2 bowl yellow dal",
        cals: 425, p: 22, c: 48, f: 13,
        tip: "High satiety ensures you wake up without midnight hunger pangs."
      },
      {
        dish: "Steamed Cherupayar (Green Gram) with Fish Tikka & Spiced Moru",
        portion: "1 bowl steamed green gram + 1 portion grilled fish tikka + 1 glass buttermilk",
        cals: 410, p: 34, c: 42, f: 10,
        tip: "Grain-free dinner option rich in fiber and lean marine protein."
      },
      {
        dish: "Kerala Red Rice Kanji (Portion Controlled 1 bowl) with Payar & Chammanthi",
        portion: "1 measured bowl warm Matta kanji + 1/2 bowl spiced green gram + 1 tbsp coconut-shallot chammanthi",
        cals: 380, p: 14, c: 62, f: 7,
        tip: "The classic Kerala comfort meal. Keep rice strictly to 1 bowl."
      }
    ],
    pescatarian: [
      {
        dish: "Whole Wheat Chapatis (2) with Grilled Tawa Fish & Cucumber Salad",
        portion: "2 thin oil-free chapatis + 120g pan-seared fish with Kerala spices + fresh salad",
        cals: 420, p: 32, c: 45, f: 9,
        tip: "Light, clean dinner that digests smoothly before sleep."
      },
      {
        dish: "Steamed Idiyappam (2) with Kerala Egg Roast & Salad",
        portion: "2 string hoppers + 2 boiled eggs in thick shallot masala + cucumber slices",
        cals: 390, p: 18, c: 46, f: 12,
        tip: "Steamed carbs combined with high-biological value egg protein."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Fish Peera & 1/2 bowl Dal",
        portion: "2 chapatis + steamed fish peera with shallots & kanthari + 1/2 cup yellow dal",
        cals: 415, p: 30, c: 48, f: 10,
        tip: "Steamed fish retains high omega-3 fatty acids."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Egg Bhurji (Kerala Style) & Moru",
        portion: "2 chapatis + 2 eggs scrambled with shallots, curry leaves & pepper + 1 glass buttermilk",
        cals: 410, p: 20, c: 46, f: 13,
        tip: "Quick 10-minute dinner high in choline and protein."
      },
      {
        dish: "Kerala Red Rice Kanji with Steamed Cherupayar & Chammanthi",
        portion: "1 bowl warm Matta kanji + 1/2 bowl spiced green gram + 1 tbsp chammanthi",
        cals: 380, p: 14, c: 62, f: 7,
        tip: "Warm porridge soothing to the digestive tract."
      },
      {
        dish: "Steamed Idiyappam (2) with Meen Curry (Kudampuli style) & Veggie Slices",
        portion: "2 string hoppers + 1 portion Kerala fish curry + cucumber slices",
        cals: 395, p: 27, c: 46, f: 10,
        tip: "Kudampuli adds tang and aids digestion at night."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Nadan Parippu & 1 Boiled Egg",
        portion: "2 chapatis + 1 bowl yellow dal with cumin & mustard + 1 boiled egg",
        cals: 410, p: 19, c: 54, f: 11,
        tip: "Balanced plant and poultry protein blend."
      }
    ],
    eggetarian: [
      {
        dish: "Whole Wheat Chapatis (2) with Kerala Egg Roast & Cucumber Raita",
        portion: "2 soft chapatis + 2 boiled eggs in spicy shallot gravy + 1/2 cup cucumber yogurt raita",
        cals: 420, p: 20, c: 46, f: 14,
        tip: "The coolness of cucumber raita balances spicy Kerala roast."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Soya Chunks Kerala Pepper Roast",
        portion: "2 chapatis + 1 bowl spicy soya chunks dry roast + green salad",
        cals: 415, p: 28, c: 50, f: 9,
        tip: "High plant protein keeps evening hunger completely absent."
      },
      {
        dish: "Steamed Idiyappam (2) with Kerala Egg Curry & Salad",
        portion: "2 string hoppers + 2 eggs in onion-tomato-coriander gravy + salad",
        cals: 395, p: 19, c: 48, f: 12,
        tip: "Light and non-bloating dinner before bed."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Kerala Paneer Bhurji (Scramble)",
        portion: "2 chapatis + 80g paneer scrambled with shallots, tomatoes, curry leaves, pepper",
        cals: 430, p: 20, c: 45, f: 17,
        tip: "Rich in calcium and healthy fats for hormone production."
      },
      {
        dish: "Kerala Red Rice Kanji with Cherupayar & Egg Whites",
        portion: "1 bowl warm Matta kanji + 1/2 bowl spiced green gram + 2 boiled egg whites",
        cals: 375, p: 18, c: 60, f: 5,
        tip: "Traditional soothing comfort food adapted for fat loss."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Nadan Dal & 1 Boiled Egg",
        portion: "2 chapatis + 1 bowl yellow moong dal + 1 boiled egg + cucumber slices",
        cals: 405, p: 19, c: 52, f: 11,
        tip: "Easy to digest within 90 minutes of eating."
      },
      {
        dish: "Steamed Cherupayar (Green Gram) with Egg Omelette & Spiced Moru",
        portion: "1 bowl seasoned green gram + 1 whole egg omelette with green chilies + 1 glass Moru",
        cals: 390, p: 21, c: 42, f: 12,
        tip: "Grain-free evening meal ideal for plateau breaking."
      }
    ],
    vegetarian: [
      {
        dish: "Whole Wheat Chapatis (2) with Soya Chunks Kerala Pepper Roast",
        portion: "2 soft chapatis + 1 large bowl spicy soya chunks dry roast + cucumber slices",
        cals: 415, p: 29, c: 51, f: 9,
        tip: "Soya chunks provide complete amino acids comparable to chicken breast."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Kerala Paneer Pepper Fry & Dal",
        portion: "2 chapatis + 70g paneer cubes roasted with shallots & crushed pepper + 1/2 cup dal",
        cals: 435, p: 21, c: 48, f: 16,
        tip: "High satiety and promotes sound sleep through natural tryptophan."
      },
      {
        dish: "Steamed Idiyappam (2) with Kerala Vegetable Stew",
        portion: "2 string hoppers + 1 bowl vegetable stew made with light coconut milk & spices",
        cals: 350, p: 8, c: 54, f: 9,
        tip: "Lightest dinner option for days when lunch was heavy."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Nadan Parippu Curry & Kovakka Thoran",
        portion: "2 chapatis + 1 bowl thick yellow dal curry + 1 bowl ivy gourd sauté",
        cals: 410, p: 17, c: 58, f: 10,
        tip: "Plant fiber keeps gut transit smooth and healthy."
      },
      {
        dish: "Kerala Red Rice Kanji with Steamed Cherupayar & Thenga Chammanthi (1 tbsp)",
        portion: "1 measured bowl warm Matta kanji + 3/4 bowl spiced green gram + 1 tbsp roasted coconut chammanthi",
        cals: 385, p: 15, c: 64, f: 7,
        tip: "Ultimate Ayurvedic comfort meal. Easy on the stomach before sleep."
      },
      {
        dish: "Whole Wheat Chapatis (2) with Kerala Mushroom Pepper Roast & Curd",
        portion: "2 chapatis + 1 bowl button mushrooms sautéed in shallots & pepper + 1/2 cup curd",
        cals: 390, p: 16, c: 52, f: 11,
        tip: "Low in sodium and calories, rich in minerals."
      },
      {
        dish: "Steamed Cherupayar (Green Gram) with Grated Carrot, Coconut & Moru",
        portion: "1.25 bowl boiled seasoned green gram with grated carrots & 1 tsp coconut + 1 glass buttermilk",
        cals: 370, p: 18, c: 56, f: 7,
        tip: "Grain-free high-fiber vegetarian meal that stabilizes fasting glucose."
      }
    ]
  }
};

// Day Focus & Themes for 7 Days
const DAY_THEMES = [
  { day: "Day 1 (Monday)", theme: "High-Protein Kickoff", desc: "Jumpstart metabolic fire with iron-rich legumes and lean protein." },
  { day: "Day 2 (Tuesday)", theme: "Coastal Omega-3 Power", desc: "Optimize lipid health and brain clarity with traditional sea minerals." },
  { day: "Day 3 (Wednesday)", theme: "Fiber & Gut Restoration", desc: "Feed good gut flora with whole grains, green leafy cheera, and Moru." },
  { day: "Day 4 (Thursday)", theme: "Nadan Comfort Classics", desc: "Fermented appam and soothing stews for easy digestion." },
  { day: "Day 5 (Friday)", theme: "Thermogenic Spice Balance", desc: "Black pepper, ginger, and Kudampuli for natural metabolic boost." },
  { day: "Day 6 (Saturday)", theme: "Sustained Energy & Recovery", desc: "Rebuild muscle glycogen with slow-release Matta rice and lentils." },
  { day: "Day 7 (Sunday)", theme: "Mindful Traditional Feast", desc: "Enjoy your favorite Kerala staples with mindful portion control." }
];

// Grocery Checklist Data
const GROCERY_DATA = {
  staples: [
    "Kerala Red Matta Rice (parboiled brown rice)",
    "Whole Wheat Atta (for Chapatis)",
    "Red Rice Puttu Podi or Ragi Puttu Podi",
    "Idli / Dosa Rice & Urad Dal or ready batter",
    "Rolled Oats",
    "Idiyappam Podi (String hopper flour)"
  ],
  pulses: [
    "Nadan Kadala (Black chickpeas)",
    "Cherupayar (Whole Green Gram)",
    "Parippu (Yellow Moong / Toor Dal)",
    "Vanpayar (Red Cowpeas)"
  ],
  vegetables: [
    "Cheera (Red or Green Kerala Amaranth spinach)",
    "Cabbage, French Beans, Carrots",
    "Kovakka (Ivy Gourd) & Padavalanga (Snake Gourd)",
    "Muringakka (Drumsticks) & Ash Gourd (Kumbalanga)",
    "Shallots (Cheriya Ulli) - essential for Nadan flavor",
    "Cucumbers, Tomatoes, Green Chilies, Ginger, Garlic",
    "Fresh Curry Leaves (Kariveppila) & Coriander"
  ],
  spices: [
    "Kudampuli (Malabar Tamarind) - secret fat loss ingredient",
    "Cold-pressed Coconut Oil (for controlled 1-tsp tempering)",
    "Crushed Black Peppercorns & Turmeric powder",
    "Mustard seeds (Kadugu) & Cumin seeds (Jeerakam)"
  ],
  proteins: {
    nonveg: [
      "Skinless Chicken Breast (500g - 750g)",
      "Nadan Fish: Mathi (Sardines) / Ayala (Mackerel)",
      "Farm Fresh Eggs (1–2 dozen)",
      "Fresh Curd / Buttermilk (Moru)"
    ],
    pescatarian: [
      "Fresh Fish: Mathi (Sardines), Ayala (Mackerel), Seer fish",
      "Farm Fresh Eggs (1–2 dozen)",
      "Fresh Curd / Buttermilk (Moru)"
    ],
    eggetarian: [
      "Farm Fresh Eggs (1.5–2 dozen)",
      "Low-Fat Paneer (200g)",
      "Soya Chunks (1 pack)",
      "Fresh Curd / Buttermilk (Moru)"
    ],
    vegetarian: [
      "Low-Fat Paneer (250g)",
      "Soya Chunks (1-2 packs)",
      "Fresh White Button Mushrooms",
      "Fresh Curd / Buttermilk (Moru)"
    ]
  }
};

// ============================================================================
// 2. Calculations: BMR, TDEE, Deficit, Macros, and Water
// ============================================================================

/**
 * Calculates accurate BMR using Mifflin-St Jeor equation.
 */
function calculateBMR(gender, weightKg, heightCm, age) {
  // Height fallback if omitted
  const height = heightCm && heightCm > 50 ? heightCm : (gender === 'male' ? 172 : 160);
  
  if (gender === 'male') {
    return Math.round(10 * weightKg + 6.25 * height - 5 * age + 5);
  } else {
    return Math.round(10 * weightKg + 6.25 * height - 5 * age - 161);
  }
}

/**
 * Calculates TDEE based on physical activity level.
 */
function calculateTDEE(bmr, activity) {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725
  };
  const mult = multipliers[activity] || 1.375;
  return Math.round(bmr * mult);
}

/**
 * Calculates Fat-Loss Target Calories with safe floor limits.
 */
function calculateTargetCalories(tdee, goalSpeed, gender) {
  const deficits = {
    gentle: 250,     // ~0.25 kg/wk
    moderate: 500,   // ~0.50 kg/wk (Recommended)
    accelerated: 700 // ~0.75 kg/wk
  };

  const deficit = deficits[goalSpeed] || 500;
  let target = tdee - deficit;

  // Safe biological floor
  const floor = gender === 'male' ? 1500 : 1200;
  let isCapped = false;
  if (target < floor) {
    target = floor;
    isCapped = true;
  }

  return {
    target,
    actualDeficit: tdee - target,
    isCapped,
    tdee
  };
}

/**
 * Calculates high-protein fat-loss macronutrient distribution.
 */
function calculateMacros(targetCal, weightKg) {
  // Protein: approx 1.7 - 2.0g per kg body weight (capped reasonably at 30% of total cals)
  let proteinGrams = Math.round(weightKg * 1.8);
  let proteinCal = proteinGrams * 4;
  
  // Guardrail: don't let protein exceed 35% or be lower than 20%
  if (proteinCal > targetCal * 0.35) {
    proteinGrams = Math.round((targetCal * 0.30) / 4);
    proteinCal = proteinGrams * 4;
  } else if (proteinCal < targetCal * 0.20) {
    proteinGrams = Math.round((targetCal * 0.22) / 4);
    proteinCal = proteinGrams * 4;
  }

  // Fats: 25 - 28% of total calories (healthy Kerala cold-pressed coconut oil, fish, seeds)
  const fatCal = targetCal * 0.26;
  const fatGrams = Math.round(fatCal / 9);

  // Carbs: Remainder calories
  const carbCal = targetCal - (proteinCal + (fatGrams * 9));
  const carbGrams = Math.max(80, Math.round(carbCal / 4));

  const proteinPct = Math.round((proteinCal / targetCal) * 100);
  const fatPct = Math.round(((fatGrams * 9) / targetCal) * 100);
  const carbPct = Math.max(10, 100 - (proteinPct + fatPct));

  return {
    protein: proteinGrams,
    proteinPct,
    carbs: carbGrams,
    carbPct,
    fats: fatGrams,
    fatPct
  };
}

/**
 * Calculates optimal water intake in Litres and 250ml glasses.
 */
function calculateWaterIntake(weightKg, activity) {
  // Base: 35ml per kg body weight
  let ml = weightKg * 35;

  // Activity add-on
  if (activity === 'light') ml += 300;
  else if (activity === 'moderate') ml += 500;
  else if (activity === 'active') ml += 750;

  const litres = (ml / 1000).toFixed(1);
  const glasses = Math.round(ml / 250);

  return {
    litres,
    glasses,
    ml
  };
}

// ============================================================================
// 3. Plan Generation & State Management
// ============================================================================

let currentPlanState = null;
let currentActiveDayIndex = 0;
let isFullWeekView = false;
let loggedWaterGlasses = 0;

/**
 * Generates the full 7-day meal plan based on preferences.
 */
function generateWeekPlan(preference, calorieData) {
  const bfPool = KERALA_MEAL_DATABASE.breakfast[preference] || KERALA_MEAL_DATABASE.breakfast.nonveg;
  const lunchPool = KERALA_MEAL_DATABASE.lunch[preference] || KERALA_MEAL_DATABASE.lunch.nonveg;
  const dinnerPool = KERALA_MEAL_DATABASE.dinner[preference] || KERALA_MEAL_DATABASE.dinner.nonveg;
  const snackPool = KERALA_MEAL_DATABASE.snacks;

  // Shuffle pools slightly to provide variety upon regeneration
  const shuffledBf = [...bfPool].sort(() => Math.random() - 0.5);
  const shuffledLunch = [...lunchPool].sort(() => Math.random() - 0.5);
  const shuffledDinner = [...dinnerPool].sort(() => Math.random() - 0.5);
  const shuffledSnack = [...snackPool].sort(() => Math.random() - 0.5);

  const days = [];

  for (let i = 0; i < 7; i++) {
    const bf = shuffledBf[i % shuffledBf.length];
    const lunch = shuffledLunch[i % shuffledLunch.length];
    const snack = shuffledSnack[i % shuffledSnack.length];
    const dinner = shuffledDinner[i % shuffledDinner.length];

    const dayTotalCals = bf.cals + lunch.cals + snack.cals + dinner.cals;
    const dayTotalProtein = bf.p + lunch.p + snack.p + dinner.p;

    days.push({
      dayInfo: DAY_THEMES[i],
      breakfast: bf,
      lunch: lunch,
      snack: snack,
      dinner: dinner,
      totalCals: dayTotalCals,
      totalProtein: dayTotalProtein
    });
  }

  return days;
}

// ============================================================================
// 4. Animation Engines & Interactive Motion Systems
// ============================================================================

/**
 * Global Motion Settings
 */
let currentMotionMode = localStorage.getItem('kerala_diet_motion') || 'dynamic';

function applyMotionMode(mode) {
  currentMotionMode = mode;
  localStorage.setItem('kerala_diet_motion', mode);
  document.body.classList.remove('motion-dynamic', 'motion-gentle', 'motion-off');
  document.body.classList.add(`motion-${mode}`);

  const label = document.getElementById('motionLabel');
  if (label) {
    if (mode === 'dynamic') label.textContent = 'Motion: Dynamic';
    else if (mode === 'gentle') label.textContent = 'Motion: Gentle';
    else label.textContent = 'Motion: Off';
  }
}

/**
 * Interactive Ambient Canvas Engine: Floating Kerala Herbs & Spice Particles
 */
let ambientEngine = null;

function initAmbientCanvas() {
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
  });

  // Particle types: curry leaf, mustard seed / spice ember, water drop, golden halo
  const PARTICLE_COUNT = window.innerWidth < 768 ? 24 : 45;
  const particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const typeRoll = Math.random();
    let type = 'leaf';
    if (typeRoll < 0.35) type = 'leaf';
    else if (typeRoll < 0.65) type = 'ember';
    else if (typeRoll < 0.85) type = 'drop';
    else type = 'halo';

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 5,
      type,
      vx: (Math.random() - 0.5) * 0.45,
      vy: Math.random() * -0.6 - 0.2, // Drifting upwards like warm steam/spice aroma
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.02,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      wobbleOffset: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.35 + 0.2
    });
  }

  let animationFrameId = null;
  let isRunning = true;

  function drawCurryLeaf(x, y, size, angle, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.7, -size * 0.5, size * 0.7, size * 0.5, 0, size);
    ctx.bezierCurveTo(-size * 0.7, size * 0.5, -size * 0.7, -size * 0.5, 0, -size);
    ctx.fill();

    // Leaf vein
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.8);
    ctx.lineTo(0, size * 0.8);
    ctx.stroke();
    ctx.restore();
  }

  function drawSpiceEmber(x, y, size, alpha) {
    ctx.save();
    ctx.fillStyle = `rgba(245, 158, 11, ${alpha * 1.2})`;
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = size * 1.5;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWaterDrop(x, y, size, alpha) {
    ctx.save();
    ctx.fillStyle = `rgba(56, 189, 248, ${alpha * 0.9})`;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawHalo(x, y, size, alpha) {
    ctx.save();
    const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
    grad.addColorStop(0, `rgba(52, 211, 153, ${alpha * 0.5})`);
    grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, size * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function render(time) {
    if (!isRunning || currentMotionMode === 'off') {
      animationFrameId = requestAnimationFrame(render);
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Smooth mouse position
    mouse.x += (mouse.targetX - mouse.x) * 0.1;
    mouse.y += (mouse.targetY - mouse.y) * 0.1;

    for (let p of particles) {
      // Gentle wobble & drift
      p.angle += p.vAngle;
      const wobble = Math.sin(time * p.wobbleSpeed + p.wobbleOffset) * 0.4;
      p.x += p.vx + wobble;
      p.y += p.vy;

      // Mouse repulsion
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130 && currentMotionMode === 'dynamic') {
        const force = (130 - dist) / 130;
        p.x += (dx / dist) * force * 3;
        p.y += (dy / dist) * force * 3;
      }

      // Wrap around edges
      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      } else if (p.y > height + 20) {
        p.y = -20;
      }
      if (p.x < -20) p.x = width + 20;
      else if (p.x > width + 20) p.x = -20;

      // Draw particle based on type
      if (p.type === 'leaf') {
        drawCurryLeaf(p.x, p.y, p.size, p.angle, p.alpha);
      } else if (p.type === 'ember') {
        drawSpiceEmber(p.x, p.y, p.size, p.alpha);
      } else if (p.type === 'drop') {
        drawWaterDrop(p.x, p.y, p.size, p.alpha);
      } else {
        drawHalo(p.x, p.y, p.size, p.alpha);
      }
    }

    animationFrameId = requestAnimationFrame(render);
  }

  animationFrameId = requestAnimationFrame(render);

  document.addEventListener('visibilitychange', () => {
    isRunning = !document.hidden;
  });

  ambientEngine = {
    stop: () => cancelAnimationFrame(animationFrameId)
  };
}

/**
 * Confetti Canvas Celebration Engine
 */
let confettiEngine = null;

function initConfettiCanvas() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const activeConfetti = [];
  const COLORS = ['#10b981', '#059669', '#34d399', '#f59e0b', '#fbbf24', '#0284c7', '#38bdf8', '#f43f5e'];

  function triggerBurst(originX, originY, count = 90) {
    if (currentMotionMode === 'off') return;
    const startX = originX !== undefined ? originX : width / 2;
    const startY = originY !== undefined ? originY : height * 0.45;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 6;
      activeConfetti.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4, // slight upward kick
        size: Math.random() * 8 + 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        gravity: 0.28,
        drag: 0.96,
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 60 + 90,
        shape: Math.random() > 0.4 ? 'rect' : 'circle'
      });
    }

    if (!isLooping) {
      isLooping = true;
      requestAnimationFrame(updateLoop);
    }
  }

  let isLooping = false;
  function updateLoop() {
    if (activeConfetti.length === 0) {
      ctx.clearRect(0, 0, width, height);
      isLooping = false;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = activeConfetti.length - 1; i >= 0; i--) {
      const p = activeConfetti[i];
      p.life++;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;

      if (p.life > p.maxLife * 0.7) {
        p.alpha -= 0.035;
      }

      if (p.alpha <= 0 || p.y > height + 20) {
        activeConfetti.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(updateLoop);
  }

  confettiEngine = { trigger: triggerBurst };
}

/**
 * Animated Number Counter Helper
 */
function animateCounter(element, target, duration = 1000, isDecimal = false) {
  if (!element) return;
  if (currentMotionMode === 'off') {
    element.textContent = isDecimal ? target.toFixed(1) : Math.round(target).toLocaleString();
    return;
  }

  const start = 0;
  const startTime = performance.now();

  function easeOutExpo(x) {
    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
  }

  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutExpo(progress);
    const current = start + (target - start) * eased;

    element.textContent = isDecimal 
      ? current.toFixed(1) 
      : Math.round(current).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      element.textContent = isDecimal 
        ? target.toFixed(1) 
        : Math.round(target).toLocaleString();
    }
  }

  requestAnimationFrame(frame);
}

/**
 * Rotating Headline Keyword Animator
 */
function initRotatingHeadline() {
  const wrapper = document.getElementById('rotatingHeadlineWrapper');
  if (!wrapper) return;

  const items = wrapper.querySelectorAll('.rotating-text');
  if (items.length < 2) return;

  let currentIndex = 0;
  setInterval(() => {
    if (currentMotionMode === 'off') return;
    const current = items[currentIndex];
    currentIndex = (currentIndex + 1) % items.length;
    const next = items[currentIndex];

    current.classList.remove('active');
    current.classList.add('exit');

    next.classList.remove('exit');
    next.classList.add('active');

    setTimeout(() => {
      current.classList.remove('exit');
    }, 600);
  }, 3200);
}

/**
 * 3D Magnetic Perspective Tilt on Cards
 */
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (currentMotionMode === 'off') return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Max tilt angle
      const maxTilt = 6;
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/**
 * Scroll Reveal Animation Engine (IntersectionObserver)
 */
function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/**
 * Water Splash Droplet Burst on Glass Click
 */
function createWaterSplash(clientX, clientY) {
  if (currentMotionMode === 'off') return;
  const count = 10;
  for (let i = 0; i < count; i++) {
    const drop = document.createElement('div');
    drop.className = 'water-splash-drop';

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 32 + 14;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    drop.style.left = `${clientX}px`;
    drop.style.top = `${clientY}px`;
    drop.style.setProperty('--dx', `${dx}px`);
    drop.style.setProperty('--dy', `${dy}px`);

    document.body.appendChild(drop);
    setTimeout(() => drop.remove(), 700);
  }
}

/**
 * Updates the Day Tabs Sliding Glider Indicator
 */
function updateGlider(activeTab) {
  const glider = document.getElementById('dayTabsGlider');
  if (!glider || !activeTab) return;

  const left = activeTab.offsetLeft;
  const width = activeTab.offsetWidth;

  glider.style.left = `${left}px`;
  glider.style.width = `${width}px`;
}

// ============================================================================
// 5. UI Rendering Functions
// ============================================================================

/**
 * Updates summary metrics cards with smooth count-up animations & progress bars.
 */
function renderMetrics(calcData, userInputs) {
  const { bmr, tdee, targetCal, actualDeficit, isCapped, macros, water } = calcData;

  // Animate Target Calories & Energy
  animateCounter(document.getElementById('metricTargetCal'), targetCal, 1100);
  animateCounter(document.getElementById('metricTdeeCal'), tdee, 1100);
  animateCounter(document.getElementById('metricBmrCal'), bmr, 1100);

  document.getElementById('metricDeficitBadge').textContent = isCapped 
    ? `Safe Minimum Floor (${targetCal} kcal)` 
    : `-${actualDeficit} kcal deficit`;

  // Animate Calorie Deficit Bar (Target vs TDEE percentage)
  const deficitPct = Math.min(100, Math.round((targetCal / tdee) * 100));
  const deficitBar = document.getElementById('calorieDeficitBar');
  if (deficitBar) {
    deficitBar.style.width = `${deficitPct}%`;
  }

  // Animate Water Intake
  animateCounter(document.getElementById('metricWaterLitres'), parseFloat(water.litres), 900, true);
  document.getElementById('metricWaterGlasses').innerHTML = 
    `&approx; <strong>${water.glasses} glasses</strong> (250ml each) &bull; Sambharam &amp; Jeera water included`;

  // Animate Macros
  animateCounter(document.getElementById('macroProtein'), macros.protein, 900);
  document.getElementById('macroProteinPct').textContent = `(${macros.proteinPct}%)`;

  animateCounter(document.getElementById('macroCarbs'), macros.carbs, 900);
  document.getElementById('macroCarbsPct').textContent = `(${macros.carbPct}%)`;

  animateCounter(document.getElementById('macroFats'), macros.fats, 900);
  document.getElementById('macroFatsPct').textContent = `(${macros.fatPct}%)`;

  // Animate Macro Segments Bar
  const segP = document.getElementById('macroSegProtein');
  const segC = document.getElementById('macroSegCarbs');
  const segF = document.getElementById('macroSegFats');
  if (segP && segC && segF) {
    segP.style.width = `${macros.proteinPct}%`;
    segP.title = `Protein: ${macros.protein}g (${macros.proteinPct}%)`;
    segC.style.width = `${macros.carbPct}%`;
    segC.title = `Carbs: ${macros.carbs}g (${macros.carbPct}%)`;
    segF.style.width = `${macros.fatPct}%`;
    segF.title = `Fats: ${macros.fats}g (${macros.fatPct}%)`;
  }

  // Meal Budgets
  document.getElementById('budgetBreakfast').textContent = `${Math.round(targetCal * 0.25)} kcal`;
  document.getElementById('budgetLunch').textContent = `${Math.round(targetCal * 0.35)} kcal`;
  document.getElementById('budgetSnacks').textContent = `${Math.round(targetCal * 0.15)} kcal`;
  document.getElementById('budgetDinner').textContent = `${Math.round(targetCal * 0.25)} kcal`;

  // Plan Meta Summary
  const prefLabels = {
    nonveg: "Non-Vegetarian",
    pescatarian: "Fish & Egg (Pescatarian)",
    eggetarian: "Eggetarian",
    vegetarian: "Pure Vegetarian"
  };
  const speedLabels = {
    gentle: "Gentle (0.25 kg/wk)",
    moderate: "Standard Recommended (0.50 kg/wk)",
    accelerated: "Accelerated (0.75 kg/wk)"
  };

  document.getElementById('planMetaSummary').textContent = 
    `Profile: ${userInputs.age}y, ${userInputs.weight}kg, ${userInputs.gender} | ${prefLabels[userInputs.preference]} | ${speedLabels[userInputs.goalSpeed]}`;
}

/**
 * Renders the interactive water glasses widget with wave liquid animation.
 */
function renderWaterWidget(totalGlasses) {
  const row = document.getElementById('glassesRow');
  if (!row) return;
  row.innerHTML = '';

  document.getElementById('glassesTargetCount').textContent = totalGlasses;
  document.getElementById('glassesLoggedCount').textContent = loggedWaterGlasses;

  const pct = Math.min(100, Math.round((loggedWaterGlasses / totalGlasses) * 100));
  const waveFill = document.getElementById('waterWaveFill');
  const headerProg = document.getElementById('waterHeaderProgress');
  const pctBadge = document.getElementById('waterPctBadge');

  if (waveFill) waveFill.style.width = `${pct}%`;
  if (headerProg) headerProg.style.width = `${pct}%`;
  if (pctBadge) pctBadge.textContent = `${pct}% Done`;

  for (let i = 1; i <= totalGlasses; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `glass-btn ${i <= loggedWaterGlasses ? 'drank' : ''}`;
    btn.setAttribute('data-glass-num', i);
    btn.setAttribute('aria-label', `Water glass ${i} of ${totalGlasses}`);
    btn.title = `Click to toggle glass ${i}`;

    btn.innerHTML = `
      <span class="glass-icon">${i <= loggedWaterGlasses ? '🥤' : '💧'}</span>
      <span class="glass-num">#${i}</span>
    `;

    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      createWaterSplash(rect.left + rect.width / 2, rect.top + rect.height / 2);

      if (i === loggedWaterGlasses) {
        loggedWaterGlasses = i - 1;
      } else {
        loggedWaterGlasses = i;
      }
      renderWaterWidget(totalGlasses);

      if (loggedWaterGlasses === totalGlasses) {
        showToast("🎉 Spectacular hydration! Daily water goal completed!");
        if (confettiEngine) confettiEngine.trigger(rect.left, rect.top, 80);
      }
    });

    row.appendChild(btn);
  }
}

/**
 * Renders the single-day or full-week meal plan cards with staggered motion.
 */
function renderMealPlan(days) {
  const container = document.getElementById('mealPlanDisplay');
  if (!container) return;
  container.innerHTML = '';

  const daysToRender = isFullWeekView ? days : [days[currentActiveDayIndex]];

  daysToRender.forEach((dayData, idx) => {
    const card = document.createElement('article');
    card.className = 'day-plan-card';

    card.innerHTML = `
      <div class="day-card-header">
        <div class="day-header-left">
          <span class="day-pill">${dayData.dayInfo.day}</span>
          <div>
            <h3 class="day-theme-title">${dayData.dayInfo.theme}</h3>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">${dayData.dayInfo.desc}</p>
          </div>
        </div>
        <div class="day-total-cal">
          Daily Total: <strong>&approx; ${dayData.totalCals} kcal</strong> &bull; ${dayData.totalProtein}g Protein
        </div>
      </div>

      <div class="meals-grid">
        <!-- Breakfast -->
        <div class="meal-box" style="animation-delay: 0.05s;">
          <div class="meal-type-row">
            <span class="meal-badge badge-bf">Breakfast (~25%)</span>
            <span class="meal-cal-tag">&approx; ${dayData.breakfast.cals} kcal</span>
          </div>
          <div class="meal-main-info">
            <h4 class="meal-dish-name">${dayData.breakfast.dish}</h4>
            <p class="meal-portion"><strong>Portion:</strong> ${dayData.breakfast.portion}</p>
          </div>
          <div class="meal-cooking-tip">
            <strong>Kerala Prep Tip:</strong> ${dayData.breakfast.tip}
          </div>
          <div class="meal-macro-footer">
            <span>Protein: <strong>${dayData.breakfast.p}g</strong></span>
            <span>Carbs: <strong>${dayData.breakfast.c}g</strong></span>
            <span>Fat: <strong>${dayData.breakfast.f}g</strong></span>
          </div>
        </div>

        <!-- Lunch -->
        <div class="meal-box" style="animation-delay: 0.12s;">
          <div class="meal-type-row">
            <span class="meal-badge badge-lunch">Lunch (~35%)</span>
            <span class="meal-cal-tag">&approx; ${dayData.lunch.cals} kcal</span>
          </div>
          <div class="meal-main-info">
            <h4 class="meal-dish-name">${dayData.lunch.dish}</h4>
            <p class="meal-portion"><strong>Portion:</strong> ${dayData.lunch.portion}</p>
          </div>
          <div class="meal-cooking-tip">
            <strong>Kerala Prep Tip:</strong> ${dayData.lunch.tip}
          </div>
          <div class="meal-macro-footer">
            <span>Protein: <strong>${dayData.lunch.p}g</strong></span>
            <span>Carbs: <strong>${dayData.lunch.c}g</strong></span>
            <span>Fat: <strong>${dayData.lunch.f}g</strong></span>
          </div>
        </div>

        <!-- Snack -->
        <div class="meal-box" style="animation-delay: 0.19s;">
          <div class="meal-type-row">
            <span class="meal-badge badge-snack">4 PM Snack (~15%)</span>
            <span class="meal-cal-tag">&approx; ${dayData.snack.cals} kcal</span>
          </div>
          <div class="meal-main-info">
            <h4 class="meal-dish-name">${dayData.snack.dish}</h4>
            <p class="meal-portion"><strong>Portion:</strong> ${dayData.snack.portion}</p>
          </div>
          <div class="meal-cooking-tip">
            <strong>Kerala Prep Tip:</strong> ${dayData.snack.tip}
          </div>
          <div class="meal-macro-footer">
            <span>Protein: <strong>${dayData.snack.p}g</strong></span>
            <span>Carbs: <strong>${dayData.snack.c}g</strong></span>
            <span>Fat: <strong>${dayData.snack.f}g</strong></span>
          </div>
        </div>

        <!-- Dinner -->
        <div class="meal-box" style="animation-delay: 0.26s;">
          <div class="meal-type-row">
            <span class="meal-badge badge-dinner">Dinner (~25%)</span>
            <span class="meal-cal-tag">&approx; ${dayData.dinner.cals} kcal</span>
          </div>
          <div class="meal-main-info">
            <h4 class="meal-dish-name">${dayData.dinner.dish}</h4>
            <p class="meal-portion"><strong>Portion:</strong> ${dayData.dinner.portion}</p>
          </div>
          <div class="meal-cooking-tip">
            <strong>Kerala Prep Tip:</strong> ${dayData.dinner.tip}
          </div>
          <div class="meal-macro-footer">
            <span>Protein: <strong>${dayData.dinner.p}g</strong></span>
            <span>Carbs: <strong>${dayData.dinner.c}g</strong></span>
            <span>Fat: <strong>${dayData.dinner.f}g</strong></span>
          </div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

/**
 * Updates the Grocery Checklist with interactive packed checkboxes.
 */
let totalGroceryCount = 0;
let packedGroceryCount = 0;

function renderGroceryChecklist(preference) {
  const grid = document.getElementById('groceryGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const categories = [
    { title: "🌾 Kerala Whole Grains & Staples", items: GROCERY_DATA.staples },
    { title: "🫘 Nadan Pulses & Legumes", items: GROCERY_DATA.pulses },
    { title: "🥬 Fresh Veggies & Greens", items: GROCERY_DATA.vegetables },
    { title: "🌶️ Spices & Healthy Cooking Fats", items: GROCERY_DATA.spices },
    { title: "🍗 Quality Proteins & Dairy", items: GROCERY_DATA.proteins[preference] || GROCERY_DATA.proteins.nonveg }
  ];

  totalGroceryCount = 0;
  packedGroceryCount = 0;

  categories.forEach(cat => {
    totalGroceryCount += cat.items.length;
    const card = document.createElement('div');
    card.className = 'grocery-category-card';

    const itemsHtml = cat.items.map(item => `
      <li class="grocery-item-row" tabindex="0">
        <span class="grocery-checkbox" aria-hidden="true">✓</span>
        <span class="grocery-item-text">${item}</span>
      </li>
    `).join('');

    card.innerHTML = `
      <div class="category-title">${cat.title}</div>
      <ul class="grocery-items-list">
        ${itemsHtml}
      </ul>
    `;

    // Interactive item checking
    const rows = card.querySelectorAll('.grocery-item-row');
    rows.forEach(row => {
      row.addEventListener('click', () => {
        row.classList.toggle('packed');
        updateGroceryProgress();
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          row.classList.toggle('packed');
          updateGroceryProgress();
        }
      });
    });

    grid.appendChild(card);
  });

  updateGroceryProgress();
}

function updateGroceryProgress() {
  const packed = document.querySelectorAll('.grocery-item-row.packed').length;
  const badge = document.getElementById('groceryProgress');
  if (badge) {
    badge.textContent = `${packed} / ${totalGroceryCount} Packed`;
  }
}

/**
 * Toast Notification Helper
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// ============================================================================
// 6. User Interaction & Event Listeners
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Apply saved motion mode
  applyMotionMode(currentMotionMode);

  // Initialize Canvas & Motion Engines
  initAmbientCanvas();
  initConfettiCanvas();
  initRotatingHeadline();
  initTiltCards();
  initScrollReveal();

  const form = document.getElementById('dietForm');
  const btnDemo = document.getElementById('btnFillDemo');
  const inputSection = document.getElementById('inputSection');
  const resultsSection = document.getElementById('resultsSection');
  
  const dayTabs = document.querySelectorAll('.day-tab');
  const btnToggleFullWeek = document.getElementById('btnToggleFullWeek');
  const toggleViewText = document.getElementById('toggleViewText');
  
  const btnEditInputs = document.getElementById('btnEditInputs');
  const btnRecreate = document.getElementById('btnRecreate');
  const btnShufflePlan = document.getElementById('btnShufflePlan');
  const btnCopyPlan = document.getElementById('btnCopyPlan');
  const btnPrintPlan = document.getElementById('btnPrintPlan');
  const btnCopyGrocery = document.getElementById('btnCopyGrocery');
  const btnMotionToggle = document.getElementById('btnMotionToggle');

  // Motion Mode Toggle Button
  if (btnMotionToggle) {
    btnMotionToggle.addEventListener('click', () => {
      const nextMode = currentMotionMode === 'dynamic' ? 'gentle' : (currentMotionMode === 'gentle' ? 'off' : 'dynamic');
      applyMotionMode(nextMode);
      showToast(`Motion mode set to ${nextMode.toUpperCase()}`);
    });
  }

  // Interactive Quick Tips in Hero
  const tipPills = document.querySelectorAll('.interactive-pill');
  tipPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const tip = pill.getAttribute('data-tip');
      if (tip) showToast(`💡 Kerala Nutrition: ${tip}`);
    });
  });

  // Helper function to extract inputs and generate plan
  function triggerGeneration(shouldScroll = true, originEvent = null) {
    const age = parseInt(document.getElementById('userAge').value, 10);
    const weight = parseFloat(document.getElementById('userWeight').value);
    const height = parseFloat(document.getElementById('userHeight').value) || null;
    
    const genderEl = form.querySelector('input[name="gender"]:checked');
    const activityEl = form.querySelector('input[name="activity"]:checked');
    const preferenceEl = form.querySelector('input[name="preference"]:checked');
    const goalSpeedEl = form.querySelector('input[name="goalSpeed"]:checked');

    const gender = genderEl ? genderEl.value : 'female';
    const activity = activityEl ? activityEl.value : 'moderate';
    const preference = preferenceEl ? preferenceEl.value : 'nonveg';
    const goalSpeed = goalSpeedEl ? goalSpeedEl.value : 'moderate';

    // Validation
    if (isNaN(age) || age < 15 || age > 110) {
      showToast("Please enter a valid age between 15 and 99.");
      document.getElementById('userAge').focus();
      return;
    }

    if (isNaN(weight) || weight < 35 || weight > 250) {
      showToast("Please enter a realistic weight in kg (35 - 250kg).");
      document.getElementById('userWeight').focus();
      return;
    }

    // Save inputs to localStorage
    const userInputs = { age, weight, height, gender, activity, preference, goalSpeed };
    saveInputs(userInputs);

    // Run Calculations
    const bmr = calculateBMR(gender, weight, height, age);
    const tdee = calculateTDEE(bmr, activity);
    const calorieData = calculateTargetCalories(tdee, goalSpeed, gender);
    const macros = calculateMacros(calorieData.target, weight);
    const water = calculateWaterIntake(weight, activity);

    const calcData = {
      bmr,
      tdee,
      targetCal: calorieData.target,
      actualDeficit: calorieData.actualDeficit,
      isCapped: calorieData.isCapped,
      macros,
      water
    };

    // Generate 7-day meal plan
    const daysPlan = generateWeekPlan(preference, calorieData);

    // Save state
    currentPlanState = {
      userInputs,
      calcData,
      daysPlan
    };

    // Render Everything
    renderMetrics(calcData, userInputs);
    renderWaterWidget(water.glasses);
    renderMealPlan(daysPlan);
    renderGroceryChecklist(preference);

    // Show Results
    resultsSection.style.display = 'flex';
    resultsSection.classList.add('is-revealed');

    // Update active tab glider
    const activeTab = document.querySelector('.day-tab.active');
    if (activeTab) updateGlider(activeTab);

    // Trigger celebration confetti
    if (confettiEngine && shouldScroll) {
      const clickX = originEvent ? originEvent.clientX : window.innerWidth / 2;
      const clickY = originEvent ? originEvent.clientY : window.innerHeight * 0.4;
      confettiEngine.trigger(clickX, clickY, 100);
    }

    if (shouldScroll) {
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Load saved inputs or default autofill
  loadSavedInputs();

  // Automatically generate plan on page load
  triggerGeneration(false);

  // Autofill Button
  btnDemo.addEventListener('click', (e) => {
    document.getElementById('userAge').value = '28';
    document.getElementById('userWeight').value = '72';
    document.getElementById('userHeight').value = '168';
    
    const genderRadios = document.querySelectorAll('input[name="gender"]');
    genderRadios.forEach(r => { if (r.value === 'female') r.checked = true; });

    const actRadios = document.querySelectorAll('input[name="activity"]');
    actRadios.forEach(r => { if (r.value === 'moderate') r.checked = true; });

    const prefRadios = document.querySelectorAll('input[name="preference"]');
    prefRadios.forEach(r => { if (r.value === 'nonveg') r.checked = true; });

    const speedRadios = document.querySelectorAll('input[name="goalSpeed"]');
    speedRadios.forEach(r => { if (r.value === 'moderate') r.checked = true; });

    triggerGeneration(true, e);
    showToast("Profile autofilled and 7-day plan animated!");
  });

  // Handle Form Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    triggerGeneration(true, e);
    showToast("✨ 7-Day Kerala Fat-Loss Plan successfully animated & generated!");
  });

  // Day Tab Navigation with Sliding Glider
  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dayTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      currentActiveDayIndex = parseInt(tab.getAttribute('data-day'), 10);
      isFullWeekView = false;
      toggleViewText.textContent = "View All 7 Days";

      updateGlider(tab);

      if (currentPlanState) {
        renderMealPlan(currentPlanState.daysPlan);
      }
    });
  });

  // Initial Glider Alignment
  window.addEventListener('resize', () => {
    const activeTab = document.querySelector('.day-tab.active');
    if (activeTab) updateGlider(activeTab);
  });
  setTimeout(() => {
    const activeTab = document.querySelector('.day-tab.active');
    if (activeTab) updateGlider(activeTab);
  }, 200);

  // Toggle Full Week View
  btnToggleFullWeek.addEventListener('click', () => {
    isFullWeekView = !isFullWeekView;
    toggleViewText.textContent = isFullWeekView ? "Single Day View" : "View All 7 Days";

    if (currentPlanState) {
      renderMealPlan(currentPlanState.daysPlan);
    }
  });

  // Shuffle Plan with 3D Deal Animation
  btnShufflePlan.addEventListener('click', () => {
    if (!currentPlanState) return;
    
    // Add shuffling animation trigger
    const display = document.getElementById('mealPlanDisplay');
    if (display) {
      display.classList.remove('shuffling');
      void display.offsetWidth; // force reflow
      display.classList.add('shuffling');
    }

    currentPlanState.daysPlan = generateWeekPlan(
      currentPlanState.userInputs.preference, 
      currentPlanState.calcData
    );
    renderMealPlan(currentPlanState.daysPlan);
    showToast("🔀 Fresh Kerala dish combinations dealt!");
  });

  // Edit Details (scroll up)
  const scrollToForm = () => {
    inputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  btnEditInputs.addEventListener('click', scrollToForm);
  btnRecreate.addEventListener('click', scrollToForm);

  // Copy Plan to Clipboard
  btnCopyPlan.addEventListener('click', () => {
    if (!currentPlanState) return;

    let text = `=========================================\n`;
    text += `FAT LOSS DIET PLAN (KERALA MEALS EDITION)\n`;
    text += `Daily Target: ${currentPlanState.calcData.targetCal} kcal | Maintenance: ${currentPlanState.calcData.tdee} kcal\n`;
    text += `Water Goal: ${currentPlanState.calcData.water.litres}L (${currentPlanState.calcData.water.glasses} glasses)\n`;
    text += `Macros: Protein ${currentPlanState.calcData.macros.protein}g | Carbs ${currentPlanState.calcData.macros.carbs}g | Fat ${currentPlanState.calcData.macros.fats}g\n`;
    text += `=========================================\n\n`;

    currentPlanState.daysPlan.forEach((d) => {
      text += `📅 ${d.dayInfo.day.toUpperCase()} (${d.dayInfo.theme})\n`;
      text += `• Breakfast: ${d.breakfast.dish} (${d.breakfast.portion}) - ~${d.breakfast.cals} kcal\n`;
      text += `• Lunch: ${d.lunch.dish} (${d.lunch.portion}) - ~${d.lunch.cals} kcal\n`;
      text += `• 4 PM Snack: ${d.snack.dish} - ~${d.snack.cals} kcal\n`;
      text += `• Dinner: ${d.dinner.dish} (${d.dinner.portion}) - ~${d.dinner.cals} kcal\n`;
      text += `Total Day Calories: ~${d.totalCals} kcal | Protein: ${d.totalProtein}g\n\n`;
    });

    text += `KERALA FAT-LOSS GOLDEN RULES:\n`;
    text += `1. Limit cooked Matta rice to 1 katori (150g).\n`;
    text += `2. Use Kudampuli & roasted shallots for gravy thickness instead of heavy coconut paste.\n`;
    text += `3. Drink Sambharam (spiced buttermilk) for afternoon sweet cravings.\n`;
    text += `4. Limit cold-pressed coconut oil to strictly 1 tsp per meal.\n`;

    navigator.clipboard.writeText(text).then(() => {
      showToast("📋 Full 7-day plan copied to clipboard!");
    }).catch(() => {
      showToast("Unable to copy automatically. Please try again.");
    });
  });

  // Print Plan
  btnPrintPlan.addEventListener('click', () => {
    const wasFullWeek = isFullWeekView;
    isFullWeekView = true;
    if (currentPlanState) {
      renderMealPlan(currentPlanState.daysPlan);
    }

    window.print();

    isFullWeekView = wasFullWeek;
    if (currentPlanState) {
      renderMealPlan(currentPlanState.daysPlan);
    }
  });

  // Copy Grocery List
  btnCopyGrocery.addEventListener('click', () => {
    if (!currentPlanState) return;
    const pref = currentPlanState.userInputs.preference;

    let text = `🛒 KERALA FAT-LOSS GROCERY & PANTRY CHECKLIST\n\n`;
    text += `🌾 STAPLES:\n` + GROCERY_DATA.staples.map(i => `• ${i}`).join('\n') + `\n\n`;
    text += `🫘 PULSES & LEGUMES:\n` + GROCERY_DATA.pulses.map(i => `• ${i}`).join('\n') + `\n\n`;
    text += `🥬 VEGETABLES:\n` + GROCERY_DATA.vegetables.map(i => `• ${i}`).join('\n') + `\n\n`;
    text += `🌶️ SPICES & HEALTHY FATS:\n` + GROCERY_DATA.spices.map(i => `• ${i}`).join('\n') + `\n\n`;
    text += `🍗 PROTEINS:\n` + (GROCERY_DATA.proteins[pref] || GROCERY_DATA.proteins.nonveg).map(i => `• ${i}`).join('\n');

    navigator.clipboard.writeText(text).then(() => {
      showToast("🛒 Grocery checklist copied to clipboard!");
    }).catch(() => {
      showToast("Could not copy grocery list.");
    });
  });
});

/**
 * LocalStorage Helpers
 */
function saveInputs(inputs) {
  try {
    localStorage.setItem('kerala_diet_inputs', JSON.stringify(inputs));
  } catch (e) {
    console.warn("Could not save to localStorage", e);
  }
}

function loadSavedInputs() {
  try {
    const saved = localStorage.getItem('kerala_diet_inputs');
    if (saved) {
      const data = JSON.parse(saved);

      if (data.age) document.getElementById('userAge').value = data.age;
      if (data.weight) document.getElementById('userWeight').value = data.weight;
      if (data.height) document.getElementById('userHeight').value = data.height;

      if (data.gender) {
        const el = document.querySelector(`input[name="gender"][value="${data.gender}"]`);
        if (el) el.checked = true;
      }
      if (data.activity) {
        const el = document.querySelector(`input[name="activity"][value="${data.activity}"]`);
        if (el) el.checked = true;
      }
      if (data.preference) {
        const el = document.querySelector(`input[name="preference"][value="${data.preference}"]`);
        if (el) el.checked = true;
      }
      if (data.goalSpeed) {
        const el = document.querySelector(`input[name="goalSpeed"][value="${data.goalSpeed}"]`);
        if (el) el.checked = true;
      }
      return;
    }
  } catch (e) {
    console.warn("Could not load from localStorage", e);
  }

  // Default autofill fallback
  if (!document.getElementById('userAge').value) document.getElementById('userAge').value = '28';
  if (!document.getElementById('userWeight').value) document.getElementById('userWeight').value = '72';
  if (!document.getElementById('userHeight').value) document.getElementById('userHeight').value = '168';
}
