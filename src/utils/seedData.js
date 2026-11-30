import { computeBlockHash } from './crypto';

export const INITIAL_CONSUMERS = [
  { id: "usr-01", name: "Aditi Sharma", email: "aditi.sharma@example.com", phone: "+91 98450 11201", area: "Indiranagar, Bengaluru", tokens: 420, streak: 4 },
  { id: "usr-02", name: "Rahul Verma", email: "rahul.v@example.com", phone: "+91 98200 44321", area: "Koramangala, Bengaluru", tokens: 280, streak: 2 },
  { id: "usr-03", name: "Priya Nair", email: "priya.nair@example.com", phone: "+91 99011 88765", area: "Whitefield, Bengaluru", tokens: 610, streak: 6 },
  { id: "usr-04", name: "Vikram Patel", email: "vikram.p@example.com", phone: "+91 97400 33219", area: "Electronic City, Bengaluru", tokens: 190, streak: 1 },
  { id: "usr-05", name: "Sneha Rao", email: "sneha.rao@example.com", phone: "+91 96112 55432", area: "HSR Layout, Bengaluru", tokens: 510, streak: 5 },
  { id: "usr-06", name: "Rohan Gupta", email: "rohan.g@example.com", phone: "+91 98860 99881", area: "Malleshwaram, Bengaluru", tokens: 340, streak: 3 },
  { id: "usr-07", name: "Ananya Iyer", email: "ananya.iyer@example.com", phone: "+91 94480 66554", area: "Jayanagar, Bengaluru", tokens: 730, streak: 7 },
  { id: "usr-08", name: "Karthik Hegde", email: "karthik.h@example.com", phone: "+91 99720 11990", area: "Yelahanka, Bengaluru", tokens: 150, streak: 1 },
  { id: "usr-09", name: "Meera Krishnan", email: "meera.k@example.com", phone: "+91 98440 22334", area: "Bellandur, Bengaluru", tokens: 390, streak: 3 },
  { id: "usr-10", name: "Devendra Joshi", email: "dev.joshi@example.com", phone: "+91 97310 77889", area: "BTM Layout, Bengaluru", tokens: 460, streak: 4 }
];

export const INITIAL_PRODUCERS = [
  {
    id: "prod-01",
    brand: "Volterra Electronics",
    category: "Laptops & Compute",
    targetKg: 12500,
    recycledKg: 11140,
    contact: "epr-compliance@volterra.tech",
    complianceDeadline: "2026-12-31",
    status: "Compliant" // ~89.1%
  },
  {
    id: "prod-02",
    brand: "Apex Dynamics",
    category: "Smartphones & Wearables",
    targetKg: 8200,
    recycledKg: 8450,
    contact: "sustainability@apexdynamics.io",
    complianceDeadline: "2026-12-31",
    status: "Compliant" // 103%
  },
  {
    id: "prod-03",
    brand: "NexaTech Displays",
    category: "Smart TVs & Monitored Screens",
    targetKg: 19000,
    recycledKg: 9800,
    contact: "epr@nexatech.global",
    complianceDeadline: "2026-12-31",
    status: "Non-Compliant" // 51.5% - flagged!
  },
  {
    id: "prod-04",
    brand: "Aura Energy Devices",
    category: "Li-ion Battery Systems & Inverters",
    targetKg: 14000,
    recycledKg: 12200,
    contact: "reverse-logistics@auraenergy.com",
    complianceDeadline: "2026-12-31",
    status: "Compliant" // 87.1%
  }
];

export const INITIAL_RECYCLERS = [
  {
    id: "rec-01",
    name: "GreenLoop Recyclers",
    regNumber: "KSPCB/EW-REG/BLR-041",
    address: "Plot 42, Peenya Industrial Area 2nd Stage, Bengaluru 560058",
    lat: 13.0285,
    lng: 77.5197,
    capacityTonnesPerMonth: 85,
    currentLoadTonnes: 54.2,
    authorizedHazards: ["Li-ion Cells", "Lead Acid", "CRT Funnel Glass", "PCB Smelting"],
    pilotData: {
      devicesProcessed: 1840,
      avgTraceabilityHours: 18.4,
      recoveryRatePct: 91.8,
      incentivePaidTokens: 48900
    }
  },
  {
    id: "rec-02",
    name: "EcoReborn Systems",
    regNumber: "KSPCB/EW-REG/BLR-079",
    address: "Survey 118, Bommasandra Industrial Area, Hosur Road, Bengaluru 560099",
    lat: 12.8184,
    lng: 77.6833,
    capacityTonnesPerMonth: 120,
    currentLoadTonnes: 92.4,
    authorizedHazards: ["Precious Metals Refining", "Rare Earth Elements", "Printed Circuit Boards"],
    pilotData: {
      devicesProcessed: 2120,
      avgTraceabilityHours: 14.2,
      recoveryRatePct: 94.6,
      incentivePaidTokens: 62400
    }
  },
  {
    id: "rec-03",
    name: "MetalCycle Precious Extractions",
    regNumber: "KSPCB/EW-REG/BLR-102",
    address: "EPIP Zone Phase 2, Near Export Promotion Park, Whitefield, Bengaluru 560066",
    lat: 12.9842,
    lng: 77.7314,
    capacityTonnesPerMonth: 60,
    currentLoadTonnes: 41.0,
    authorizedHazards: ["Gold/Palladium Leaching", "Lithium Hydroxide Processing"],
    pilotData: {
      devicesProcessed: 860,
      avgTraceabilityHours: 21.0,
      recoveryRatePct: 89.2,
      incentivePaidTokens: 29800
    }
  }
];

