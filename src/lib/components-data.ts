import type { LucideIcon } from "lucide-react";
import { Button, CreditCard } from "lucide-react";
import PrimaryButton from "@/components/showcase/primary-button";
import GradientButton from "@/components/showcase/gradient-button";
import OutlineButton from "@/components/showcase/outline-button";
import SimpleCard from "@/components/showcase/simple-card";

export type Component = {
  name: string;
  slug: string;
  description: string;
  tags: string[];
  preview: React.ReactNode;
  code: {
    jsx: string;
    tailwind?: string;
    css?: string;
  };
  usage: string[];
};

export type Category = {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  components: Component[];
};

export const componentsData: Category[] = [
  {
    name: "Buttons",
    slug: "buttons",
    description: "Various styles of buttons for user actions.",
    icon: Button,
    components: [
      {
        name: "Primary Button",
        slug: "primary-button",
        description: "A standard, solid-colored button for primary actions.",
        tags: ["basic", "solid"],
        preview: <PrimaryButton />,
        code: {
          jsx: `import { Button } from "@/components/ui/button";

export default function PrimaryButton() {
  return <Button>Primary Action</Button>;
}`,
        },
        usage: [
          "Import the `Button` component from \`@/components/ui/button\`.",
          "Use it in your JSX: \`<Button>Your Text</Button>\`.",
          "By default, it uses the 'default' variant which is styled as the primary button.",
        ],
      },
      {
        name: "Outline Button",
        slug: "outline-button",
        description: "A button with a border and transparent background, for secondary actions.",
        tags: ["outline", "secondary"],
        preview: <OutlineButton />,
        code: {
          jsx: `import { Button } from "@/components/ui/button";

export default function OutlineButton() {
  return <Button variant="outline">Secondary Action</Button>;
}`,
        },
        usage: [
          "Import the `Button` component from \`@/components/ui/button\`.",
          "Add the \`variant=\"outline\"\` prop to style it as an outline button.",
        ],
      },
      {
        name: "Gradient Button",
        slug: "gradient-button",
        description: "An eye-catching button with a gradient background.",
        tags: ["gradient", "animated"],
        preview: <GradientButton />,
        code: {
          jsx: `export default function GradientButton() {
  return (
    <button className="px-6 py-2 rounded-md relative inline-flex items-center justify-center overflow-hidden bg-primary text-primary-foreground font-medium transition-all duration-300 group">
      <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-accent rounded-full group-hover:-mr-4 group-hover:-mt-4">
        <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white opacity-20"></span>
      </span>
      <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-500 ease-in-out delay-200 -translate-x-full translate-y-full bg-accent rounded-2xl group-hover:mb-12 group-hover:translate-x-0"></span>
      <span className="relative w-full text-left transition-colors duration-200 ease-in-out group-hover:text-white">
        Hover Me
      </span>
    </button>
  );
}`,
          tailwind: `// In your tailwind.config.ts, make sure you have your 'primary' and 'accent' colors defined.
// The component uses these theme colors for its gradient effect.`,
        },
        usage: [
          "This is a custom button that does not use the standard \`Button\` component.",
          "Copy the JSX into your component file.",
          "Ensure your \`tailwind.config.ts\` has \`primary\` and \`accent\` colors defined in the theme for the effect to work correctly.",
        ],
      },
    ],
  },
  {
    name: "Cards",
    slug: "cards",
    description: "Containers for displaying content in a structured way.",
    icon: CreditCard,
    components: [
      {
        name: "Simple Card",
        slug: "simple-card",
        description: "A basic card with a header, content, and footer.",
        tags: ["basic", "container"],
        preview: <SimpleCard />,
        code: {
          jsx: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SimpleCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>This is a description of the card.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here. You can put any elements you want inside.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button className="ml-auto">Deploy</Button>
      </CardFooter>
    </Card>
  );
}`,
        },
        usage: [
          "Import the various Card components (\`Card\`, \`CardHeader\`, etc.) from \`@/components/ui/card\`.",
          "Assemble them as shown in the example.",
          "The Card components provide a flexible structure for your content.",
        ],
      },
    ],
  },
];

export const getCategories = () => componentsData;

export const getCategory = (slug: string) =>
  componentsData.find((category) => category.slug === slug);

export const getComponent = (categorySlug: string, componentSlug: string) =>
  getCategory(categorySlug)?.components.find(
    (component) => component.slug === componentSlug
  );
