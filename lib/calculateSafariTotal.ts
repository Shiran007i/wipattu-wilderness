export interface SafariTotals {
  packagePrice: number;
  serviceCharge: number;
  total: number;
}

export function calculateSafariTotals(
  packagePrice: number,
  serviceChargePercent: number,
): SafariTotals {
  const serviceCharge = packagePrice * (serviceChargePercent / 100);

  return {
    packagePrice,
    serviceCharge,
    total: packagePrice + serviceCharge,
  };
}
