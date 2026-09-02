export interface LocationState {
  name: string;
  type: "STATE" | "UT";
  cities: string[];
}

export const INDIA_LOCATIONS: LocationState[] = [
  // STATES (28)
  {
    name: "Andhra Pradesh",
    type: "STATE",
    cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Rajahmundry", "Tirupati", "Kakinada", "Anantapur", "Eluru"],
  },
  {
    name: "Arunachal Pradesh",
    type: "STATE",
    cities: ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro", "Tezu", "Bomdila", "Aalo"],
  },
  {
    name: "Assam",
    type: "STATE",
    cities: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur", "Bongaigaon", "Karimganj"],
  },
  {
    name: "Bihar",
    type: "STATE",
    cities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Bihar Sharif", "Arrah", "Begusarai", "Katihar"],
  },
  {
    name: "Chhattisgarh",
    type: "STATE",
    cities: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Rajnandgaon", "Jagdalpur", "Ambikapur", "Durg"],
  },
  {
    name: "Goa",
    type: "STATE",
    cities: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Bicholim", "Curchorem"],
  },
  {
    name: "Gujarat",
    type: "STATE",
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar", "Anand", "Navsari", "Morbi"],
  },
  {
    name: "Haryana",
    type: "STATE",
    cities: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal", "Sonipat", "Panchkula"],
  },
  {
    name: "Himachal Pradesh",
    type: "STATE",
    cities: ["Shimla", "Dharamshala", "Mandi", "Solan", "Kullu", "Manali", "Hamirpur", "Bilaspur", "Chamba"],
  },
  {
    name: "Jharkhand",
    type: "STATE",
    cities: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro Steel City", "Hazaribagh", "Deoghar", "Giridih", "Ramgarh"],
  },
  {
    name: "Karnataka",
    type: "STATE",
    cities: ["Bengaluru", "Mysuru", "Hubballi-Dharwad", "Mangaluru", "Belagavi", "Kalaburagi", "Davanagere", "Ballari", "Shivamogga", "Tumakuru"],
  },
  {
    name: "Kerala",
    type: "STATE",
    cities: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Kannur", "Alappuzha", "Kottayam", "Palakkad"],
  },
  {
    name: "Madhya Pradesh",
    type: "STATE",
    cities: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam", "Rewa"],
  },
  {
    name: "Maharashtra",
    type: "STATE",
    cities: ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Chhatrapati Sambhajinagar", "Solapur", "Kalyan-Dombivli", "Vasai-Virar", "Navi Mumbai", "Amravati", "Kolhapur", "Nanded"],
  },
  {
    name: "Manipur",
    type: "STATE",
    cities: ["Imphal", "Churachandpur", "Thoubal", "Bishnupur", "Ukhrul", "Senapati"],
  },
  {
    name: "Meghalaya",
    type: "STATE",
    cities: ["Shillong", "Tura", "Jowai", "Nongpoh", "Williamnagar", "Baghmara"],
  },
  {
    name: "Mizoram",
    type: "STATE",
    cities: ["Aizawl", "Lunglei", "Saiha", "Champhai", "Kolasib", "Serchhip"],
  },
  {
    name: "Nagaland",
    type: "STATE",
    cities: ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha", "Zunheboto"],
  },
  {
    name: "Odisha",
    type: "STATE",
    cities: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore", "Bhadrak", "Baripada"],
  },
  {
    name: "Punjab",
    type: "STATE",
    cities: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali (SAS Nagar)", "Hoshiarpur", "Pathankot", "Moga"],
  },
  {
    name: "Rajasthan",
    type: "STATE",
    cities: ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar", "Sikar", "Sri Ganganagar"],
  },
  {
    name: "Sikkim",
    type: "STATE",
    cities: ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Singtam", "Jorethang"],
  },
  {
    name: "Tamil Nadu",
    type: "STATE",
    cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Tiruppur", "Vellore", "Erode", "Thanjavur", "Nagercoil"],
  },
  {
    name: "Telangana",
    type: "STATE",
    cities: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Ramagundam", "Khammam", "Mahbubnagar", "Nalgonda"],
  },
  {
    name: "Tripura",
    type: "STATE",
    cities: ["Agartala", "Udaipur", "Dharmanagar", "Kailashahar", "Belonia", "Ambassa"],
  },
  {
    name: "Uttar Pradesh",
    type: "STATE",
    cities: ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Meerut", "Prayagraj", "Bareilly", "Aligarh", "Moradabad", "Noida", "Gorakhpur", "Mathura"],
  },
  {
    name: "Uttarakhand",
    type: "STATE",
    cities: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudraprayag", "Kashipur", "Rishikesh", "Nainital", "Almora"],
  },
  {
    name: "West Bengal",
    type: "STATE",
    cities: ["Kolkata", "Howrah", "Asansol", "Siliguri", "Durgapur", "Bardhaman", "Malda", "Baharampur", "Habra", "Kharagpur"],
  },

  // UNION TERRITORIES (8)
  {
    name: "Andaman and Nicobar Islands",
    type: "UT",
    cities: ["Port Blair", "Garacharma", "Bamboo Flat", "Diglipur", "Mayabunder"],
  },
  {
    name: "Chandigarh",
    type: "UT",
    cities: ["Chandigarh", "Manimajra"],
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    type: "UT",
    cities: ["Daman", "Diu", "Silvassa", "Naroli"],
  },
  {
    name: "Delhi",
    type: "UT",
    cities: ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi", "Dwarka", "Rohini", "Shahdara"],
  },
  {
    name: "Jammu and Kashmir",
    type: "UT",
    cities: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur", "Kathua", "Sopore"],
  },
  {
    name: "Ladakh",
    type: "UT",
    cities: ["Leh", "Kargil", "Diskit", "Padum"],
  },
  {
    name: "Lakshadweep",
    type: "UT",
    cities: ["Kavaratti", "Agatti", "Amini", "Andrott", "Minicoy"],
  },
  {
    name: "Puducherry",
    type: "UT",
    cities: ["Puducherry", "Karaikal", "Mahe", "Yanam"],
  },
];

export function getCitiesForState(stateName: string): string[] {
  const found = INDIA_LOCATIONS.find(
    (loc) => loc.name.toLowerCase() === stateName.trim().toLowerCase()
  );
  return found ? found.cities : [];
}

export function isValidStateAndCity(stateName: string, cityName: string): boolean {
  const cities = getCitiesForState(stateName);
  if (cities.length === 0) return false;
  return cities.some((c) => c.toLowerCase() === cityName.trim().toLowerCase());
}
