import React from 'react';
import { Calculator, TrendingUp, Sparkles, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onOpenFormula: () => void;
  targetMargin: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenFormula, targetMargin }) => {
  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-sm flex items-center justify-center">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Calculadora de Preço de Venda
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Sparkles className="w-3 h-3" />
                Margem Alvo: {targetMargin}%
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Defina o valor pago e descubra o preço ideal para obter {targetMargin}% de margem sobre o preço final
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={onOpenFormula}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>Como é calculado?</span>
          </button>
          
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 rounded-lg border border-emerald-100">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Margem sobre preço final</span>
          </div>
        </div>
      </div>
    </header>
  );
};
