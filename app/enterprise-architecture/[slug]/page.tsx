import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { articleRoute } from '@/lib/seo';

const route = articleRoute('enterprise-architecture', 'en');

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const article = route.find((await params).slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
