import React, { useState } from 'react';
import {
  Package,
  Trash2,
  Download,
  Search,
  DollarSign,
  TrendingUp,
  Copy,
  Check,
} from 'lucide-react';
import { SavedProduct } from '../types';
import { formatBRL } from '../utils/calculator';

interface SavedProductsListProps {
  products: SavedProduct[];
  onDeleteProduct: (id: string) => void;
  onClearAll: () => void;
  onSelectProduct: (costPrice: number, margin: number) => void;
}

export const SavedProductsList: React.FC<SavedProductsListProps> = ({
  products,
  onDeleteProduct,
  onClearAll,
  onSelectProduct,
}) => {
  const [search, setSearch] = useState('');
  const [copiedCSV, setCopiedCSV] = useState(false);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalCost = products.reduce((acc, p) => acc + p.costPrice, 0);
  const totalRevenue = products.reduce((acc, p) => acc + p.sellingPrice, 0);
  const totalProfit = products.reduce((acc, p) => acc + p.grossProfit, 0);
  const avgMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  const handleExportCSV = () => {
    if (products.length === 0) return;
    const headers = 'Nome;Custo (R$);Preco Venda (R$);Lucro (R$);Margem (%)\n';
    const rows = products
      .map(
        (p) =>
          `"${p.name}";${p.costPrice.toFixed(2)};${p.sellingPrice.toFixed(
            2
          )};${p.grossProfit.toFixed(2)};${p.targetMargin.toFixed(1)}`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `produtos_precificados_65pct.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyTable = () => {
    if (products.length === 0) return;
    const text = products
      .map(
        (p) =>
          `${p.name}: Custo ${formatBRL(p.costPrice)} | Venda ${formatBRL(
            p.sellingPrice
          )} | Lucro ${formatBRL(p.grossProfit)} (${p.targetMargin}%)`
      )
      .join('\n');

    navigator.clipboard.writeText(text);
    setCopiedCSV(true);
    setTimeout(() => setCopiedCSV(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Lista de Produtos Salvos ({products.length})
            </h3>
            <p className="text-xs text-slate-500">
              Histórico de precificações e cálculo de portfólio completo
            </p>
          </div>
        </div>

        {products.length > 0 && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={handleCopyTable}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors cursor-pointer"
            >
              {copiedCSV ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span>Copiar</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar CSV</span>
            </button>
            <button
              onClick={onClearAll}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
              title="Limpar todos"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Portfolio Summary Card */}
      {products.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs">
          <div>
            <span className="text-slate-500 font-medium block">Total Custo Pago</span>
            <strong className="text-slate-900 text-sm font-bold block">{formatBRL(totalCost)}</strong>
          </div>
          <div>
            <span className="text-slate-500 font-medium block">Total Preço Venda</span>
            <strong className="text-emerald-700 text-sm font-bold block">{formatBRL(totalRevenue)}</strong>
          </div>
          <div>
            <span className="text-slate-500 font-medium block">Lucro Total Previsto</span>
            <strong className="text-emerald-800 text-sm font-bold block">{formatBRL(totalProfit)}</strong>
          </div>
          <div>
            <span className="text-slate-500 font-medium block">Margem Média Portfólio</span>
            <strong className="text-slate-900 text-sm font-bold block">{avgMargin.toFixed(1)}%</strong>
          </div>
        </div>
      )}

      {/* Filter search */}
      {products.length > 3 && (
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por nome do produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
          />
        </div>
      )}

      {/* Table / List */}
      {products.length === 0 ? (
        <div className="py-8 text-center text-slate-400 text-xs space-y-1">
          <Package className="w-8 h-8 mx-auto text-slate-300" />
          <p className="font-medium">Nenhum produto salvo ainda</p>
          <p className="text-slate-400">
            Digite o valor pago no produto acima e clique em &quot;Salvar na Lista&quot;
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/60">
                <th className="py-2.5 px-3">Produto</th>
                <th className="py-2.5 px-3">Custo Pago</th>
                <th className="py-2.5 px-3">Preço Venda</th>
                <th className="py-2.5 px-3">Lucro Bruto</th>
                <th className="py-2.5 px-3 text-center">Margem</th>
                <th className="py-2.5 px-3 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    <button
                      onClick={() => onSelectProduct(prod.costPrice, prod.targetMargin)}
                      className="hover:underline text-left cursor-pointer"
                      title="Clique para carregar no calculador"
                    >
                      {prod.name}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-slate-600">{formatBRL(prod.costPrice)}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-700">{formatBRL(prod.sellingPrice)}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-800">{formatBRL(prod.grossProfit)}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded-md border border-emerald-200/60 text-[11px]">
                      {prod.targetMargin}%
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => onDeleteProduct(prod.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
