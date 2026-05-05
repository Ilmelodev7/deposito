'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Product } from '@/lib/content';
import ComparisonTable from '@/components/products/ComparisonTable';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { Plus, X, Search } from 'lucide-react';
import Image from 'next/image';

function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const products = await fetch('/api/products').then(res => res.json());
      setAllProducts(products);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const p1 = searchParams.get('p1');
    const p2 = searchParams.get('p2');
    const ids = [p1, p2].filter(Boolean) as string[];
    setSelectedIds(ids);
  }, [searchParams]);

  const toggleProduct = (id: string) => {
    let newIds = [...selectedIds];
    if (newIds.includes(id)) {
      newIds = newIds.filter(i => i !== id);
    } else {
      if (newIds.length >= 3) {
        alert('Puoi confrontare massimo 3 prodotti alla volta.');
        return;
      }
      newIds.push(id);
    }

    const params = new URLSearchParams();
    newIds.forEach((id, index) => params.set(`p${index + 1}`, id));
    router.push(`/confronta?${params.toString()}`);
  };

  const filteredProducts = allProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedProducts = allProducts.filter(p => selectedIds.includes(p.id));

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Sidebar Selezione */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-bold">Cerca e Aggiungi</h2>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cerca prodotto..."
                  className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="max-h-[400px] overflow-y-auto space-y-2 pr-2">
                {filteredProducts.map(product => (
                  <button
                    key={product.id}
                    onClick={() => toggleProduct(product.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-2 text-left transition-all ${
                      selectedIds.includes(product.id)
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                    <div className="flex-grow overflow-hidden">
                      <div className="truncate text-xs font-bold">{product.name}</div>
                      <div className="text-[10px] text-slate-500 capitalize">{product.category}</div>
                    </div>
                    {selectedIds.includes(product.id) ? (
                      <X className="h-4 w-4 text-blue-600" />
                    ) : (
                      <Plus className="h-4 w-4 text-slate-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Area Confronto */}
        <div className="lg:col-span-3">
          {selectedProducts.length > 0 ? (
            <ComparisonTable products={selectedProducts} />
          ) : (
            <div className="flex h-[400px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 text-center p-8">
              <div className="mb-4 rounded-full bg-slate-100 p-4">
                <Search className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Nessun prodotto selezionato</h3>
              <p className="max-w-xs text-slate-500">
                Seleziona fino a 3 prodotti dalla lista a sinistra per confrontare le loro caratteristiche tecniche e prezzi.
              </p>
            </div>
          )}
        </div>
      </div>
  );
}

export default function ComparePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <Breadcrumbs items={[{ label: 'Confronta', href: '/confronta' }]} />

      <h1 className="mb-8 text-4xl font-black text-slate-900">Confronta Prodotti</h1>

      <Suspense fallback={<div>Caricamento...</div>}>
        <CompareContent />
      </Suspense>
    </div>
  );
}