export const INITIAL_COLLECTION_POINTS = [
  {
    id: "col-hub-1",
    name: "Indiranagar Circular Green Hub",
    address: "100 Feet Rd, Near CMH Junction, Indiranagar, Bengaluru",
    lat: 12.9784,
    lng: 77.6408,
    operatingHours: "08:00 AM - 08:00 PM",
    capacityKg: 1500,
    currentLoadKg: 840,
    collectorInCharge: "Suresh Gowda (Collector #401)",
    phone: "+91 98450 77112",
    acceptedTypes: ["Smartphones", "Laptops", "Batteries", "Small Appliances"]
  },
  {
    id: "col-hub-2",
    name: "Koramangala Smart E-Kiosk",
    address: "80 Feet Rd, 4th Block, Koramangala, Bengaluru",
    lat: 12.9352,
    lng: 77.6245,
    operatingHours: "09:00 AM - 09:00 PM",
    capacityKg: 1000,
    currentLoadKg: 620,
    collectorInCharge: "Manjunath K. (Collector #402)",
    phone: "+91 98450 77113",
    acceptedTypes: ["Smartphones", "Tablets", "Accessories", "Batteries"]
  },
  {
    id: "col-hub-3",
    name: "Whitefield Tech E-Waste Centre",
    address: "ITPL Main Road, Prestige Shantiniketan Gate, Whitefield, Bengaluru",
    lat: 12.9698,
    lng: 77.7499,
    operatingHours: "07:30 AM - 08:30 PM",
    capacityKg: 2500,
    currentLoadKg: 1890,
    collectorInCharge: "Basavaraj N. (Collector #403)",
    phone: "+91 98450 77114",
    acceptedTypes: ["Laptops", "Desktops", "Monitors", "Batteries", "Servers"]
  },
  {
    id: "col-hub-4",
    name: "Electronic City Reverse Logistics Hub",
    address: "Phase 1 Gate 3, Near Infosys Campus, Hosur Rd, Bengaluru",
    lat: 12.8399,
    lng: 77.6770,
    operatingHours: "08:00 AM - 07:00 PM",
    capacityKg: 3000,
    currentLoadKg: 2100,
    collectorInCharge: "Ravi Teja (Collector #404)",
    phone: "+91 98450 77115",
    acceptedTypes: ["All Electronic Devices & Industrial Battery Packs"]
  },
  {
    id: "col-hub-5",
    name: "HSR Layout Sector 2 Citizen Drop-off",
    address: "19th Main, Sector 2, HSR Layout, Bengaluru",
    lat: 12.9121,
    lng: 77.6446,
    operatingHours: "09:00 AM - 06:30 PM",
    capacityKg: 800,
    currentLoadKg: 430,
    collectorInCharge: "Kavitha M. (Collector #405)",
    phone: "+91 98450 77116",
    acceptedTypes: ["Consumer Electronics", "Chargers", "Small Appliances"]
  },
  {
    id: "col-hub-6",
    name: "Malleshwaram Metro Green Station",
    address: "Sampige Road, Near 8th Cross Metro Station, Malleshwaram, Bengaluru",
    lat: 13.0031,
    lng: 77.5643,
    operatingHours: "07:00 AM - 10:00 PM",
    capacityKg: 1200,
    currentLoadKg: 910,
    collectorInCharge: "Venkatesh R. (Collector #406)",
    phone: "+91 98450 77117",
    acceptedTypes: ["Smartphones", "Tablets", "Batteries", "Display Units"]
  },
  {
    id: "col-hub-7",
    name: "Jayanagar 4th Block Community Bin",
    address: "BDA Complex Lane, 4th Block, Jayanagar, Bengaluru",
    lat: 12.9299,
    lng: 77.5824,
    operatingHours: "08:30 AM - 07:30 PM",
    capacityKg: 1100,
    currentLoadKg: 520,
    collectorInCharge: "Dhanush K. (Collector #407)",
    phone: "+91 98450 77118",
    acceptedTypes: ["CRT TVs", "Home Appliances", "Smartphones", "Cables"]
  },
  {
    id: "col-hub-8",
    name: "Yelahanka New Town Eco-Hub",
    address: "16th B Cross, Near Rail Wheel Factory Colony, Yelahanka, Bengaluru",
    lat: 13.1007,
    lng: 77.5963,
    operatingHours: "09:00 AM - 06:00 PM",
    capacityKg: 1400,
    currentLoadKg: 680,
    collectorInCharge: "Lokesh Gowda (Collector #408)",
    phone: "+91 98450 77119",
    acceptedTypes: ["Laptops", "CRT Monitors", "Li-ion Packs", "Household E-waste"]
  }
];

