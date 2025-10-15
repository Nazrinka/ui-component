import Link from 'next/link';
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories } from '@/lib/components-data';
import { ArrowRight, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const categories = getCategories();

  return (
    <main className="flex flex-col items-center">
      <div className="w-full bg-card border-b">
        <div className="container mx-auto px-4 py-20 md:py-32 flex flex-col items-center text-center">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-lg mb-4">
             <Code className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 font-headline">UI Showcase</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
            A curated library of reusable UI components. Built with Next.js and Tailwind CSS, ready to be dropped into your projects.
          </p>
          <Link href="/components">
            <Button size="lg">
              Browse Components <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 font-headline">Component Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link href={`/components/${category.slug}`} key={category.slug}>
              <Card className="hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 h-full">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="p-3 bg-secondary rounded-md">
                      <category.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-headline">{category.name}</CardTitle>
                  </div>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
