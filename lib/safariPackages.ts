export interface SafariDriveOption {
  id: string;
  name: string;
  duration: string;
  prices: number[];
  includes: string;
}

export interface SafariPackage {
  id: string;
  name: string;
  includes: string[];
  drives: SafariDriveOption[];
}

export interface SafariConfig {
  packages: SafariPackage[];
  pricingRules: {
    maxPaxPerJeep: number;
    serviceChargePercent: number;
  };
}

const halfDayTimes = [
  { id: "morning", name: "Morning Half-Day", duration: "06:00 AM - 10:00 AM" },
  { id: "evening", name: "Evening Half-Day", duration: "02:00 PM - 06:00 PM" },
];

const fullDayTime = {
  id: "fullday",
  name: "Full-Day Game Drive",
  duration: "06:00 AM - 06:00 PM",
};

const makeDrive = (
  option: { id: string; name: string; duration: string },
  prices: number[],
  includes: string,
): SafariDriveOption => ({ ...option, prices, includes });

const allInclusiveIncludes = [
  "Private modified 4x4 safari jeep, fuel, and experienced driver",
  "Park entry tickets, vehicle entrance fee, tracker fee, and applicable taxes",
  "Dedicated English-speaking naturalist",
  "Morning tea or coffee, picnic lunch at an approved park resting site, evening tea, unlimited cold soft drinks, and bottled water",
];

const jeepAndNaturalistIncludes = [
  "Private modified 4x4 safari jeep, fuel, and experienced driver",
  "Dedicated English-speaking naturalist",
  "Wilderness meals, tea, soft drinks, and bottled water as described in the tariff",
];

export const DEFAULT_SAFARI_PACKAGES: SafariPackage[] = [
  {
    id: "all-inclusive",
    name: "All-Inclusive",
    includes: allInclusiveIncludes,
    drives: [
      ...halfDayTimes.map((time) =>
        makeDrive(
          time,
          [115, 170, 205, 260, 285, 310],
          allInclusiveIncludes.join("; "),
        ),
      ),
      makeDrive(
        fullDayTime,
        [180, 240, 280, 320, 360, 400],
        allInclusiveIncludes.join("; "),
      ),
    ],
  },
  {
    id: "jeep-naturalist",
    name: "Safari Jeep + Naturalist",
    includes: jeepAndNaturalistIncludes,
    drives: [
      ...halfDayTimes.map((time) =>
        makeDrive(
          time,
          [90, 100, 110, 110, 130, 140],
          jeepAndNaturalistIncludes.join("; "),
        ),
      ),
      makeDrive(
        fullDayTime,
        [140, 150, 160, 170, 180, 190],
        jeepAndNaturalistIncludes.join("; "),
      ),
    ],
  },
  {
    id: "jeep-only",
    name: "Safari Jeep Only",
    includes: [
      "Private modified 4x4 safari jeep, fuel, and experienced driver",
    ],
    drives: [
      ...halfDayTimes.map((time) =>
        makeDrive(
          time,
          [70, 80, 90, 100, 110, 120],
          "Private modified 4x4 safari jeep, fuel, and experienced driver",
        ),
      ),
      makeDrive(
        fullDayTime,
        [95, 100, 105, 110, 115, 120],
        "Private modified 4x4 safari jeep, fuel, and experienced driver",
      ),
    ],
  },
  {
    id: "night-safari",
    name: "Night Safari (Outside the National Park)",
    includes: [
      "Private modified 4x4 safari jeep, fuel, and experienced driver",
      "Dedicated English-speaking naturalist",
    ],
    drives: [
      makeDrive(
        { id: "night", name: "Night Safari", duration: "08:00 PM - 10:00 PM" },
        [60, 75, 90, 100, 110, 120],
        "Private modified 4x4 safari jeep, fuel, experienced driver, and dedicated English-speaking naturalist",
      ),
    ],
  },
];
