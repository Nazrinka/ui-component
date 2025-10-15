import { redirect } from 'next/navigation';
import { getCategories } from '@/lib/components-data';

export default function ComponentsPage() {
  const categories = getCategories();
  if (categories.length > 0) {
    redirect(`/components/${categories[0].slug}`);
  }
  
  // Fallback if no categories exist
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold">No components found.</h1>
      <p className="text-muted-foreground">Please add component categories to `src/lib/components-data.tsx`.</p>
    </div>
  );
}
