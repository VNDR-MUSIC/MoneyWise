
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { knowledgebaseData, type KBCategory } from '@/lib/knowledgebase-data';
import { ArrowRight, Book, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return knowledgebaseData.map((category) => ({
    categorySlug: category.slug,
  }));
}

function getCategory(slug: string): KBCategory | undefined {
  return knowledgebaseData.find((category) => category.slug === slug);
}

export default function KBCategoryPage({ params }: { params: { categorySlug: string } }) {
  const category = getCategory(params.categorySlug);

  if (!category) {
    notFound();
  }

  return (
    <div className="bg-background py-12 md:py-20">
      <div className="container">
        <div className="mb-8">
            <div className="flex items-center text-sm text-muted-foreground">
                <Link href="/kb" className="hover:text-primary">Knowledgebase</Link>
                <ChevronRight className="h-4 w-4 mx-1" />
                <span>{category.title}</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter mt-2">{category.title}</h1>
            <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{category.description}</p>
        </div>

        <div className="grid gap-6">
            {category.articles.map((article) => (
                <Link href={`/kb/${category.slug}/${article.slug}`} key={article.slug} className="block group">
                    <Card className="transition-shadow hover:shadow-md">
                        <CardHeader>
                            <CardTitle className="text-xl group-hover:text-primary transition-colors">{article.title}</CardTitle>
                            <CardDescription className="mt-2">{article.excerpt}</CardDescription>
                        </CardHeader>
                    </Card>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
