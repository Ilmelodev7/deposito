import Link from 'next/link';
import { Laptop, Tablet, Smartphone, Search, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          <Laptop className="h-8 w-8" />
          <span className="tracking-tight text-slate-900">StudentTech</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/categoria/laptop" className="text-sm font-medium hover:text-blue-600 transition-colors">Laptop</Link>
          <Link href="/categoria/tablet" className="text-sm font-medium hover:text-blue-600 transition-colors">Tablet</Link>
          <Link href="/categoria/app" className="text-sm font-medium hover:text-blue-600 transition-colors">App</Link>
          <Link href="/confronta" className="text-sm font-medium hover:text-blue-600 transition-colors text-blue-600 font-semibold">Confronta</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-full">
            <Search className="h-5 w-5 text-slate-600" />
          </button>
          <button className="md:hidden p-2 hover:bg-slate-100 rounded-full">
            <Menu className="h-5 w-5 text-slate-600" />
          </button>
        </div>
      </div>
    </nav>
  );
}