export const REWARD_STORE_ITEMS = [
  {
    id: "rew-01",
    title: "Namma Metro 30-Day Transit Pass",
    category: "Public Transport",
    costTokens: 350,
    provider: "Bangalore Metro Rail Corp (BMRCL)",
    discountVal: "₹800 Value",
    icon: "TrainFront",
    desc: "Unlimited monthly travel voucher redeemable across Purple and Green lines."
  },
  {
    id: "rew-02",
    title: "₹500 Croma Electronics Refurb Voucher",
    category: "Green Retail",
    costTokens: 250,
    provider: "Croma Green Exchange",
    discountVal: "₹500 OFF",
    icon: "ShoppingBag",
    desc: "Valid on energy-star certified appliances and certified refurbished tech."
  },
  {
    id: "rew-03",
    title: "Plant 2 Mangrove Trees in Sundarbans",
    category: "Eco Impact",
    costTokens: 180,
    provider: "Grow-Trees Foundation (Govt. Partner)",
    discountVal: "CO2 Offset Certificate",
    icon: "Trees",
    desc: "Geo-tagged mangrove sapling with verified satellite coordinates and certificate."
  },
  {
    id: "rew-04",
    title: "₹1,000 Amazon Refurb Store Coupon",
    category: "Refurbished Tech",
    costTokens: 500,
    provider: "Amazon Renewed",
    discountVal: "₹1,000 OFF",
    icon: "Tag",
    desc: "Applicable on laptops, smartphones, and tested tablets."
  },
  {
    id: "rew-05",
    title: "Bengaluru Solar Rooftop Audit Voucher",
    category: "Renewable Energy",
    costTokens: 300,
    provider: "BESCOM Green Clean Initiative",
    discountVal: "Free Technical Assessment",
    icon: "Sun",
    desc: "Certified engineer assessment for residential rooftop solar installation."
  }
];

