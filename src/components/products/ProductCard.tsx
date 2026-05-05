import Image from 'next/image';
import { ExternalLink, Check, X, ShoppingCart } from 'lucide-react';
import { Product } from '@/lib/content';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-md">
      <div className="grid md:grid-cols-5">
        <div className="relative h-64 md:col-span-2 md:h-auto">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
        <div className="flex flex-col p-6 md:col-span-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{product.brand}</span>
            <span className="text-xl font-bold text-slate-900">€{product.price}</span>
          </div>
          <h3 className="mb-3 text-2xl font-bold text-slate-900">{product.name}</h3>
          <p className="mb-6 text-slate-600">{product.description}</p>

          <div className="mb-6 grid grid-cols-2 gap-4">
            <div>
              <h4 className="mb-2 text-sm font-bold text-slate-900">Pro</h4>
              <ul className="space-y-1">
                {product.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-bold text-slate-900">Contro</h4>
              <ul className="space-y-1">
                {product.cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row gap-4">
            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-700"
            >
              <ShoppingCart className="h-5 w-5" />
              Compra ora su Amazon
            </a>
            <Link
              href={`/confronta?p1=${product.id}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-bold text-slate-900 transition-colors hover:bg-slate-50"
            >
              Confronta
            </Link>
          </div>
        </div>
      </div>

      {/* Schema.org Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": [product.image],
            "description": product.description,
            "brand": {
              "@type": "Brand",
              "name": product.brand
            },
            "offers": {
              "@type": "Offer",
              "url": product.affiliateLink,
              "priceCurrency": "EUR",
              "price": product.price,
              "availability": "https://schema.org/InStock"
            }
          })
        }}
      />
    </div>
  );
}

import Link from 'next/link';
