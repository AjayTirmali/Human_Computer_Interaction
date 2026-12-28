import { notFound } from "next/navigation";
import { getTopic, TOPICS } from "@/data/topics";
import TopicView from "@/components/TopicView";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getTopic(slug)) notFound();
  return <TopicView slug={slug} />;
}
