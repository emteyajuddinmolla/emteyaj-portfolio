import type { ProcessStep, Principle } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "A short conversation about your goals, audience and what success looks like. I ask the questions that shape the rest of the project.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We agree on features, scope, content needs and the technical direction before any code is written.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "I map the pages and user flows, then establish a clean visual system that fits your brand and works on every screen.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Frontend, backend, database and integrations are built in short, reviewable milestones so you can see progress early.",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Functionality, responsive layouts, accessibility and edge cases are checked, along with a production build.",
  },
  {
    number: "06",
    title: "Deployment",
    description:
      "The application goes live on the hosting platform, with environment variables, domain and HTTPS configured.",
  },
  {
    number: "07",
    title: "Support",
    description:
      "After launch I'm available for fixes, improvements and ongoing maintenance as agreed.",
  },
];

/**
 * Shown on the About page. Keep these honest and specific to how you work.
 */
export const philosophyPrinciples: Principle[] = [
  {
    title: "Clarity over cleverness",
    description:
      "I write code that the next developer — or future you — can read and change without fear. Simple, well-named pieces beat clever abstractions.",
  },
  {
    title: "Design and engineering together",
    description:
      "Interface decisions and data decisions affect each other. I work on both sides so the product feels coherent rather than assembled from parts.",
  },
  {
    title: "No surprises",
    description:
      "Regular updates, honest estimates and early flagging when something changes. You should never have to wonder where a project stands.",
  },
];

/**
 * Shown in place of testimonials until genuine client testimonials exist.
 * Do not add reviews, names or logos that are not real.
 */
export const workingPrinciples: Principle[] = [
  {
    title: "Clear communication",
    description:
      "You'll know what's happening, what's next and what I need from you — in plain language, without jargon.",
  },
  {
    title: "Honest scoping",
    description:
      "If something isn't worth building, I'll say so. You get a realistic plan and a clear scope before work begins.",
  },
  {
    title: "Code you can keep",
    description:
      "Clean, typed, documented code in a repository you own, so your project stays maintainable long after launch.",
  },
];
