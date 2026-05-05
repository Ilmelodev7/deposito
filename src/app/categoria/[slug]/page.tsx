import { notFound } from 'next/navigation';
import { getAllArticles, getAllProducts } from '@/lib/content';
import ArticleCard from '@/components/blog/ArticleCard';
import ProductCard from '@/components/products/ProductCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = slug.charAt(0).toUpperCase() + slug.slice(1);
  return {
    title: `Migliori ${category} per Studenti 2026`,
    description: `Scopri la nostra selezione dei migliori ${slug} per l'università e lo studio.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const articles = getAllArticles().filter(a => a.category.toLowerCase() === slug.toLowerCase());
  const products = getAllProducts().filter(p => p.category.toLowerCase() === slug.toLowerCase());

  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  if (articles.length === 0 && products.length === 0) {
    // Permettiamo la pagina se la categoria è tra quelle previste anche se vuota
    const validCategories = ['laptop', 'tablet', 'app', 'cuffie', 'monitor', 'accessori'];
    if (!validCategories.includes(slug.toLowerCase())) {
      notFound();
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <Breadcrumbs items={[{ label: categoryName, href: `/categoria/${slug}` }]} />

      <header className="mb-12">
        <h1 className="mb-4 text-4xl font-black text-slate-900">Migliori {categoryName} per Studenti</h1>
        <p className="max-w-2xl text-lg text-slate-500">
          Le nostre guide e i prodotti consigliati nella categoria {categoryName} per aiutarti a scegliere il meglio per il tuo studio.
        </p>
      </header>

      {articles.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold">Guide e Recensioni</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {products.length > 0 && (
        <section>
          <h2 className="mb-8 text-2xl font-bold">Prodotti in Evidenza</h2>
          <div className="space-y-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {articles.length === 0 && products.length === 0 && (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-white p-16 text-center">
          <p className="text-slate-500">Stiamo preparando i migliori contenuti per questa categoria. Torna presto!</p>
        </div>
      )}
    </div>
  );
}
