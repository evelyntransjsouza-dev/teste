import React from 'react';
import { Info, ArrowUpRight, Percent, DollarSign, ShieldCheck } from 'lucide-react';
import { formatBRL } from '../utils/calculator';
import { CalculationResult } from '../types';

interface MarginVsMarkupProps {
  result: CalculationResult;
  targetMargin: number;
}

export const MarginVsMarkup: React.FC<MarginVsMarkupProps> = ({ result, targetMargin }) => {
  if (result.sellingPrice <= 0 || result.totalCosts <= 0) {
    return (
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 text-center">
        <p className="text-sm text-slate-500">
          Digite o valor pago pelo produto para visualizar a composição do preço de venda e a comparação entre margem e markup.
        </p>
      </div>
    );
  }

  const costPercentage = (result.totalCosts / result.sellingPrice) * 100;
  const profitPercentage = (result.grossProfit / result.sellingPrice) * 100;
  const feesPercentage = (result.feesAmount / result.sellingPrice) * 100;

  // What markup would give if mistakenly used as cost * 1.65
  const wrongMarkupSellingPrice = result.totalCosts * (1 + targetMargin / 100);
  const wrongProfit = wrongMarkupSellingPrice - result.totalCosts;
  const wrongMargin = (wrongProfit / wrongMarkupSellingPrice) * 100;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Composição do Preço Final</span>
            <span className="text-xs font-normal text-slate-500">({formatBRL(result.sellingPrice)})</span>
          </h3>
          <p className="text-xs text-slate-500">
            Veja exatamente como cada real do preço final é distribuído
          </p>
        </div>
      </div>

      {/* Visual Bar Breakdown */}
      <div className="space-y-2">
        <div className="h-5 w-full bg-slate-100 rounded-full overflow-hidden flex p-0.5 border border-slate-200/70">
          <div
            style={{ width: `${costPercentage}%` }}
            className="bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center transition-all duration-300 rounded-l-full"
            title={`Custo: ${formatBRL(result.totalCosts)} (${costPercentage.toFixed(1)}%)`}
          >
            {costPercentage > 15 ? `${costPercentage.toFixed(0)}% Custo` : ''}
          </div>

          {feesPercentage > 0 && (
            <div
              style={{ width: `${feesPercentage}%` }}
              className="bg-purple-500 text-white text-[10px] font-bold flex items-center justify-center transition-all duration-300"
              title={`Taxas: ${formatBRL(result.feesAmount)} (${feesPercentage.toFixed(1)}%)`}
            >
              {feesPercentage > 10 ? `${feesPercentage.toFixed(0)}% Taxas` : ''}
            </div>
          )}

          <div
            style={{ width: `${profitPercentage}%` }}
            className="bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center transition-all duration-300 rounded-r-full flex-1"
            title={`Lucro Bruto: ${formatBRL(result.grossProfit)} (${profitPercentage.toFixed(1)}%)`}
          >
            {profitPercentage > 15 ? `${profitPercentage.toFixed(0)}% Lucro` : ''}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-amber-500 inline-block"></span>
            <span className="text-slate-600">
              Custo: <strong className="text-slate-900">{formatBRL(result.totalCosts)}</strong> ({costPercentage.toFixed(1)}%)
            </span>
          </div>

          {feesPercentage > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-purple-500 inline-block"></span>
              <span className="text-slate-600">
                Taxas: <strong className="text-slate-900">{formatBRL(result.feesAmount)}</strong> ({feesPercentage.toFixed(1)}%)
              </span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-emerald-600 inline-block"></span>
            <span className="text-slate-600">
              Lucro Bruto: <strong className="text-slate-900">{formatBRL(result.grossProfit)}</strong> ({profitPercentage.toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Margem vs Markup Metrics comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200/80">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-900 mb-1">
            <span>Margem sobre Preço Final</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-700">
            {result.effectiveMargin.toFixed(1)}%
          </div>
          <p className="text-[11px] text-emerald-800/80 mt-1">
            Porcentagem do <span className="underline">preço de venda final</span> que vira lucro no seu bolso.
          </p>
        </div>

        <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200/80">
          <div className="flex items-center justify-between text-xs font-semibold text-blue-900 mb-1">
            <span>Markup sobre o Custo</span>
            <ArrowUpRight className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-blue-700">
            +{result.markupPercentage.toFixed(1)}%
          </div>
          <p className="text-[11px] text-blue-800/80 mt-1">
            Porcentagem adicionada por cima do <span className="underline">valor pago de custo</span>.
          </p>
        </div>
      </div>

      {/* Alert Warning Box: Difference between Markup 65% and Margem 65% */}
      <div className="p-4 bg-amber-50 rounded-xl border border-amber-200/80 text-xs text-amber-900 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-amber-950 block">
            Cuidado com a confusão entre Markup e Margem:
          </span>
          <p className="text-amber-900/90 leading-relaxed">
            Se você apenas multiplicasse seu custo de {formatBRL(result.totalCosts)} por 1,{targetMargin} (Markup de {targetMargin}%), venderia por{' '}
            <strong className="text-amber-950">{formatBRL(wrongMarkupSellingPrice)}</strong>. Porém, isso entregaria apenas{' '}
            <strong className="text-amber-950">{wrongMargin.toFixed(1)}% de margem real</strong> no preço final (Lucro de {formatBRL(wrongProfit)}).
          </p>
          <p className="font-semibold text-emerald-900 pt-0.5">
            ✓ Para ter exatamente {targetMargin}% de margem no preço final, o valor de venda correto é {formatBRL(result.sellingPrice)}.
          </p>
        </div>
      </div>
    </div>
  );
};
