
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { knowledgebaseData } from '@/lib/knowledgebase-data';
import { ArrowRight, Book, Search } from 'lucide-react';
import Link from 'next/link';

export default function KnowledgebasePage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="py-20 text-center bg-secondary/30">
        <div className="container">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
            Knowledgebase
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Find articles, guides, and answers to your questions about the MoneyWise platform.
          </p>
          <div className="relative mx-auto mt-8 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for articles..."
              className="w-full rounded-full bg-background py-6 pl-12 pr-4 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {knowledgebaseData.map((category) => (
              <Link href={`/kb/${category.slug}`} key={category.slug} className="block group">
                <Card className="flex flex-col text-left transition-all h-full group-hover:shadow-lg group-hover:-translate-y-1 p-6">
                  <div className="flex-shrink-0 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Book className="h-6 w-6" />
                    </div>
                  </div>
                  <CardHeader className="p-0">
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription className="mt-2">{category.description}</CardDescription>
                  </CardHeader>
                  <div className="mt-4 text-sm font-semibold text-primary flex items-center">
                    View Articles <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
