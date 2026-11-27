
import "dotenv/config";
import { getDb } from "./index";
import { properties } from "./schema";

const db = await getDb();

const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

const seedProperties = [
  {
    title: "Modern Villa, East Legon",
    location: "East Legon, Accra",
    region: "Greater Accra",
    type: "House" as const,
    listing: "Sale" as const,
    price: 4850000,
    beds: 5,
    baths: 6,
    area: 420,
    gps: "GA-543-2217",
    verified: true,
    featured: true,
    images: [
      U("photo-1600585154340-be6161a56a0c"),
      U("photo-1600607687939-ce8a6c25118c"),
    ],
    description:
      "Gated 5-bedroom villa with a boys' quarters, water storage, solar backup and a rooftop terrace.",
    features: [
      "Gated community",
      "Solar backup",
      "Boys' quarters",
      "Borehole",
    ],
    status: "Published" as const,
  },
  {
    title: "Cantonments Apartment",
    location: "Cantonments, Accra",
    region: "Greater Accra",
    type: "Apartment" as const,
    listing: "Rent" as const,
    price: 96000,
    beds: 3,
    baths: 3,
    area: 165,
    gps: "GL-050-8841",
    verified: true,
    featured: true,
    images: [
      U("photo-1512917774080-9991f1c4c750"),
    ],
    description:
      "Furnished 3-bedroom apartment near the embassies. Rent is quoted per year.",
    features: ["Furnished", "Generator", "Gym", "CCTV"],
    status: "Published" as const,
  },
  {
    title: "Airport Hills Townhouse",
    location: "Airport Residential, Accra",
    region: "Greater Accra",
    type: "Townhouse" as const,
    listing: "Sale" as const,
    price: 2400000,
    beds: 4,
    baths: 4,
    area: 260,
    gps: "GA-032-1190",
    verified: true,
    featured: true,
    images: [
      U("photo-1564013799919-ab600027ffc6"),
    ],
    description:
      "Four-bedroom townhouse in a quiet cul-de-sac, five minutes from Kotoka airport.",
    features: ["Garage", "Garden", "Fibre internet"],
    status: "Published" as const,
  },
  {
    title: "Ahodwo Family Home",
    location: "Ahodwo, Kumasi",
    region: "Ashanti",
    type: "House" as const,
    listing: "Sale" as const,
    price: 1650000,
    beds: 4,
    baths: 3,
    area: 310,
    gps: "AK-039-6120",
    verified: true,
    featured: false,
    images: [
      U("photo-1600607687939-ce8a6c25118c"),
    ],
    description:
      "Spacious home on a corner plot with mature trees and ample parking.",
    features: ["Corner plot", "Parking", "Fenced"],
    status: "Published" as const,
  },
  {
    title: "Prampram Beachfront Land",
    location: "Prampram, Greater Accra",
    region: "Greater Accra",
    type: "Land" as const,
    listing: "Sale" as const,
    price: 780000,
    beds: 0,
    baths: 0,
    area: 1600,
    gps: "GT-215-0452",
    verified: false,
    featured: false,
    images: [
      U("photo-1500382017468-9049fed747ef"),
    ],
    description:
      "Two plots by the sea with a registered indenture. Title search in progress.",
    features: ["Indenture", "Sea view", "Road access"],
    status: "Published" as const,
  },
  {
    title: "Takoradi Harbour Office",
    location: "Market Circle, Takoradi",
    region: "Western",
    type: "Commercial" as const,
    listing: "Rent" as const,
    price: 180000,
    beds: 0,
    baths: 4,
    area: 350,
    gps: "WS-018-3377",
    verified: true,
    featured: false,
    images: [
      U("photo-1600596542815-ffad4c1539a9"),
    ],
    description:
      "Open-plan office floor in a central business address with lift and backup power.",
    features: ["Lift", "Generator", "Parking"],
    status: "Published" as const,
  },
];

async function seed() {
  try {
    await db.insert(properties).values(seedProperties);

    console.log("Properties seeded successfully");
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seed();
