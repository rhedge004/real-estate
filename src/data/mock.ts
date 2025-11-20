import { Listing, ShowcaseItem } from "@/types/types";

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 1,
    agent: {
      name: "Anthony Coale",
      avatar: "/avatar1.png",
      agency: "RayWhite",
    },
    address: "20 Tilley Street",
    suburb: "Cameray",
    postcode: "2062",
    price: "Auction Guide $3,500,000",
    type: "House",
    bedrooms: 6,
    bathrooms: 2,
    carSpaces: 2,
    inspection: "Sat 22 Nov 10:00 am",
    auction: "Thu 4 Dec 5:00 pm",
    images: ["/house1.jpg", "/house2.jpg", "/house3.jpg"],
  },
  {
    id: 2,
    agent: {
      name: "Jane Doe",
      avatar: "/avatar2.png",
      agency: "RayWhite",
    },
    address: "16 Nangar Crescent",
    suburb: "North Kellyville",
    postcode: "2062",
    price: "Auction Guide $1,500,000",
    type: "House",
    bedrooms: 6,
    bathrooms: 2,
    carSpaces: 2,
    inspection: "Sat 22 Nov 10:00 am",
    auction: "Thu 4 Dec 5:00 pm",
    images: ["/house3.jpg", "/house1.jpg", "/house2.jpg"],
  },
];

export const MOCK_SHOWCASE: ShowcaseItem = {
  agent: {
    name: "Rowland Baxter",
    avatar: "/avatar2.png",
    agency: "McGrath",
  },
  address: "78 Albany Street",
  suburb: "Crows Nest",
  bedrooms: 3,
  bathrooms: 2,
  carSpaces: 2,
  landSize: "266m²",
  description: "Charming sunlit haven in the heart of Crows Nest",
  inspection: "Sat 22 Nov",
  image: "/house3.jpg",
};
