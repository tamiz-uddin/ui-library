import React from "react";
import { Sidebar } from "@/components/Sidebar";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";

interface DocPageProps {
  params: {
    slug: string[];
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const slug = params.slug.join("/");

  let Content;
  try {
    Content = dynamic(() => import(`../../../content/${slug}.mdx`));
  } catch (e) {
    notFound();
  }

  return (
    <div className="container px-4 md:px-8">
      <div className="flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <Sidebar />
        <main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_300px]">
          <div className="mx-auto w-full min-w-0">
            <Content />
          </div>
        </main>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [
    { slug: ["introduction"] },
    { slug: ["getting-started"] },
    { slug: ["button"] },
    { slug: ["input"] },
  ];
}
