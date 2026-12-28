import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getTopic, TOPICS } from "@/data/topics";
import { QUESTION_BANK } from "@/data/quizzes";
import QuizRunner from "@/components/quiz/QuizRunner";

export function generateStaticParams() {
  return [...TOPICS.map((t) => ({ slug: t.slug })), { slug: "unit-test" }];
}

export default async function AssessmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (slug === "unit-test") {
    return (
      <div className="space-y-6">
        <Link href="/assessment" className="inline-flex items-center gap-1 text-sm text-violet-600 hover:underline dark:text-violet-400"><ArrowLeft size={14} /> All assessments</Link>
        <QuizRunner
          quizKey="unit-test"
          title="Unit 1 Comprehensive Test"
          description="25 randomly selected MCQs drawn from all five topics of Unit 1. Each attempt uses a new random set and order."
          pool={QUESTION_BANK}
          count={25}
        />
      </div>
    );
  }

  const topic = getTopic(slug);
  if (!topic) notFound();
  const pool = QUESTION_BANK.filter((q) => q.topic === slug);

  return (
    <div className="space-y-6">
      <Link href="/assessment" className="inline-flex items-center gap-1 text-sm text-violet-600 hover:underline dark:text-violet-400"><ArrowLeft size={14} /> All assessments</Link>
      <QuizRunner
        quizKey={slug}
        title={`Quiz: ${topic.title}`}
        description={`${pool.length} MCQs on Topic ${topic.num}. Instant feedback and an explanation for every answer.`}
        pool={pool}
        count={pool.length}
      />
    </div>
  );
}
