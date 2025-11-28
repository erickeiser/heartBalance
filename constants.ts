import { BPJuiceItem, BSRoutineItem } from './types';

export const BP_DAILY_PROTOCOL: BPJuiceItem[] = [
  {
    id: "bp-1",
    time: "7:00 AM",
    name: "Beet–Celery BP Dropper",
    ingredients: [
      "1 medium beet",
      "3 ribs celery",
      "1 small apple",
      "½ lemon (peeled)",
      "½\" ginger"
    ],
    purpose: "Opens blood vessels (nitrates), supports lower blood pressure, boosts morning energy."
  },
  {
    id: "bp-2",
    time: "11:00 AM",
    name: "Heart Cleansing Green Flush",
    ingredients: [
      "2 cups spinach or kale",
      "1 cucumber",
      "2 ribs celery",
      "1 green apple",
      "½ lime"
    ],
    purpose: "Helps clear LDL cholesterol, boosts nitric oxide, improves hydration."
  },
  {
    id: "bp-3",
    time: "2:30 PM",
    name: "Cholesterol Crusher Citrus Blend",
    ingredients: [
      "1 grapefruit (peeled)",
      "1 orange (peeled)",
      "½ carrot",
      "1 tsp fresh turmeric or ½ tsp powder",
      "Pinch of black pepper"
    ],
    purpose: "Citrus pectin supports lower LDL; turmeric + black pepper support inflammation control."
  },
  {
    id: "bp-4",
    time: "5:00 PM",
    name: "Ginger–Garlic Heart Tonic Shot",
    ingredients: [
      "½\" ginger",
      "½ clove garlic",
      "½ lemon",
      "Splash of water"
    ],
    purpose: "Garlic supports blood pressure and cholesterol; quick concentrated heart tonic."
  },
  {
    id: "bp-5",
    time: "8:00 PM",
    name: "Nighttime Magnesium Cooler",
    ingredients: [
      "1 cucumber",
      "1 cup romaine lettuce",
      "1 kiwi"
    ],
    purpose: "Relaxation support, gentle magnesium and potassium, helps stabilize BP overnight."
  }
];

export const BS_DAILY_PROTOCOL: BSRoutineItem[] = [
  {
    id: "bs-1",
    time: "7:30 AM",
    name: "Metabolic Wake-Up",
    details: "1 tbsp Apple Cider Vinegar in large glass of water. Sensitizes insulin receptors before eating.",
    iconType: 'drink'
  },
  {
    id: "bs-2",
    time: "8:00 AM",
    name: "Savory Breakfast",
    details: "Focus on eggs, avocado, or Greek yogurt. Avoid sweet fruits or cereals to prevent morning spikes.",
    iconType: 'food'
  },
  {
    id: "bs-3",
    time: "12:30 PM",
    name: "Fiber-First Lunch",
    details: "Eat veggies first, then protein, then carbs. This ordering significantly reduces glucose absorption.",
    iconType: 'food'
  },
  {
    id: "bs-4",
    time: "3:00 PM",
    name: "Post-Meal Movement",
    details: "10-15 minute brisk walk. Muscles use up glucose immediately without needing high insulin.",
    iconType: 'activity'
  },
  {
    id: "bs-5",
    time: "6:30 PM",
    name: "Early Sunset Dinner",
    details: "Finish eating 3-4 hours before bed. Focus on lean protein and cooked vegetables.",
    iconType: 'food'
  }
];

export const STORAGE_KEYS = {
  BP_LOG: 'heartbalance_bp_log',
  BS_LOG: 'heartbalance_bs_log',
  PROFILE: 'heartbalance_profile'
};