export interface CalculationInput {
  costPrice: number;
  targetMargin: number; // default 65
  extraCosts: number;
  feePercentage: number;
  productName: string;
}

export interface CalculationResult {
  sellingPrice: number;
  grossProfit: number;
  netProfit: number;
  costPrice: number;
  extraCosts: number;
  totalCosts: number;
  effectiveMargin: number;
  markupPercentage: number;
  feesAmount: number;
}

export interface SavedProduct {
  id: string;
  name: string;
  costPrice: number;
  sellingPrice: number;
  grossProfit: number;
  targetMargin: number;
  createdAt: string;
}
