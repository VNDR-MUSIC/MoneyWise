
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { knowledgebaseData, type KBCategory, type KBArticle } from '@/lib/knowledgebase-data';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const paths: { categorySlug: string; articleSlug: string }[] = [];
  knowledgebaseData.forEach((category) => {
    category.articles.forEach((article) => {
      paths.push({
        categorySlug: category.slug,
        articleSlug: article.slug,
      });
    });
  });
  return paths;
}

function getArticle(categorySlug: string, articleSlug: string): { category: KBCategory; article: KBArticle } | null {
  const category = knowledgebaseData.find((c) => c.slug === categorySlug);
  if (!category) {
    return null;
  }

  const article = category.articles.find((a) => a.slug === articleSlug);
  if (!article) {
    return null;
  }

  return { category, article };
}

export default function KBArticlePage({ params }: { params: { categorySlug: string; articleSlug: string } }) {
  const data = getArticle(params.categorySlug, params.articleSlug);

  if (!data) {
    notFound();
  }

  const { category, article } = data;

  return (
    <div className="bg-secondary/30 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
            <div className="mb-8">
                <div className="flex items-center text-sm text-muted-foreground">
                    <Link href="/kb" className="hover:text-primary">Knowledgebase</Link>
                    <ChevronRight className="h-4 w-4 mx-1" />
                    <Link href={`/kb/${category.slug}`} className="hover:text-primary">{category.title}</Link>
                    <ChevronRight className="h-4 w-4 mx-1" />
                    <span className="truncate">{article.title}</span>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-extrabold tracking-tight">{article.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
                </CardHeader>
                <CardContent>
                    <div
                        className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-p:leading-relaxed prose-ul:list-disc prose-ul:pl-6 prose-li:mb-2 prose-a:text-primary"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </CardContent>
            </Card>

            <div className="mt-12 text-center">
                <Link href={`/kb/${category.slug}`} className="text-primary font-semibold hover:underline">
                    &larr; Back to {category.title}
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
}
