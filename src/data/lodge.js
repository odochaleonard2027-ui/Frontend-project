
export const lodges = [
  {
    id: "1",
    name: "Royal Students Lodge",
    location: "Ihiagwa",
    type: "Self-contained",
    price: 350000,
    rooms: "One bedroom",
    amenities: ["Water", "Security", "Electricity"],
    description:
      "A demonstration student accommodation listing with basic facilities."
  },
  {
    id: "2",
    name: "Green Valley Hostel",
    location: "Eziobodo",
    type: "Shared Apartment",
    price: 180000,
    rooms: "Shared room",
    amenities: ["Water", "Electricity", "Kitchen"],
    description:
      "A demonstration shared accommodation listing for students."
  },
  {
    id: "3",
    name: "Campus View Apartments",
    location: "Umuchima",
    type: "Self-contained",
    price: 420000,
    rooms: "One bedroom",
    amenities: ["Water", "Security", "Parking"],
    description:
      "A demonstration self-contained accommodation listing."
  },
  {
    id: "4",
    name: "Peace Court Hostel",
    location: "Obinze",
    type: "Shared Apartment",
    price: 220000,
    rooms: "Shared room",
    amenities: ["Electricity", "Water", "Kitchen"],
    description:
      "A demonstration shared hostel listing."
  },
  {
    id: "5",
    name: "FUTO Gate Residence",
    location: "Mgbirichi",
    type: "Self-contained",
    price: 380000,
    rooms: "One bedroom",
    amenities: ["Security", "Water", "Parking"],
    description:
      "A demonstration accommodation listing near the surrounding student area."
  },
  {
     id: "6",
     name: "Little African",
     location: "Umuchima",
     type: "Self-contained",
     price: 170000,
     rooms: "One bedroom",
     amenities: ["Security", "Water","Kicthen", "Toilet"],
     description:
      "A demonstration accommodation listing near the surrounding studesnt area."
 },
  
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);