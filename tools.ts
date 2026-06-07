import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
export const properties = [
  {
    id: "PROP001",
    title: "Residential Plot",
    size_sqft: 1200,
    price_inr: 2800000,
    location: "Govardhan Road, Mathura",
    property_type: "Plot",
  },
  {
    id: "PROP002",
    title: "2 BHK Apartment",
    size_sqft: 950,
    price_inr: 4200000,
    location: "Chhatikara, Vrindavan",
    property_type: "Apartment",
  },
  {
    id: "PROP003",
    title: "Independent House",
    size_sqft: 1800,
    price_inr: 7500000,
    location: "Rukmani Vihar, Vrindavan",
    property_type: "House",
  },
  {
    id: "PROP004",
    title: "Commercial Shop",
    size_sqft: 450,
    price_inr: 3500000,
    location: "Holi Gate, Mathura",
    property_type: "Commercial",
  },
  {
    id: "PROP005",
    title: "3 BHK Villa",
    size_sqft: 2400,
    price_inr: 12500000,
    location: "Sunrakh Road, Vrindavan",
    property_type: "Villa",
  },
  {
    id: "PROP006",
    title: "Residential Plot",
    size_sqft: 1500,
    price_inr: 3900000,
    location: "Jaisinghpura, Mathura",
    property_type: "Plot",
  },
  {
    id: "PROP007",
    title: "1 BHK Apartment",
    size_sqft: 650,
    price_inr: 2900000,
    location: "Raman Reti, Vrindavan",
    property_type: "Apartment",
  },
  {
    id: "PROP008",
    title: "Farmhouse Land",
    size_sqft: 5000,
    price_inr: 8500000,
    location: "Barsana Road, Mathura",
    property_type: "Agricultural",
  },
  {
    id: "PROP009",
    title: "2 BHK Builder Floor",
    size_sqft: 1100,
    price_inr: 4800000,
    location: "Dampier Nagar, Mathura",
    property_type: "Builder Floor",
  },
  {
    id: "PROP010",
    title: "Luxury Villa",
    size_sqft: 3200,
    price_inr: 18500000,
    location: "Parikrama Marg, Vrindavan",
    property_type: "Villa",
  },
];
export const tools = [
  {
    name: "getAllProperties",
    description:
      "Search for properties matching the user's requirements. All filters are optional.",
    parameters: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "City, locality, or area to search in.",
        },
        min_price: {
          type: "number",
          description: "Minimum property price.",
        },
        max_price: {
          type: "number",
          description: "Maximum property price.",
        },
      },
      additionalProperties: false,
    },
 
  },
  {
    name: "askTheUser",
    description: "Ask the user for missing information needed to continue.",
    parameters: {
      type: "object",
      properties: {
        prompt: {
          type: "string",
          description: "Question to ask the user.",
        },
      },
      required: ["prompt"],
      additionalProperties: false,
    },
    
  },
];

export const toolRegistry = {
  getAllProperties,
  askTheUser,
};

export async function getAllProperties(args: {
  location?: string;
  min_price?: number;
  max_price?: number;
}) {
  const { location, min_price, max_price } = args;
  return properties.filter((property) => {
    if (
      location &&
      !property.location.toLowerCase().includes(location.toLowerCase())
    ) {
      return false;
    }

    if (min_price !== undefined && property.price_inr < min_price) {
      return false;
    }

    if (max_price !== undefined && property.price_inr > max_price) {
      return false;
    }

    return true;
  });
}

export async function askTheUser(args: { prompt: string }): Promise<string> {
  const { prompt } = args;
  const rl = readline.createInterface({
    input,
    output,
  });

  try {
    return await rl.question(prompt + "\n");
  } finally {
    rl.close();
  }
}