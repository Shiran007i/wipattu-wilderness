import {
  DEFAULT_SAFARI_PACKAGES,
  SafariConfig,
  SafariPackage,
} from "@/lib/safariPackages";

function isValidPackages(value: unknown): value is SafariPackage[] {
  if (!Array.isArray(value) || value.length === 0) return false;

  return value.every(
    (pkg) =>
      typeof pkg?.id === "string" &&
      typeof pkg?.name === "string" &&
      Array.isArray(pkg?.includes) &&
      pkg.includes.every((item: unknown) => typeof item === "string") &&
      Array.isArray(pkg?.drives) &&
      pkg.drives.length > 0 &&
      pkg.drives.every(
        (drive: any) =>
          typeof drive?.id === "string" &&
          typeof drive?.name === "string" &&
          typeof drive?.duration === "string" &&
          typeof drive?.includes === "string" &&
          Array.isArray(drive?.prices) &&
          drive.prices.length >= 6 &&
          drive.prices
            .slice(0, 6)
            .every(
              (price: unknown) =>
                typeof price === "number" &&
                Number.isFinite(price) &&
                price >= 0,
            ),
      ),
  );
}

export function getSafariConfig(): SafariConfig {
  let packages: SafariPackage[] = DEFAULT_SAFARI_PACKAGES;
  const rawPackages = process.env.SAFARI_PACKAGES_JSON;

  if (rawPackages) {
    try {
      const parsed: unknown = JSON.parse(rawPackages);
      if (isValidPackages(parsed)) packages = parsed;
    } catch {
      // Keep the built-in tariff if the optional environment value is invalid.
    }
  }

  const configuredMaxPax = Number(process.env.SAFARI_MAX_PAX_PER_JEEP ?? 6);
  const configuredServiceCharge = Number(
    process.env.SAFARI_SERVICE_CHARGE_PERCENT ?? 10,
  );

  return {
    packages,
    pricingRules: {
      maxPaxPerJeep:
        Number.isInteger(configuredMaxPax) && configuredMaxPax > 0
          ? Math.min(configuredMaxPax, 6)
          : 6,
      serviceChargePercent:
        Number.isFinite(configuredServiceCharge) && configuredServiceCharge >= 0
          ? configuredServiceCharge
          : 10,
    },
  };
}
