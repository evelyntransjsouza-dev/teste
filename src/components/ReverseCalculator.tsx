import React, { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { calculateFromSellingPrice, formatBRL } from '../utils/calculator';

interface ReverseCalculatorProps {
  defaultCost?: number;
}

export const ReverseCalculator: React.FC<ReverseCalculatorProps> = ({ defaultCost = 35 }) => {
  const [cost, setCost] = useState<number>(defaultCost);
  const [sellingPrice, setSellingPrice] = useState<number>(100);

  const { grossProfit, marginPercent, markupPercent } = calculateFromSellingPrice(cost, sellingPrice);

  const is65OrMore = marginPercent >= 64.9;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 text-blue-700 rounded-lg">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Calculadora Reversa de Margem</h3>
            <p className="text-xs text-slate-500">Digite seu preço atual de venda para ver qual é a sua margem real de lucro</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700">Valor Pago (Custo)</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-xs font-bold text-slate-400">
              R$
            </span>
            <input
              type="number"
              step="any"
              min="0"
              value={cost === 0 ? '' : cost}
              onChange={(e) => setCost(Math.max(0, parseFloat(e.target.value) || 0))}
              className="w-full pl-9 pr-3 py-2 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700">Preço de Venda Atual</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-xs font-bold text-slate-400">
              R$
            </span>
            <input
              type="number"
              step="any"
              min="0"
              value={sellingPrice === 0 ? '' : sellingPrice}
              onChange={(e) => setSellingPrice(Math.max(0, parseFloat(e.target.value) || 0))}
              className="w-full pl-9 pr-3 py-2 text-sm font-bold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {sellingPrice > 0 && (
        <div className="pt-2">
          <div className={`p-4 rounded-xl border ${is65OrMore ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'} space-y-3`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider">Margem de Lucro Real Obtida</span>
              {is65OrMore ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Atingiu 65%+
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                  <AlertTriangle className="w-3.5 h-3.5" /> Abaixo de 65%
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black">{marginPercent.toFixed(1)}%</span>
              <span className="text-xs font-semibold opacity-90">
                (Lucro de {formatBRL(grossProfit)})
              </span>
            </div>

            <div className="text-xs border-t border-slate-200/60 pt-2 flex items-center justify-between">
              <span>Markup equivalente sobre custo: <strong>+{markupPercent.toFixed(1)}%</strong></span>
              <span>Para 65% precisaria vender por: <strong>{formatBRL(cost / 0.35)}</strong></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
