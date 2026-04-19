import Link from "next/link";
import { Button } from "dynui";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center p-24 text-center">
      <h1 className="text-6xl font-extrabold tracking-tight mb-6">
        Build faster with <span className="text-primary">dynui</span>
      </h1>
      <p className="text-xl text-gray-500 max-w-[600px] mb-10">
        A professional React component library with Tailwind CSS support.
        Beautifully designed, accessible, and ready for production.
      </p>
      <div className="flex gap-4">
        <Link href="/docs/getting-started">
          <Button variant="primary" size="large">Get Started</Button>
        </Link>
        <Link href="https://github.com" target="_blank">
          <Button size="large">GitHub</Button>
        </Link>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl text-left">
        <div className="p-6 border rounded-xl">
          <h3 className="text-lg font-bold mb-2">Tailwind Powered</h3>
          <p className="text-gray-500 text-sm">Full control over your components styling using Tailwind utility classes.</p>
        </div>
        <div className="p-6 border rounded-xl">
          <h3 className="text-lg font-bold mb-2">Type Safe</h3>
          <p className="text-gray-500 text-sm">Strict TypeScript definitions for every component and prop.</p>
        </div>
        <div className="p-6 border rounded-xl">
          <h3 className="text-lg font-bold mb-2">Production Ready</h3>
          <p className="text-gray-500 text-sm">Optimized for performance, accessibility, and tree-shaking.</p>
        </div>
      </div>
    </main>
  );
}