// Pre-defined 25 seed devices across all lifecycle states
export const INITIAL_DEVICES = [
  // 1-5: HazardousCertified (Completed full loop)
  {
    id: "DEV-8801-XQ",
    type: "Smartphone",
    brand: "Apex Dynamics",
    model: "Apex Nova 12 Pro",
    serialNumber: "SN-APX-880192",
    weightKg: 0.19,
    condition: "working",
    hazardRating: 1.25,
    state: "HazardousCertified",
    owner: "Aditi Sharma",
    ownerId: "usr-01",
    collector: "Suresh Gowda (Collector #401)",
    collectorHub: "Indiranagar Circular Green Hub",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-08-10T09:30:00Z",
    pickupDate: "2026-08-12T11:15:00Z",
    recycleDate: "2026-08-18T16:45:00Z",
    recoveredMaterials: { goldGrams: 0.035, copperGrams: 16.2, aluminiumGrams: 28.5, plasticGrams: 62.0, lithiumGrams: 4.8 },
    disposedHazards: { batteryNeutralized: true, heavyMetalsPass: true },
    certificateId: "CERT-GL-2026-0881",
    tokensRewarded: 41.2
  },
  {
    id: "DEV-8802-LQ",
    type: "Laptop",
    brand: "Volterra Electronics",
    model: "Volterra UltraBook X15",
    serialNumber: "SN-VOL-993812",
    weightKg: 1.85,
    condition: "repairable",
    hazardRating: 1.35,
    state: "HazardousCertified",
    owner: "Rahul Verma",
    ownerId: "usr-02",
    collector: "Manjunath K. (Collector #402)",
    collectorHub: "Koramangala Smart E-Kiosk",
    recycler: "EcoReborn Systems",
    regDate: "2026-08-15T14:20:00Z",
    pickupDate: "2026-08-16T10:00:00Z",
    recycleDate: "2026-08-22T15:30:00Z",
    recoveredMaterials: { goldGrams: 0.22, copperGrams: 310.0, aluminiumGrams: 820.0, plasticGrams: 410.0, lithiumGrams: 18.0 },
    disposedHazards: { batteryNeutralized: true, heavyMetalsPass: true },
    certificateId: "CERT-ER-2026-1402",
    tokensRewarded: 423.8
  },
  {
    id: "DEV-8803-CT",
    type: "CRT Monitor / TV",
    brand: "NexaTech Displays",
    model: "NexaVision Trinitron 21",
    serialNumber: "SN-NEX-019284",
    weightKg: 15.2,
    condition: "scrap",
    hazardRating: 1.50,
    state: "HazardousCertified",
    owner: "Ananya Iyer",
    ownerId: "usr-07",
    collector: "Dhanush K. (Collector #407)",
    collectorHub: "Jayanagar 4th Block Community Bin",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-08-18T11:00:00Z",
    pickupDate: "2026-08-20T14:40:00Z",
    recycleDate: "2026-08-28T17:10:00Z",
    recoveredMaterials: { copperGrams: 890.0, ironSteelGrams: 4200.0, leadExtractedGrams: 1850.0, plasticGrams: 3100.0 },
    disposedHazards: { crtGlassVitrified: true, leadIsolatedSafely: true },
    certificateId: "CERT-GL-2026-0904",
    tokensRewarded: 846.0
  },
  {
    id: "DEV-8804-BP",
    type: "Li-ion Battery Pack",
    brand: "Aura Energy Devices",
    model: "Aura PowerModule 48V",
    serialNumber: "SN-AUR-771923",
    weightKg: 1.2,
    condition: "scrap",
    hazardRating: 1.50,
    state: "HazardousCertified",
    owner: "Vikram Patel",
    ownerId: "usr-04",
    collector: "Ravi Teja (Collector #404)",
    collectorHub: "Electronic City Reverse Logistics Hub",
    recycler: "MetalCycle Precious Extractions",
    regDate: "2026-08-22T08:45:00Z",
    pickupDate: "2026-08-23T11:30:00Z",
    recycleDate: "2026-08-30T13:00:00Z",
    recoveredMaterials: { cobaltGrams: 180.0, lithiumCarbonateGrams: 72.0, nickelGrams: 240.0, copperFoilGrams: 95.0 },
    disposedHazards: { deepDischargeSafe: true, pyrometallurgyCertified: true },
    certificateId: "CERT-MC-2026-0419",
    tokensRewarded: 267.3
  },
  {
    id: "DEV-8805-SP",
    type: "Smartphone",
    brand: "Apex Dynamics",
    model: "Apex Cyber 8",
    serialNumber: "SN-APX-331002",
    weightKg: 0.17,
    condition: "repairable",
    hazardRating: 1.25,
    state: "HazardousCertified",
    owner: "Sneha Rao",
    ownerId: "usr-05",
    collector: "Kavitha M. (Collector #405)",
    collectorHub: "HSR Layout Sector 2 Citizen Drop-off",
    recycler: "EcoReborn Systems",
    regDate: "2026-08-25T13:10:00Z",
    pickupDate: "2026-08-26T16:20:00Z",
    recycleDate: "2026-09-02T11:45:00Z",
    recoveredMaterials: { goldGrams: 0.028, copperGrams: 14.5, aluminiumGrams: 22.0, plasticGrams: 55.0 },
    disposedHazards: { batteryNeutralized: true },
    certificateId: "CERT-ER-2026-1488",
    tokensRewarded: 33.6
  },

  // 6-10: MaterialRecovered (Extraction complete, awaiting final hazard certification)
  {
    id: "DEV-8806-LT",
    type: "Laptop",
    brand: "Volterra Electronics",
    model: "Volterra ThinkPro 14",
    serialNumber: "SN-VOL-552190",
    weightKg: 1.70,
    condition: "working",
    hazardRating: 1.35,
    state: "MaterialRecovered",
    owner: "Priya Nair",
    ownerId: "usr-03",
    collector: "Basavaraj N. (Collector #403)",
    collectorHub: "Whitefield Tech E-Waste Centre",
    recycler: "MetalCycle Precious Extractions",
    regDate: "2026-09-01T10:00:00Z",
    pickupDate: "2026-09-03T15:30:00Z",
    recycleDate: null,
    recoveredMaterials: { goldGrams: 0.25, silverGrams: 1.1, copperGrams: 280.0, aluminiumGrams: 740.0 },
    tokensRewarded: 531.0
  },
  {
    id: "DEV-8807-TB",
    type: "Tablet",
    brand: "Apex Dynamics",
    model: "Apex TabPro 11",
    serialNumber: "SN-APX-776219",
    weightKg: 0.48,
    condition: "repairable",
    hazardRating: 1.20,
    state: "MaterialRecovered",
    owner: "Rohan Gupta",
    ownerId: "usr-06",
    collector: "Venkatesh R. (Collector #406)",
    collectorHub: "Malleshwaram Metro Green Station",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-09-05T12:30:00Z",
    pickupDate: "2026-09-07T14:15:00Z",
    recycleDate: null,
    recoveredMaterials: { copperGrams: 35.0, aluminiumGrams: 190.0, lithiumGrams: 6.5 },
    tokensRewarded: 83.5
  },
  {
    id: "DEV-8808-TV",
    type: "Flat Screen LED/OLED TV",
    brand: "NexaTech Displays",
    model: "NexaOLED 55 Ultra",
    serialNumber: "SN-NEX-442109",
    weightKg: 11.2,
    condition: "repairable",
    hazardRating: 1.15,
    state: "MaterialRecovered",
    owner: "Devendra Joshi",
    ownerId: "usr-10",
    collector: "Manjunath K. (Collector #402)",
    collectorHub: "Koramangala Smart E-Kiosk",
    recycler: "EcoReborn Systems",
    regDate: "2026-09-08T09:15:00Z",
    pickupDate: "2026-09-10T11:00:00Z",
    recycleDate: null,
    recoveredMaterials: { copperGrams: 420.0, aluminiumGrams: 3200.0, steelGrams: 4800.0 },
    tokensRewarded: 1007.0
  },
  {
    id: "DEV-8809-PC",
    type: "Desktop PC / Server",
    brand: "Volterra Electronics",
    model: "Volterra ServerBlade Pro",
    serialNumber: "SN-VOL-110294",
    weightKg: 8.5,
    condition: "scrap",
    hazardRating: 1.10,
    state: "MaterialRecovered",
    owner: "Karthik Hegde",
    ownerId: "usr-08",
    collector: "Lokesh Gowda (Collector #408)",
    collectorHub: "Yelahanka New Town Eco-Hub",
    recycler: "MetalCycle Precious Extractions",
    regDate: "2026-09-12T16:00:00Z",
    pickupDate: "2026-09-14T10:45:00Z",
    recycleDate: null,
    recoveredMaterials: { goldGrams: 0.45, copperGrams: 950.0, aluminiumGrams: 2100.0 },
    tokensRewarded: 655.4
  },
  {
    id: "DEV-8810-HA",
    type: "Small Home Appliance (Microwave/Kettle)",
    brand: "Volterra Electronics",
    model: "Volterra Microwave WavePro",
    serialNumber: "SN-VOL-882001",
    weightKg: 4.8,
    condition: "repairable",
    hazardRating: 1.00,
    state: "MaterialRecovered",
    owner: "Meera Krishnan",
    ownerId: "usr-09",
    collector: "Basavaraj N. (Collector #403)",
    collectorHub: "Whitefield Tech E-Waste Centre",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-09-15T11:30:00Z",
    pickupDate: "2026-09-17T13:20:00Z",
    recycleDate: null,
    recoveredMaterials: { copperWindingsGrams: 380.0, steelEnclosureGrams: 2800.0 },
    tokensRewarded: 221.7
  },

  // 11-15: Dismantled (Disassembly in progress)
  {
    id: "DEV-8811-SP",
    type: "Smartphone",
    brand: "Apex Dynamics",
    model: "Apex Fusion 10",
    serialNumber: "SN-APX-998811",
    weightKg: 0.18,
    condition: "repairable",
    hazardRating: 1.25,
    state: "Dismantled",
    owner: "Aditi Sharma",
    ownerId: "usr-01",
    collector: "Suresh Gowda (Collector #401)",
    collectorHub: "Indiranagar Circular Green Hub",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-09-18T15:10:00Z",
    pickupDate: "2026-09-20T10:00:00Z",
    recycleDate: null,
    tokensRewarded: 37.1
  },
  {
    id: "DEV-8812-LT",
    type: "Laptop",
    brand: "Volterra Electronics",
    model: "Volterra Carbon 13",
    serialNumber: "SN-VOL-334412",
    weightKg: 1.45,
    condition: "scrap",
    hazardRating: 1.35,
    state: "Dismantled",
    owner: "Sneha Rao",
    ownerId: "usr-05",
    collector: "Kavitha M. (Collector #405)",
    collectorHub: "HSR Layout Sector 2 Citizen Drop-off",
    recycler: "EcoReborn Systems",
    regDate: "2026-09-22T09:40:00Z",
    pickupDate: "2026-09-24T12:00:00Z",
    recycleDate: null,
    tokensRewarded: 226.0
  },
  {
    id: "DEV-8813-BP",
    type: "Li-ion Battery Pack",
    brand: "Aura Energy Devices",
    model: "Aura SolarBuffer 2kWh",
    serialNumber: "SN-AUR-551980",
    weightKg: 2.5,
    condition: "repairable",
    hazardRating: 1.50,
    state: "Dismantled",
    owner: "Vikram Patel",
    ownerId: "usr-04",
    collector: "Ravi Teja (Collector #404)",
    collectorHub: "Electronic City Reverse Logistics Hub",
    recycler: "MetalCycle Precious Extractions",
    regDate: "2026-09-25T14:15:00Z",
    pickupDate: "2026-09-27T16:30:00Z",
    recycleDate: null,
    tokensRewarded: 891.0
  },
  {
    id: "DEV-8814-CT",
    type: "CRT Monitor / TV",
    brand: "NexaTech Displays",
    model: "NexaColor Studio 17",
    serialNumber: "SN-NEX-881923",
    weightKg: 13.8,
    condition: "scrap",
    hazardRating: 1.50,
    state: "Dismantled",
    owner: "Rohan Gupta",
    ownerId: "usr-06",
    collector: "Venkatesh R. (Collector #406)",
    collectorHub: "Malleshwaram Metro Green Station",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-09-28T11:00:00Z",
    pickupDate: "2026-09-30T14:10:00Z",
    recycleDate: null,
    tokensRewarded: 768.0
  },
  {
    id: "DEV-8815-TB",
    type: "Tablet",
    brand: "Apex Dynamics",
    model: "Apex AirTab 10",
    serialNumber: "SN-APX-443219",
    weightKg: 0.42,
    condition: "working",
    hazardRating: 1.20,
    state: "Dismantled",
    owner: "Priya Nair",
    ownerId: "usr-03",
    collector: "Basavaraj N. (Collector #403)",
    collectorHub: "Whitefield Tech E-Waste Centre",
    recycler: "EcoReborn Systems",
    regDate: "2026-10-01T08:30:00Z",
    pickupDate: "2026-10-02T11:20:00Z",
    recycleDate: null,
    tokensRewarded: 91.5
  },

  // 16-19: Received (Arrived at recycler facility gate)
  {
    id: "DEV-8816-SP",
    type: "Smartphone",
    brand: "Apex Dynamics",
    model: "Apex Zoom 7",
    serialNumber: "SN-APX-112299",
    weightKg: 0.19,
    condition: "working",
    hazardRating: 1.25,
    state: "Received",
    owner: "Rahul Verma",
    ownerId: "usr-02",
    collector: "Manjunath K. (Collector #402)",
    collectorHub: "Koramangala Smart E-Kiosk",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-10-04T13:40:00Z",
    pickupDate: "2026-10-06T10:15:00Z",
    recycleDate: null,
    tokensRewarded: 41.2
  },
  {
    id: "DEV-8817-LT",
    type: "Laptop",
    brand: "Volterra Electronics",
    model: "Volterra Edge 15",
    serialNumber: "SN-VOL-994411",
    weightKg: 1.90,
    condition: "repairable",
    hazardRating: 1.35,
    state: "Received",
    owner: "Ananya Iyer",
    ownerId: "usr-07",
    collector: "Dhanush K. (Collector #407)",
    collectorHub: "Jayanagar 4th Block Community Bin",
    recycler: "EcoReborn Systems",
    regDate: "2026-10-07T10:20:00Z",
    pickupDate: "2026-10-09T15:00:00Z",
    recycleDate: null,
    tokensRewarded: 435.3
  },
  {
    id: "DEV-8818-PC",
    type: "Desktop PC / Server",
    brand: "Volterra Electronics",
    model: "Volterra Workstation Z",
    serialNumber: "SN-VOL-776102",
    weightKg: 9.2,
    condition: "working",
    hazardRating: 1.10,
    state: "Received",
    owner: "Karthik Hegde",
    ownerId: "usr-08",
    collector: "Lokesh Gowda (Collector #408)",
    collectorHub: "Yelahanka New Town Eco-Hub",
    recycler: "MetalCycle Precious Extractions",
    regDate: "2026-10-10T14:30:00Z",
    pickupDate: "2026-10-12T11:45:00Z",
    recycleDate: null,
    tokensRewarded: 1419.0
  },
  {
    id: "DEV-8819-TV",
    type: "Flat Screen LED/OLED TV",
    brand: "NexaTech Displays",
    model: "NexaCinema 65 MiniLED",
    serialNumber: "SN-NEX-662910",
    weightKg: 13.5,
    condition: "scrap",
    hazardRating: 1.15,
    state: "Received",
    owner: "Devendra Joshi",
    ownerId: "usr-10",
    collector: "Suresh Gowda (Collector #401)",
    collectorHub: "Indiranagar Circular Green Hub",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-10-12T09:00:00Z",
    pickupDate: "2026-10-14T16:00:00Z",
    recycleDate: null,
    tokensRewarded: 752.0
  },

  // 20-22: Collected (Picked up by collector, in transit)
  {
    id: "DEV-8820-SP",
    type: "Smartphone",
    brand: "Apex Dynamics",
    model: "Apex Lite 5G",
    serialNumber: "SN-APX-449901",
    weightKg: 0.17,
    condition: "scrap",
    hazardRating: 1.25,
    state: "Collected",
    owner: "Meera Krishnan",
    ownerId: "usr-09",
    collector: "Basavaraj N. (Collector #403)",
    collectorHub: "Whitefield Tech E-Waste Centre",
    recycler: "MetalCycle Precious Extractions",
    regDate: "2026-10-15T11:40:00Z",
    pickupDate: "2026-10-17T14:00:00Z",
    recycleDate: null,
    tokensRewarded: 21.0
  },
  {
    id: "DEV-8821-BP",
    type: "Li-ion Battery Pack",
    brand: "Aura Energy Devices",
    model: "Aura HomeStorage 1kWh",
    serialNumber: "SN-AUR-119934",
    weightKg: 1.8,
    condition: "scrap",
    hazardRating: 1.50,
    state: "Collected",
    owner: "Vikram Patel",
    ownerId: "usr-04",
    collector: "Ravi Teja (Collector #404)",
    collectorHub: "Electronic City Reverse Logistics Hub",
    recycler: "EcoReborn Systems",
    regDate: "2026-10-18T10:15:00Z",
    pickupDate: "2026-10-20T11:30:00Z",
    recycleDate: null,
    tokensRewarded: 400.9
  },
  {
    id: "DEV-8822-HA",
    type: "Small Home Appliance (Microwave/Kettle)",
    brand: "Volterra Electronics",
    model: "Volterra SmartGrill 900",
    serialNumber: "SN-VOL-661902",
    weightKg: 3.5,
    condition: "working",
    hazardRating: 1.00,
    state: "Collected",
    owner: "Aditi Sharma",
    ownerId: "usr-01",
    collector: "Suresh Gowda (Collector #401)",
    collectorHub: "Indiranagar Circular Green Hub",
    recycler: "GreenLoop Recyclers",
    regDate: "2026-10-20T16:20:00Z",
    pickupDate: "2026-10-22T09:15:00Z",
    recycleDate: null,
    tokensRewarded: 202.1
  },

  // 23-25: Registered (Created by consumer, awaiting collection pickup)
  {
    id: "DEV-8823-SP",
    type: "Smartphone",
    brand: "Apex Dynamics",
    model: "Apex Ultra 11",
    serialNumber: "SN-APX-884400",
    weightKg: 0.18,
    condition: "working",
    hazardRating: 1.25,
    state: "Registered",
    owner: "Rahul Verma",
    ownerId: "usr-02",
    collector: null,
    collectorHub: "Koramangala Smart E-Kiosk",
    recycler: null,
    regDate: "2026-10-24T12:00:00Z",
    pickupDate: null,
    recycleDate: null,
    tokensRewarded: 39.1
  },
  {
    id: "DEV-8824-LT",
    type: "Laptop",
    brand: "Volterra Electronics",
    model: "Volterra Book 14 OLED",
    serialNumber: "SN-VOL-441188",
    weightKg: 1.6,
    condition: "repairable",
    hazardRating: 1.35,
    state: "Registered",
    owner: "Sneha Rao",
    ownerId: "usr-05",
    collector: null,
    collectorHub: "HSR Layout Sector 2 Citizen Drop-off",
    recycler: null,
    regDate: "2026-10-25T15:40:00Z",
    pickupDate: null,
    recycleDate: null,
    tokensRewarded: 366.6
  },
  {
    id: "DEV-8825-CT",
    type: "CRT Monitor / TV",
    brand: "NexaTech Displays",
    model: "NexaRetro ColorScreen 20",
    serialNumber: "SN-NEX-334455",
    weightKg: 16.5,
    condition: "scrap",
    hazardRating: 1.50,
    state: "Registered",
    owner: "Ananya Iyer",
    ownerId: "usr-07",
    collector: null,
    collectorHub: "Jayanagar 4th Block Community Bin",
    recycler: null,
    regDate: "2026-10-26T09:30:00Z",
    pickupDate: null,
    recycleDate: null,
    tokensRewarded: 918.5
  }
];

