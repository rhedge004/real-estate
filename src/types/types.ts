export interface Agent {
  name: string;
  avatar: string;
  agency: "RayWhite" | "McGrath" | "Other";
}

export interface Listing {
  id: number;
  agent: Agent;
  address: string;
  suburb: string;
  postcode: string;
  price: string;
  type: "House";
  bedrooms: number;
  bathrooms: number;
  carSpaces: number;
  landSize?: string;
  inspection: string;
  auction: string;
  images: string[];
}

export interface ShowcaseItem {
  agent: Agent;
  address: string;
  suburb: string;
  bedrooms: number;
  bathrooms: number;
  carSpaces: number;
  landSize: string;
  description: string;
  inspection: string;
  image: string;
}