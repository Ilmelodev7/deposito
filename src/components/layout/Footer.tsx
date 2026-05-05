import Link from 'next/link';
import { Laptop } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
              <Laptop className="h-6 w-6" />
              <span className="text-slate-900">StudentTech</span>
            </Link>
            <p className="text-sm text-slate-500 max-w-xs">
              La tua guida definitiva alla tecnologia per lo studio. Recensioni, confronti e consigli per studenti moderni.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">Categorie</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/categoria/laptop" className="hover:text-blue-600">Migliori Laptop</Link></li>
              <li><Link href="/categoria/tablet" className="hover:text-blue-600">Migliori Tablet</Link></li>
              <li><Link href="/categoria/app" className="hover:text-blue-600">Migliori App</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">Risorse</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/confronta" className="hover:text-blue-600">Confronta Prodotti</Link></li>
              <li><Link href="/guida-acquisto" className="hover:text-blue-600">Guide all'acquisto</Link></li>
              <li><Link href="/offerte" className="hover:text-blue-600">Offerte Studenti</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">Legale</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link href="/affiliazione" className="hover:text-blue-600">Disclaimer Affiliazione</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} StudentTech. Tutti i diritti riservati. In qualità di Affiliato Amazon, riceviamo un guadagno dagli acquisti idonei.</p>
        </div>
      </div>
    </footer>
  );
}
