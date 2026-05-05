import { Product } from '@/lib/content';
import { Check, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

interface ComparisonTableProps {
  products: Product[];
}

export default function ComparisonTable({ products }: ComparisonTableProps) {
  if (products.length === 0) return null;

  // Prendi tutte le chiavi delle specifiche uniche
  const specKeys = Array.from(
    new Set(products.flatMap((p) => Object.keys(p.specs)))
  );

  return (
    <div className="my-8 overflow-hidden rounded-2xl border shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white text-left">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="p-4 text-sm font-bold text-slate-900">Caratteristiche</th>
              {products.map((product) => (
                <th key={product.id} className="min-w-[200px] p-4 text-center">
                  <div className="relative mx-auto mb-2 h-24 w-24 overflow-hidden rounded-lg">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-sm font-bold text-slate-900">{product.name}</div>
                  <div className="text-xs font-medium text-blue-600">€{product.price}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specKeys.map((key) => (
              <tr key={key} className="border-b last:border-0">
                <td className="bg-slate-50 p-4 text-sm font-bold capitalize text-slate-700">{key}</td>
                {products.map((product) => (
                  <td key={product.id} className="p-4 text-center text-sm text-slate-600">
                    {product.specs[key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-slate-50/50">
              <td className="p-4 text-sm font-bold text-slate-900">Azioni</td>
              {products.map((product) => (
                <td key={product.id} className="p-4 text-center">
                  <a
                    href={product.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Vedi su Amazon
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
