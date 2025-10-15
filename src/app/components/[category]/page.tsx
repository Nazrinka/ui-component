import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategory, getCategories, type Component } from "@/lib/components-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type CategoryPageProps = {
  params: {
    category: string;
  };
  searchParams?: {
    q?: string;
  };
};

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = getCategory(params.category);
  if (!category) {
    return { title: "Not Found" };
  }
  return {
    title: `${category.name} Components`,
    description: `Browse ${category.name} components from the UI Showcase library.`,
  };
}


export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const category = getCategory(params.category);
  const query = searchParams?.q?.toLowerCase() || "";

  if (!category) {
    notFound();
  }

  const filteredComponents = category.components.filter(
    (component) =>
      component.name.toLowerCase().includes(query) ||
      component.description.toLowerCase().includes(query) ||
      component.tags.some((tag) => tag.toLowerCase().includes(query))
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold font-headline">{category.name}</h1>
        <p className="text-lg text-muted-foreground mt-2">{category.description}</p>
      </div>

      {filteredComponents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredComponents.map((component: Component) => (
            <Link
              href={`/components/${category.slug}/${component.slug}`}
              key={component.slug}
              className="group"
            >
              <Card className="h-full transition-shadow duration-300 group-hover:shadow-xl">
                <CardHeader>
                  <CardTitle>{component.name}</CardTitle>
                  <CardDescription>{component.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center p-8 bg-muted/50 rounded-lg min-h-[150px]">
                    {component.preview}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl font-medium">No components found</p>
          <p className="text-muted-foreground mt-2">Try adjusting your search query.</p>
        </div>
      )}
    </div>
  );
}
