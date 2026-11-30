/**
 * EcoChain Incentive Engine
 * Formula:
 * Reward = BaseValue(deviceType, weight) * ConditionFactor * HazardFactor * TimelinessBonus * FormalChannelMultiplier + StreakBonus
 * Split:
 * - 60% Consumer
 * - 30% Collector
 * - 10% Community Green Fund
 */

export const DEVICE_CATEGORIES = {
  Smartphone: {
    baseRatePerKg: 120, // EcoTokens per kg
    defaultWeightKg: 0.18,
    defaultHazard: 1.25, // Lithium-ion battery, cobalt
    description: "Contains Li-ion battery, rare earths (neodymium, dysprosium), gold and copper traces."
  },
  Laptop: {
    baseRatePerKg: 140,
    defaultWeightKg: 1.8,
    defaultHazard: 1.35, // High capacity battery, soldered microchips
    description: "High precious metal yield (gold, silver, palladium) + dangerous lithium battery cells."
  },
  Tablet: {
    baseRatePerKg: 110,
    defaultWeightKg: 0.45,
    defaultHazard: 1.20,
    description: "Contains multi-layer lithium pouch cells and high density display glass."
  },
  "CRT Monitor / TV": {
    baseRatePerKg: 45,
    defaultWeightKg: 14.0,
    defaultHazard: 1.50, // Leaded funnel glass, cadmium phosphors
    description: "High toxicity: up to 2.5 kg of elemental lead in funnel glass and cadmium phosphor coatings."
  },
  "Flat Screen LED/OLED TV": {
    baseRatePerKg: 65,
    defaultWeightKg: 9.5,
    defaultHazard: 1.15,
    description: "Mercury vapor in older CCFL backlights or indium tin oxide coatings in modern OLED."
  },
  "Li-ion Battery Pack": {
    baseRatePerKg: 180,
    defaultWeightKg: 0.8,
    defaultHazard: 1.50, // Fire hazard, cobalt/nickel extraction
    description: "Extreme thermal runaway hazard and critical cobalt/nickel recovery priority."
  },
  "Desktop PC / Server": {
    baseRatePerKg: 85,
    defaultWeightKg: 7.2,
    defaultHazard: 1.10,
    description: "High copper transformer coils, steel casing, power supply caps with flame retardants."
  },
  "Small Home Appliance (Microwave/Kettle)": {
    baseRatePerKg: 35,
    defaultWeightKg: 4.0,
    defaultHazard: 1.00,
    description: "Mainly recyclable ferrous metals, copper windings, and high-impact polymers."
  }
};

export const CONDITION_FACTORS = {
  working: {
    factor: 1.0,
    label: "Working (High Refurbish Potential)",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300"
  },
  repairable: {
    factor: 0.8,
    label: "Repairable (Component Salvage)",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300"
  },
  scrap: {
    factor: 0.5,
    label: "Scrap (Materials Extraction Only)",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-300"
  }
};

/**
 * Calculates the dynamic reward and breakdown
 */
export function calculateIncentive({
  deviceType = "Smartphone",
  weightKg = 0.18,
  condition = "working",
  hazardFactor = 1.25,
  isWithin6Months = true,
  isFormalChannel = true,
  streakCount = 0
}) {
  const cat = DEVICE_CATEGORIES[deviceType] || DEVICE_CATEGORIES.Smartphone;
  const safeWeight = Math.max(0.01, parseFloat(weightKg) || cat.defaultWeightKg);

  // 1. Base Value = ratePerKg * weight
  const baseValue = cat.baseRatePerKg * safeWeight;

  // 2. Condition Factor
  const conditionObj = CONDITION_FACTORS[condition] || CONDITION_FACTORS.working;
  const conditionFactor = conditionObj.factor;

  // 3. Hazard Factor (clamped 1.0 to 1.5)
  const safeHazard = Math.min(1.5, Math.max(1.0, parseFloat(hazardFactor) || cat.defaultHazard));

  // 4. Timeliness Bonus (+10% if dropped within 6-month EPR compliance window)
  const timelinessBonus = isWithin6Months ? 1.10 : 1.00;

  // 5. Formal Channel Multiplier (1.5 for formal, 0 for informal hazardous leakage)
  const formalMultiplier = isFormalChannel ? 1.5 : 0;

  // 6. Streak Bonus (+5 tokens for each verified repeat deposit, max 50)
  const streakBonus = Math.min(50, Math.max(0, streakCount * 5));

  // Core formula computation
  const multiplicativeReward = baseValue * conditionFactor * safeHazard * timelinessBonus * formalMultiplier;
  const rawTotal = multiplicativeReward + (isFormalChannel ? streakBonus : 0);
  const totalReward = Math.round(rawTotal * 100) / 100;

  // Stakeholder distribution
  const consumerShare = Math.round(totalReward * 0.60 * 100) / 100;
  const collectorShare = Math.round(totalReward * 0.30 * 100) / 100;
  const communityFundShare = Math.round((totalReward - consumerShare - collectorShare) * 100) / 100;

  return {
    deviceType,
    weightKg: safeWeight,
    baseRatePerKg: cat.baseRatePerKg,
    baseValue: Math.round(baseValue * 100) / 100,
    condition,
    conditionFactor,
    hazardFactor: safeHazard,
    timelinessBonus,
    isWithin6Months,
    formalMultiplier,
    isFormalChannel,
    streakCount,
    streakBonus,
    totalReward,
    splits: {
      consumer: consumerShare,
      collector: collectorShare,
      communityFund: communityFundShare
    },
    formulaExplanation: `[Base (${Math.round(baseValue)} ECTK) × Cond (${conditionFactor}) × Hazard (${safeHazard.toFixed(2)}) × Time (${timelinessBonus}) × Formal (${formalMultiplier})] + Streak (${streakBonus} ECTK) = ${totalReward} EcoTokens`
  };
}
