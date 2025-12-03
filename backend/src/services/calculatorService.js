export const calculateBenefits = (input) => {
  const { premium, term } = input;

  const maturity = premium * term * 1.1;

  const yearly = Array.from({ length: term }, (_, i) => ({
    year: i + 1,
    premiumPaid: premium * (i + 1),
    projectedBenefit: premium * (i + 1) * 1.1,
  }));

  return { maturityValue: maturity, yearWiseBenefits: yearly };
};
