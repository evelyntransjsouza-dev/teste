import { CalculationInput, CalculationResult } from '../types';

/**
 * Formats a numeric value into Brazilian Real currency string (pt-BR)
 */
export function formatBRL(value: number): string {
  if (isNaN(value) || !isFinite(value)) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Parses user text input (e.g. "35,50" or "R$ 1.250,00" or "100") into a raw float number.
 */
export function parseBRLInput(input: string): number {
  if (!input) return 0;
  // Remove currency symbol, spaces, and thousand separators (.)
  let cleanStr = input
    .replace(/[R$\s]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  
  const val = parseFloat(cleanStr);
  return isNaN(val) || val < 0 ? 0 : val;
}

/**
 * Calculates selling price required to achieve a target profit margin on final selling price.
 * 
 * Formula:
 * Selling Price (S) = (Cost + ExtraCosts) / (1 - (TargetMargin% + Fee%)/100)
 */
export function calculateTargetPrice(input: CalculationInput): CalculationResult {
  const cost = Math.max(0, input.costPrice || 0);
  const extraCosts = Math.max(0, input.extraCosts || 0);
  const totalCosts = cost + extraCosts;
  
  const marginPercent = Math.min(99, Math.max(0, input.targetMargin ?? 65));
  const feePercent = Math.min(90, Math.max(0, input.feePercentage || 0));
  
  const totalDeductionPercent = (marginPercent + feePercent) / 100;

  let sellingPrice = 0;
  let feesAmount = 0;
  let grossProfit = 0;
  let netProfit = 0;

  if (totalDeductionPercent < 1 && totalCosts > 0) {
    sellingPrice = totalCosts / (1 - totalDeductionPercent);
    feesAmount = sellingPrice * (feePercent / 100);
    grossProfit = sellingPrice - totalCosts;
    netProfit = sellingPrice - totalCosts - feesAmount;
  } else if (totalCosts === 0) {
    sellingPrice = 0;
  }

  // Markup over cost: (Profit / TotalCosts) * 100
  const markupPercentage = totalCosts > 0 ? (grossProfit / totalCosts) * 100 : 0;
  
  // Effective margin on selling price: (GrossProfit / SellingPrice) * 100
  const effectiveMargin = sellingPrice > 0 ? (grossProfit / sellingPrice) * 100 : marginPercent;

  return {
    sellingPrice,
    grossProfit,
    netProfit,
    costPrice: cost,
    extraCosts,
    totalCosts,
    effectiveMargin,
    markupPercentage,
    feesAmount,
  };
}

/**
 * Given an existing selling price and cost, calculates the resulting margin % on final price and markup %.
 */
export function calculateFromSellingPrice(cost: number, sellingPrice: number) {
  if (sellingPrice <= 0 || cost < 0) {
    return { grossProfit: 0, marginPercent: 0, markupPercent: 0 };
  }
  const profit = sellingPrice - cost;
  const marginPercent = (profit / sellingPrice) * 100;
  const markupPercent = cost > 0 ? (profit / cost) * 100 : 0;

  return {
    grossProfit: profit,
    marginPercent,
    markupPercent,
  };
}
