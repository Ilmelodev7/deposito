import Link from 'next/link';
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';
import ArticleCard from '@/components/blog/ArticleCard';
import { getAllArticles } from '@/lib/content';

export default function Home() {
  const articles = getAllArticles();
  const latestArticles = articles.slice(0, 3);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-600/20 px-4 py-1.5 text-sm font-bold text-blue-400 border border-blue-600/30">
              <Star className="h-4 w-4" />
              Guida Tech per Studenti 2026
            </div>
            <h1 className="mb-6 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">
              Studia in modo più <span className="text-blue-500">intelligente</span> con la tecnologia giusta.
            </h1>
            <p className="mb-10 max-w-2xl text-lg text-slate-400">
              Analizziamo i migliori laptop, tablet e software per aiutarti a dare il massimo all'università senza svuotare il portafoglio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/categoria/laptop"
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition-all hover:bg-blue-700 hover:scale-105"
              >
                Migliori Laptop 2026
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/confronta"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-4 font-bold text-white transition-all hover:bg-slate-700"
              >
                Confronta Prodotti
              </Link>
            </div>
          </div>
        </div>

        {/* Background Decorations */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"></div>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold">Recensioni Imparziali</h3>
              <p className="text-sm text-slate-500">Analizziamo pro e contro reali.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold">Aggiornamenti 2026</h3>
              <p className="text-sm text-slate-500">Dati sempre freschi per te.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <Star className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold">Affiliazione Trasparente</h3>
              <p className="text-sm text-slate-500">Supporta il nostro lavoro.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Ultimi Articoli</h2>
            <p className="mt-2 text-slate-500">Le ultime guide e consigli dal nostro blog.</p>
          </div>
          <Link href="/blog" className="hidden items-center gap-1 font-bold text-blue-600 hover:underline md:flex">
            Vedi tutto
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="rounded-3xl bg-blue-600 p-8 md:p-16 text-white text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Non sai cosa scegliere?</h2>
          <p className="mb-10 mx-auto max-w-2xl text-blue-100 text-lg">
            Utilizza il nostro strumento di confronto per mettere fianco a fianco i migliori dispositivi e trovare quello perfetto per le tue esigenze e il tuo budget.
          </p>
          <Link
            href="/confronta"
            className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 font-bold text-blue-600 transition-all hover:bg-slate-100"
          >
            Inizia il confronto ora
          </Link>
        </div>
      </section>
    </div>
  );
}
