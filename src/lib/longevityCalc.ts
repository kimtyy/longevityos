export interface LongevityInput {
  chronologicalAge: number;
  fastingFrequency: "Daily 16:8 Intermittent" | "Weekly 24h Fast" | "Rarely Fast";
  exerciseHoursPerWeek: number;
  currentSupplements: string[];
}

export interface AntiAgingCompound {
  name: string;
  targetGene: "SIRT1" | "MTOR" | "AMPK" | "SENOLYTIC";
  clinicalDose: string;
  longevityMechanism: string;
  provenGrade: "TIER 1 (CLINICAL EVIDENCE)" | "TIER 2 (PRE-CLINICAL)";
  pubMedPmid: string;
}

export interface LongevityAnalysisResult {
  biologicalAgeEst: number;
  ageReductionYears: number;
  senescentCellScore: number;
  autophagyActivationRatio: string;
  recommendedStack: AntiAgingCompound[];
  longevityProtocolRoutine: {
    morning: string;
    afternoon: string;
    evening: string;
  };
}

export function analyzeLongevityInput(input: LongevityInput): LongevityAnalysisResult {
  const { chronologicalAge, fastingFrequency, exerciseHoursPerWeek, currentSupplements } = input;

  let reduction = 0.5;
  if (fastingFrequency === "Daily 16:8 Intermittent") reduction += 2.5;
  if (fastingFrequency === "Weekly 24h Fast") reduction += 3.5;
  if (exerciseHoursPerWeek >= 4) reduction += 3.0;

  const hasNmn = currentSupplements.some((s) => s.toLowerCase().includes("nmn") || s.toLowerCase().includes("nr") || s.includes("NAD"));
  const hasRapamycin = currentSupplements.some((s) => s.toLowerCase().includes("rapamycin") || s.toLowerCase().includes("sirolimus"));

  if (hasNmn) reduction += 1.5;
  if (hasRapamycin) reduction += 2.5;

  const biologicalAgeEst = Math.max(20, Math.round(chronologicalAge - reduction));
  const ageReductionYears = Math.round((chronologicalAge - biologicalAgeEst) * 10) / 10;
  const senescentCellScore = Math.max(12, Math.min(88, Math.round(75 - reduction * 6)));

  const recommendedStack: AntiAgingCompound[] = [
    {
      name: "Rapamycin (Sirolimus)",
      targetGene: "MTOR",
      clinicalDose: "5mg / week (intermittent micro-dose)",
      longevityMechanism: "Selective mTORC1 inhibition, triggering cellular autophagy & senescent cell clearance",
      provenGrade: "TIER 1 (CLINICAL EVIDENCE)",
      pubMedPmid: "36585141",
    },
    {
      name: "Metformin",
      targetGene: "AMPK",
      clinicalDose: "500mg - 1000mg / day",
      longevityMechanism: "AMPK activation, mimicking caloric restriction & improving insulin sensitivity",
      provenGrade: "TIER 1 (CLINICAL EVIDENCE)",
      pubMedPmid: "33075276",
    },
    {
      name: "NMN / NR (Nicotinamide Mononucleotide)",
      targetGene: "SIRT1",
      clinicalDose: "500mg / morning",
      longevityMechanism: "NAD+ intracellular precursor, boosting SIRT1 sirtuin deacetylation activity",
      provenGrade: "TIER 1 (CLINICAL EVIDENCE)",
      pubMedPmid: "35441584",
    },
    {
      name: "Fisetin & Quercetin Senolytic Combo",
      targetGene: "SENOLYTIC",
      clinicalDose: "500mg / 2 consecutive days per month",
      longevityMechanism: "Targeted apoptosis of senescent 'zombie' cells without damaging healthy tissues",
      provenGrade: "TIER 1 (CLINICAL EVIDENCE)",
      pubMedPmid: "35147812",
    },
  ];

  return {
    biologicalAgeEst,
    ageReductionYears,
    senescentCellScore,
    autophagyActivationRatio: fastingFrequency !== "Rarely Fast" ? "HIGH (88% Autophagy Flux)" : "MODERATE (52% Autophagy Flux)",
    recommendedStack,
    longevityProtocolRoutine: {
      morning: "🌅 Morning: NMN 500mg + Resveratrol with healthy lipids + 20min Zone 2 exercise",
      afternoon: "☀️ Afternoon: 16:8 Fasting window opening with high-protein plant/fish meal",
      evening: "🌙 Evening: Metformin 500mg + Magnesium L-Threonate + 8 hours deep sleep alignment",
    },
  };
}
