import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  Percent,
  Copy,
  Check,
  PlusCircle,
  Plus,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Tag,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { CalculationInput, CalculationResult, SavedProduct } from '../types';
import { calculateTargetPrice, formatBRL } from '../utils/calculator';

interface MainCalculatorProps {
  onSaveProduct: (product: Omit<SavedProduct, 'id' | 'createdAt'>) => void;
  result: CalculationResult;
  inputState: CalculationInput;
  setInputState: React.Dispatch<React.SetStateAction<CalculationInput>>;
}

const PRESET_MARGINS = [50, 60, 65, 70, 75, 80];
const QUICK_COST_PRESETS = [10, 25, 35, 50, 100, 250];

export const MainCalculator: React.FC<MainCalculatorProps> = ({
  onSaveProduct,
  result,
  inputState,
  setInputState,
}) => {
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [productName, setProductName] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(',', '.');
    const num = parseFloat(rawVal);
    setInputState((prev) => ({
      ...prev,
      costPrice: isNaN(num) ? 0 : Math.max(0, num),
    }));
  };

  const handleMarginSelect = (margin: number) => {
    setInputState((prev) => ({
      ...prev,
      targetMargin: margin,
    }));
  };

  const handleCopyPrice = () => {
    if (result.sellingPrice > 0) {
      navigator.clipboard.writeText(formatBRL(result.sellingPrice));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setInputState({
      costPrice: 35,
      targetMargin: 65,
      extraCosts: 0,
      feePercentage: 0,
      productName: '',
    });
    setProductName('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (result.sellingPrice <= 0) return;

    onSaveProduct({
      name: productName.trim() || `Produto R$ ${inputState.costPrice.toFixed(2)}`,
      costPrice: result.totalCosts,
      sellingPrice: result.sellingPrice,
      grossProfit: result.grossProfit,
      targetMargin: inputState.targetMargin,
    });

    setSavedSuccess(true);
    setProductName('');
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      {/* Header bar */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs uppercase font-semibold text-emerald-400 tracking-wider">
            Calculadora Principal
          </span>
          <h2 className="text-lg font-bold">Definição do Preço de Venda</h2>
        </div>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700 self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Limpar / Restaurar (65%)</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Step 1: Input Valor Pago (Custo) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor="cost-input" className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">1</span>
              <span>Valor Pago pelo Produto (Custo)</span>
            </label>
            <span className="text-xs text-slate-500 font-medium">Preço de compra</span>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 font-bold text-lg">
              R$
            </div>
            <input
              id="cost-input"
              type="number"
              step="any"
              min="0"
              placeholder="0,00"
              value={inputState.costPrice === 0 ? '' : inputState.costPrice}
              onChange={handleCostChange}
              className="w-full pl-12 pr-4 py-3.5 text-xl font-bold text-slate-900 bg-slate-50 border-2 border-slate-200 rounded-xl focus:bg-white focus:border-emerald-600 focus:outline-none transition-all placeholder:text-slate-300"
            />
          </div>

          {/* Quick presets for cost */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-xs text-slate-400 mr-1">Exemplos rápidos:</span>
            {QUICK_COST_PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setInputState((prev) => ({ ...prev, costPrice: val }))}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all cursor-pointer ${
                  inputState.costPrice === val
                    ? 'bg-slate-900 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                R$ {val}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Margem de Lucro Alvo (%) */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">2</span>
              <span>Margem de Lucro Desejada (%)</span>
            </label>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
              Sobre Preço Final
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {PRESET_MARGINS.map((margin) => {
              const isSelected = inputState.targetMargin === margin;
              const is65 = margin === 65;
              return (
                <button
                  key={margin}
                  type="button"
                  onClick={() => handleMarginSelect(margin)}
                  className={`relative py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm font-bold scale-[1.02]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                  }`}
                >
                  <div className="text-base font-extrabold">{margin}%</div>
                  {is65 && (
                    <span
                      className={`text-[9px] uppercase font-bold tracking-wider block ${
                        isSelected ? 'text-emerald-100' : 'text-emerald-600'
                      }`}
                    >
                      Solicitado
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Custom margin slider/input */}
          <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
            <Percent className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <input
              type="range"
              min="5"
              max="95"
              step="1"
              value={inputState.targetMargin}
              onChange={(e) => setInputState((prev) => ({ ...prev, targetMargin: parseFloat(e.target.value) || 65 }))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex items-center gap-1 min-w-[70px] text-right font-bold text-slate-900 text-sm">
              <input
                type="number"
                min="1"
                max="99"
                value={inputState.targetMargin}
                onChange={(e) =>
                  setInputState((prev) => ({
                    ...prev,
                    targetMargin: Math.min(99, Math.max(1, parseFloat(e.target.value) || 0)),
                  }))
                }
                className="w-12 text-center py-1 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-emerald-600"
              />
              <span>%</span>
            </div>
          </div>
        </div>

        {/* Advanced Options (Custos adicionais, frete, impostos) */}
        <div className="border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="w-full flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-slate-900 py-1.5 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <span>Custos Extras & Taxas de Cartão/Marketplace (Opcional)</span>
              {(inputState.extraCosts > 0 || inputState.feePercentage > 0) && (
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              )}
            </div>
            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showAdvanced && (
            <div className="mt-3 p-4 bg-slate-50/80 rounded-xl border border-slate-200/70 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in duration-200">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">
                  Custos Fixos Extras (Frete, Embalagem, etc.)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-xs text-slate-400 font-bold">
                    R$
                  </span>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    placeholder="0,00"
                    value={inputState.extraCosts === 0 ? '' : inputState.extraCosts}
                    onChange={(e) =>
                      setInputState((prev) => ({
                        ...prev,
                        extraCosts: Math.max(0, parseFloat(e.target.value) || 0),
                      }))
                    }
                    className="w-full pl-8 pr-3 py-1.5 text-sm font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">
                  Taxas em Percentual (Cartão, Shopee, Impostos)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-xs text-slate-400 font-bold">
                    %
                  </span>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    max="80"
                    placeholder="0"
                    value={inputState.feePercentage === 0 ? '' : inputState.feePercentage}
                    onChange={(e) =>
                      setInputState((prev) => ({
                        ...prev,
                        feePercentage: Math.max(0, parseFloat(e.target.value) || 0),
                      }))
                    }
                    className="w-full pl-3 pr-8 py-1.5 text-sm font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Step 3: RESULT HIGHLIGHT BOX */}
        <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 rounded-2xl p-6 text-white shadow-lg space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-300">
                Resultado do Cálculo ({inputState.targetMargin}% Margem)
              </span>
            </div>

            <button
              onClick={handleCopyPrice}
              disabled={result.sellingPrice <= 0}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-800/60 hover:bg-emerald-700 text-emerald-100 text-xs font-semibold border border-emerald-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Preço</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-emerald-200 font-medium">Preço de Venda Recomendado</span>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">
              {formatBRL(result.sellingPrice)}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-emerald-950/60 border border-emerald-800/80 p-3 rounded-xl">
              <span className="text-[11px] text-emerald-300/80 block font-medium">Lucro Bruto em R$</span>
              <span className="text-lg font-bold text-white block">{formatBRL(result.grossProfit)}</span>
              <span className="text-[10px] text-emerald-400 font-semibold">{result.effectiveMargin.toFixed(1)}% do preço final</span>
            </div>

            <div className="bg-emerald-950/60 border border-emerald-800/80 p-3 rounded-xl">
              <span className="text-[11px] text-emerald-300/80 block font-medium">Custo Total Pago</span>
              <span className="text-lg font-bold text-white block">{formatBRL(result.totalCosts)}</span>
              <span className="text-[10px] text-slate-300">
                {result.sellingPrice > 0 ? `${((result.totalCosts / result.sellingPrice) * 100).toFixed(1)}% do preço` : 'Custo do produto'}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 bg-emerald-950/60 border border-emerald-800/80 p-3 rounded-xl">
              <span className="text-[11px] text-emerald-300/80 block font-medium">Markup sobre Custo</span>
              <span className="text-lg font-bold text-emerald-300 block">+{result.markupPercentage.toFixed(1)}%</span>
              <span className="text-[10px] text-emerald-400 font-semibold">Multiplicador x{(1 + result.markupPercentage/100).toFixed(2)}</span>
            </div>
          </div>

          {/* Form to save product to history list */}
          <form onSubmit={handleSave} className="pt-3 border-t border-emerald-800/60 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" />
              <input
                type="text"
                placeholder="Nome do produto (ex: Camiseta, Fone Bluetooth...)"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-emerald-950/80 text-white placeholder:text-emerald-400/60 text-xs rounded-xl border border-emerald-700/80 focus:outline-none focus:border-emerald-400"
              />
            </div>
            <button
              type="submit"
              disabled={result.sellingPrice <= 0}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Salvar na Lista</span>
            </button>
          </form>

          {savedSuccess && (
            <div className="text-xs text-emerald-300 bg-emerald-800/80 border border-emerald-600 px-3 py-1.5 rounded-lg text-center animate-in fade-in duration-150">
              ✓ Produto salvo na sua lista de precificação!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
