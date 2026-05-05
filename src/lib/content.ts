import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'src/content/articles');
const productsFilePath = path.join(process.cwd(), 'src/data/products.json');

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: string;
  affiliateLink: string;
  image: string;
  description: string;
  pros: string[];
  cons: string[];
  specs: Record<string, string>;
}

export interface ArticleData {
  slug: string;
  title: string;
  date: string;
  description: string;
  category: string;
  image: string;
  productIds: string[];
  content: string;
}

export function getAllArticles(): ArticleData[] {
  if (!fs.existsSync(contentDirectory)) return [];
  const fileNames = fs.readdirSync(contentDirectory);
  const allArticlesData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '');
    const fullPath = path.join(contentDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      ...(data as Omit<ArticleData, 'slug' | 'content'>),
    };
  });

  return allArticlesData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  try {
    const fullPath = path.join(contentDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      ...(data as Omit<ArticleData, 'slug' | 'content'>),
    };
  } catch (error) {
    return null;
  }
}

export function getAllProducts(): Product[] {
  if (!fs.existsSync(productsFilePath)) return [];
  const fileContents = fs.readFileSync(productsFilePath, 'utf8');
  return JSON.parse(fileContents);
}

export function getProductById(id: string): Product | undefined {
  const products = getAllProducts();
  return products.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  const products = getAllProducts();
  return products.filter((p) => ids.includes(p.id));
}

export function getProductsByCategory(category: string): Product[] {
  const products = getAllProducts();
  return products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}