/**
 * Generates ~80 connected, sequentially hashed blockchain blocks
 */
export function generateInitialChain(devices = INITIAL_DEVICES) {
  const chain = [];
  const GENESIS_PREV_HASH = "0x0000000000000000000000000000000000000000000000000000000000000000";

  // Block 0: Genesis
  const genesisRaw = {
    index: 0,
    timestamp: "2026-08-01T00:00:00Z",
    deviceId: "GENESIS",
    eventType: "GENESIS_PROTOCOL_INIT",
    actor: "CPCB / KSPCB Regulator Node",
    location: "Bengaluru, Karnataka (IN)",
    data: {
      network: "EcoChain Reverse Logistics Protocol v1.0",
      complianceRule: "E-Waste Management Rules 2022 (MoEFCC)",
      smartContract: "0x71C8A3Ea6198f828a2a16dC37b38d3Fa23171B88",
      tokenStandard: "ERC-20 EcoToken (ECTK)"
    },
    prevHash: GENESIS_PREV_HASH
  };
  genesisRaw.hash = computeBlockHash(genesisRaw);
  chain.push(genesisRaw);

  // Helper to add block sequentially
  function addBlock(deviceId, eventType, actor, location, data, timestamp) {
    const prevBlock = chain[chain.length - 1];
    const newBlock = {
      index: chain.length,
      timestamp,
      deviceId,
      eventType,
      actor,
      location,
      data,
      prevHash: prevBlock.hash
    };
    newBlock.hash = computeBlockHash(newBlock);
    chain.push(newBlock);
  }

  // Pre-seed blocks for each device based on its stage
  devices.forEach(dev => {
    // 1. Registered event for every device
    addBlock(
      dev.id,
      "DEVICE_REGISTERED",
      dev.owner,
      dev.collectorHub,
      {
        brand: dev.brand,
        model: dev.model,
        category: dev.type,
        weightKg: dev.weightKg,
        condition: dev.condition,
        hazardRating: dev.hazardRating,
        serialNumber: dev.serialNumber,
        initialEstimatedReward: dev.tokensRewarded
      },
      dev.regDate
    );

    // 2. Collected event if past registered
    if (dev.state !== "Registered" && dev.pickupDate) {
      addBlock(
        dev.id,
        "COLLECTION_CONFIRMED",
        dev.collector,
        dev.collectorHub,
        {
          custodyTransferred: true,
          verificationMethod: "QR_OPTICAL_SCAN",
          hubStorageAssigned: `BAY-${(dev.id.charCodeAt(5) % 12) + 1}`,
          transitSealId: `SEAL-${dev.id.slice(4)}`
        },
        dev.pickupDate
      );
    }

    // 3. Received at recycler
    if (["Received", "Dismantled", "MaterialRecovered", "HazardousCertified"].includes(dev.state)) {
      addBlock(
        dev.id,
        "RECYCLER_RECEIVED",
        dev.recycler,
        "Certified Inbound Facility Gate",
        {
          inboundBatchId: `BATCH-${dev.id.slice(4, 8)}`,
          grossWeightVerifiedKg: dev.weightKg,
          tamperSealIntact: true
        },
        // derived timestamp between pickup and final
        new Date(new Date(dev.pickupDate).getTime() + 24 * 3600000).toISOString()
      );
    }

    // 4. Dismantled
    if (["Dismantled", "MaterialRecovered", "HazardousCertified"].includes(dev.state)) {
      addBlock(
        dev.id,
        "DISMANTLED_SORTED",
        dev.recycler,
        "Clean Dismantling Floor C-3",
        {
          fractionsSegregated: ["Circuit Boards", "Battery Pack", "Ferrous Casing", "Polymers"],
          technicianId: "TECH-BLR-094",
          safetyProtocol: "IEC-62321 Clean Dismantling Standards"
        },
        new Date(new Date(dev.pickupDate).getTime() + 48 * 3600000).toISOString()
      );
    }

    // 5. Material Recovered
    if (["MaterialRecovered", "HazardousCertified"].includes(dev.state)) {
      addBlock(
        dev.id,
        "MATERIAL_RECOVERED",
        dev.recycler,
        "Hydrometallurgy Recovery Lab",
        {
          recoveredMaterials: dev.recoveredMaterials || { copperGrams: 85.0, aluminiumGrams: 140.0 },
          assayProofHash: `0x89f${dev.id.slice(4)}c7104b28`
        },
        new Date(new Date(dev.pickupDate).getTime() + 72 * 3600000).toISOString()
      );
    }

    // 6. Hazardous Certified & Rewards Disbursed
    if (dev.state === "HazardousCertified") {
      addBlock(
        dev.id,
        "HAZARDOUS_DISPOSAL_CERTIFIED",
        dev.recycler,
        "Toxic Neutralization & Vitrification Unit",
        {
          certificateId: dev.certificateId,
          complianceRule: "CPCB Hazardous Neutralization Standard 2026",
          heavyMetalsSafelyIsolated: true
        },
        dev.recycleDate
      );

      // 7. Dynamic Incentive Disbursal Block
      const consumerTokens = Math.round(dev.tokensRewarded * 0.6);
      const collectorTokens = Math.round(dev.tokensRewarded * 0.3);
      const communityTokens = Math.round(dev.tokensRewarded - consumerTokens - collectorTokens);

      addBlock(
        dev.id,
        "INCENTIVE_DISBURSED",
        "EcoChain Autonomous Escrow",
        "On-Chain Smart Contract",
        {
          totalTokens: dev.tokensRewarded,
          consumerPayout: { recipient: dev.owner, amount: consumerTokens },
          collectorPayout: { recipient: dev.collector, amount: collectorTokens },
          communityGreenFund: { amount: communityTokens },
          eprCreditAllocatedKg: dev.weightKg,
          producerCredited: dev.brand
        },
        dev.recycleDate
      );
    }
  });

  return chain;
}
