import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MainCalculator } from './components/MainCalculator';
import { MarginVsMarkup } from './components/MarginVsMarkup';
import { ReverseCalculator } from './components/ReverseCalculator';
import { SavedProductsList } from './components/SavedProductsList';
import { FormulaModal } from './components/FormulaModal';
import { CalculationInput, SavedProduct } from './types';
import { calculateTargetPrice } from './utils/calculator';
import { Calculator, ArrowLeftRight, HelpCircle, Layers } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'calc_precificacao_produtos_65pct';

export default function App() {
  const [inputState, setInputState] = useState<CalculationInput>({
    costPrice: 35, // default cost price example
    targetMargin: 65, // default 65% target margin requested
    extraCosts: 0,
    feePercentage: 0,
    productName: '',
  });

  const [savedProducts, setSavedProducts] = useState<SavedProduct[]>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isFormulaOpen, setIsFormulaOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'calculator' | 'reverse'>('calculator');

  // Sync saved products to local storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(savedProducts));
    } catch (err) {
      console.error('Failed to save products to localStorage', err);
    }
  }, [savedProducts]);

  const calculationResult = calculateTargetPrice(inputState);

  const handleSaveProduct = (product: Omit<SavedProduct, 'id' | 'createdAt'>) => {
    const newProduct: SavedProduct = {
      ...product,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setSavedProducts((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setSavedProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleClearAllProducts = () => {
    if (window.confirm('Tem certeza que deseja apagar todos os produtos salvos?')) {
      setSavedProducts([]);
    }
  };

  const handleSelectSavedProduct = (costPrice: number, margin: number) => {
    setInputState((prev) => ({
      ...prev,
      costPrice,
      targetMargin: margin,
    }));
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans antialiased flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      {/* Top Header */}
      <Header
        onOpenFormula={() => setIsFormulaOpen(true)}
        targetMargin={inputState.targetMargin}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Navigation Tabs (Calculadora de Venda vs Calculadora Reversa) */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('calculator')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-200/60 border border-slate-200'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Calculadora de Preço Alvo ({inputState.targetMargin}%)</span>
            </button>

            <button
              onClick={() => setActiveTab('reverse')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'reverse'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-200/60 border border-slate-200'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Simulador Reverso de Margem</span>
            </button>
          </div>

          <button
            onClick={() => setIsFormulaOpen(true)}
            className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Ver fórmula</span>
          </button>
        </div>

        {/* Tab 1: Primary Target Price Calculator */}
        {activeTab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-6">
              <MainCalculator
                onSaveProduct={handleSaveProduct}
                result={calculationResult}
                inputState={inputState}
                setInputState={setInputState}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <MarginVsMarkup
                result={calculationResult}
                targetMargin={inputState.targetMargin}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Reverse Margin Calculator */}
        {activeTab === 'reverse' && (
          <div className="max-w-3xl mx-auto">
            <ReverseCalculator defaultCost={inputState.costPrice} />
          </div>
        )}

        {/* Saved Products List Section */}
        <section className="pt-2">
          <SavedProductsList
            products={savedProducts}
            onDeleteProduct={handleDeleteProduct}
            onClearAll={handleClearAllProducts}
            onSelectProduct={handleSelectSavedProduct}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <strong>Calculadora de Margem de Lucro</strong> — Preço de venda calculado para 65% de margem no preço final.
          </div>
          <div className="text-slate-400">
            Fórmula: Preço = Custo ÷ (1 - 0.65)
          </div>
        </div>
      </footer>

      {/* Formula Explanation Modal */}
      <FormulaModal
        isOpen={isFormulaOpen}
        onClose={() => setIsFormulaOpen(false)}
        costPrice={inputState.costPrice}
        marginPercent={inputState.targetMargin}
        sellingPrice={calculationResult.sellingPrice}
      />
    </div>
  );
}
