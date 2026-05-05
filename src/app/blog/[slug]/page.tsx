import { notFound } from 'next/navigation';
import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getArticleBySlug, getProductsByIds } from '@/lib/content';
import { formatDate } from '@/lib/utils';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ProductCard from '@/components/products/ProductCard';
import ComparisonTable from '@/components/products/ComparisonTable';
import { Calendar, Tag, User } from 'lucide-react';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      images: [{ url: article.image }],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedProducts = getProductsByIds(article.productIds);

  return (
    <article className="container mx-auto px-4 py-12 md:px-6">
      <Breadcrumbs
        items={[
          { label: 'Blog', href: '/blog' },
          { label: article.title, href: `/blog/${slug}` },
        ]}
      />

      <header className="mx-auto max-w-4xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-600">
          <Tag className="h-4 w-4" />
          {article.category}
        </div>
        <h1 className="mb-6 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
          {article.title}
        </h1>
        <div className="mb-10 flex items-center justify-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Redazione StudentTech</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(article.date)}</span>
          </div>
        </div>
      </header>

      <div className="relative mb-12 aspect-video w-full overflow-hidden rounded-3xl border shadow-lg">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="prose prose-slate max-w-none prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-p:text-lg prose-p:leading-relaxed text-slate-700">
          <MDXRemote source={article.content} />
        </div>

        {/* Dynamic Products Section */}
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-bold text-slate-900">I Prodotti Consigliati</h2>

          {/* Comparison Table for the listed products */}
          <ComparisonTable products={relatedProducts} />

          {relatedProducts.map((product) => (
            <div key={product.id} className="scroll-mt-24" id={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-slate-100 p-8">
          <h3 className="mb-4 text-xl font-bold">Conclusioni</h3>
          <p className="text-slate-600">
            Speriamo che questa guida ti sia stata utile per orientarti nella scelta del tuo prossimo dispositivo.
            Ricorda che la scelta migliore dipende sempre dalle tue specifiche esigenze accademiche e dal tuo budget.
            Buono studio!
          </p>
        </div>
      </div>

      {/* Schema.org for Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": article.title,
            "image": [article.image],
            "datePublished": article.date,
            "author": [{
                "@type": "Person",
                "name": "Redazione StudentTech"
            }]
          })
        }}
      />
    </article>
  );
}
