import { notFound } from "next/navigation";
import { getComponent, getCategories } from "@/lib/components-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CodeBlock from "@/components/code-block";
import { Badge } from "@/components/ui/badge";

type ComponentPageProps = {
  params: {
    category: string;
    slug: string;
  };
};

export async function generateStaticParams() {
  const categories = getCategories();
  const params: { category: string; slug: string }[] = [];

  categories.forEach((category) => {
    category.components.forEach((component) => {
      params.push({
        category: category.slug,
        slug: component.slug,
      });
    });
  });

  return params;
}

export async function generateMetadata({ params }: ComponentPageProps) {
  const component = getComponent(params.category, params.slug);
  if (!component) {
    return { title: "Not Found" };
  }
  return {
    title: component.name,
    description: component.description,
  };
}

export default function ComponentPage({ params }: ComponentPageProps) {
  const component = getComponent(params.category, params.slug);

  if (!component) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex flex-wrap items-center gap-4 mb-2">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">{component.name}</h1>
          <div className="flex gap-2">
            {component.tags.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </div>
        <p className="text-lg text-muted-foreground">{component.description}</p>
      </div>

      <Tabs defaultValue="preview" className="w-full">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-4 p-8 rounded-lg border bg-muted/30 flex items-center justify-center min-h-[300px]">
          {component.preview}
        </TabsContent>
        <TabsContent value="code" className="mt-4">
            <Tabs defaultValue="jsx" className="w-full">
                <TabsList>
                    <TabsTrigger value="jsx">JSX</TabsTrigger>
                    {component.code.tailwind && <TabsTrigger value="tailwind">Tailwind</TabsTrigger>}
                    {component.code.css && <TabsTrigger value="css">CSS</TabsTrigger>}
                </TabsList>
                <TabsContent value="jsx" className="mt-2">
                    <CodeBlock code={component.code.jsx} language="jsx" />
                </TabsContent>
                {component.code.tailwind && (
                    <TabsContent value="tailwind" className="mt-2">
                        <CodeBlock code={component.code.tailwind} language="js" />
                    </TabsContent>
                )}
                {component.code.css && (
                    <TabsContent value="css" className="mt-2">
                        <CodeBlock code={component.code.css} language="css" />
                    </TabsContent>
                )}
            </Tabs>
        </TabsContent>
        <TabsContent value="usage" className="mt-4 text-sm max-w-none bg-card p-6 rounded-lg border">
          <ul className="list-disc pl-5 space-y-2">
            {component.usage.map((step, index) => (
              <li key={index} dangerouslySetInnerHTML={{ __html: step.replace(/`([^`]+)`/g, '<code class="bg-muted text-muted-foreground font-semibold px-1 py-0.5 rounded-sm">\$1</code>') }}></li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}
