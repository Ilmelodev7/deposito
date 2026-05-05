import Link from 'next/link';
import Image from 'next/image';
import { ArticleData } from '@/lib/content';
import { formatDate } from '@/lib/utils';
import { Calendar, Tag } from 'lucide-react';

interface ArticleCardProps {
  article: ArticleData;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <article className="overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-md">
        <div className="relative h-56 w-full">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute left-4 top-4">
            <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
              {article.category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="mb-3 flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(article.date)}
            </div>
          </div>
          <h3 className="mb-3 text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {article.title}
          </h3>
          <p className="line-clamp-2 text-sm text-slate-600">
            {article.description}
          </p>
        </div>
      </article>
    </Link>
  );
}
