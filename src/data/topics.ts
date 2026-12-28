import {
  Target,
  Clock,
  Brain,
  Monitor,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";

export type TopicMeta = {
  slug: string;
  num: number;
  title: string;
  tagline: string;
  minutes: number;
  gradient: string;
  icon: LucideIcon;
};

export const COURSE = {
  university: "Dr. Babasaheb Ambedkar Technological University (DBATU), Lonere",
  programme: "B.Tech",
  branch: "Computer Technology",
  year: "Third Year (TY)",
  semester: "Semester VI",
  subject: "Human Computer Interaction",
  type: "Theory",
  unit: "Unit 1",
  unitTitle: "Introduction to Human Computer Interaction",
  duration: "6 Hours",
};

export const TOPICS: TopicMeta[] = [
  {
    slug: "course-overview",
    num: 1,
    title: "Course Objective and Overview",
    tagline: "What HCI is, why it matters, and where you meet it every day.",
    minutes: 60,
    gradient: "from-blue-500 to-cyan-500",
    icon: Target,
  },
  {
    slug: "historical-evolution",
    num: 2,
    title: "Historical Evolution of HCI",
    tagline: "From punched cards to brain-computer interfaces in 9 stages.",
    minutes: 75,
    gradient: "from-violet-500 to-blue-500",
    icon: Clock,
  },
  {
    slug: "the-human",
    num: 3,
    title: "The Human",
    tagline: "Perception, memory, attention and the limits of human users.",
    minutes: 80,
    gradient: "from-fuchsia-500 to-violet-600",
    icon: Brain,
  },
  {
    slug: "the-computer",
    num: 4,
    title: "The Computer",
    tagline: "Input, output, processing, storage and the platforms we use.",
    minutes: 70,
    gradient: "from-indigo-500 to-blue-600",
    icon: Monitor,
  },
  {
    slug: "the-interaction",
    num: 5,
    title: "The Interaction",
    tagline: "Interaction styles, feedback, affordances, usability and UX.",
    minutes: 75,
    gradient: "from-purple-500 to-indigo-500",
    icon: MessagesSquare,
  },
];

export const TOTAL_TOPICS = TOPICS.length;
export const TOTAL_MINUTES = TOPICS.reduce((a, t) => a + t.minutes, 0);

export const UNIT_OBJECTIVES = [
  "Define Human Computer Interaction and explain why it matters in software development.",
  "Trace the historical evolution of user interfaces from batch processing to brain-computer interfaces.",
  "Describe human perception, memory, attention and cognitive limitations that affect design.",
  "Identify input, output, processing, storage components and computer platforms.",
  "Explain interaction styles, feedback, affordances, signifiers, usability and user experience.",
  "Apply these ideas to evaluate everyday interfaces such as ATMs, smartphones and websites.",
];

export function getTopic(slug: string): TopicMeta | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function neighbours(slug: string) {
  const i = TOPICS.findIndex((t) => t.slug === slug);
  return {
    prev: i > 0 ? TOPICS[i - 1] : undefined,
    next: i >= 0 && i < TOPICS.length - 1 ? TOPICS[i + 1] : undefined,
  };
}
