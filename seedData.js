import { db } from './firebase';

import {
  collection,
  addDoc,
  getDocs
} from 'firebase/firestore';

export async function seedTools() {

  const existing = await getDocs(
    collection(db, 'tools')
  );

  if (!existing.empty) return;

  const tools = [

    {
      name: "Hammer Drill",
      emoji: "🔧",
      price: 18,
      rating: 4.9,
      category: "Power Tools",
      description: "Heavy duty drill"
    },

    {
      name: "Pressure Washer",
      emoji: "💧",
      price: 25,
      rating: 4.7,
      category: "Garden",
      description: "Pressure cleaner"
    },

    {
      name: "Concrete Mixer",
      emoji: "🏗️",
      price: 35,
      rating: 4.8,
      category: "Construction",
      description: "Electric mixer"
    },

    {
      name: "Lawn Mower",
      emoji: "🌿",
      price: 20,
      rating: 4.5,
      category: "Garden",
      description: "Electric mower"
    },

    {
      name: "Angle Grinder",
      emoji: "⚙️",
      price: 12,
      rating: 4.6,
      category: "Power Tools",
      description: "Versatile grinder"
    },

  ];

  for (const tool of tools) {

    await addDoc(
      collection(db, 'tools'),
      tool
    );

  }

}