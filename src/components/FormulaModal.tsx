import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { formatBRL } from '../utils/calculator';

interface FormulaModalProps {
  isOpen: boolean;
  onClose: () => void;
  costPrice: number;
  marginPercent: number;
  sellingPrice: number;
}

export const FormulaModal: React.FC<FormulaModalProps> = ({
  isOpen,
  onClose,
  costPrice,
  marginPercent,
  sellingPrice,
}) => {
  if (!isOpen) return null;

  const sampleCost = costPrice > 0 ? costPrice : 35;
  const sampleMargin = marginPercent > 0 ? marginPercent : 65;
  const divisor = (100 - sampleMargin) / 100;
  const sampleSelling = sampleCost / divisor;
  const sampleProfit = sampleSelling - sampleCost;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-900 pr-8">
          Fórmula de Margem sobre o Preço Final
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          A margem de lucro sobre o preço final é calculada dividindo o custo do produto pelo percentual complementar da margem.
        </p>

        <div className="my-5 p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3 font-mono text-sm text-slate-800">
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 font-sans">
            Fórmula Matemática:
          </div>
          <div className="p-3 bg-white rounded-lg border border-slate-200 text-center font-bold text-emerald-700">
            Preço de Venda = Custo ÷ (1 - Margem/100)
          </div>
          <div className="p-3 bg-white rounded-lg border border-slate-200 text-center text-xs">
            Para {sampleMargin}% de margem: <br />
            <span className="font-bold text-slate-900">Preço de Venda = Custo ÷ {divisor.toFixed(2)}</span>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
            Exemplo Prático ({formatBRL(sampleCost)} custo):
          </h4>
          <ol className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">1</span>
              <span><strong>Custo Pago:</strong> {formatBRL(sampleCost)}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">2</span>
              <span><strong>Cálculo:</strong> {formatBRL(sampleCost)} ÷ (1 - 0,{(sampleMargin/100).toFixed(2).split('.')[1]}) = {formatBRL(sampleCost)} ÷ {divisor.toFixed(2)}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">3</span>
              <span><strong>Preço de Venda:</strong> <span className="text-emerald-700 font-bold">{formatBRL(sampleSelling)}</span></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">4</span>
              <span><strong>Lucro Bruto:</strong> {formatBRL(sampleSelling)} - {formatBRL(sampleCost)} = <span className="font-bold text-slate-900">{formatBRL(sampleProfit)}</span></span>
            </li>
          </ol>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>Garante exatamente {sampleMargin}% do preço final de venda em lucro</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
