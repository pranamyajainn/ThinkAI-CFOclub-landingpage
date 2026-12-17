import { Poll } from "@/types/poll";

export const pollAIBudgetLine: Poll = {
  id: "ai-budget-line-2027",
  editionNumber: 13, // Poll #13 on the site, counted by publish date
  question: "Does your 2027 budget have its own line for AI costs?",
  context: "Cast your vote below to benchmark your organization against your peers in the CFO AI Hub community.",
  category: "FP&A Automation",
  status: "active",
  publishedAt: "2026-12-17",
  closingDate: "2027-01-14",
  keyTakeawayInsight: "Voting is open — results will be benchmarked and published in an upcoming CFO AI Hub executive briefing.",
  tags: ["AI Budget", "2027 Planning", "AI Spend", "Executive Poll"],
  // New poll, no baseline: every count starts at zero and is built entirely
  // from votes cast on the site. See src/lib/pollVotes.ts — Firestore seeds
  // `pollVotes/{id}` from these numbers on first access.
  // Option order matters: newsletter links use ?a=1..4 to pre-select an answer.
  totalVotes: 0,
  options: [
    { id: "yes-separate-ai-line", label: "Yes, a separate AI line", votes: 0 },
    { id: "inside-it-or-software", label: "It sits inside IT or software", votes: 0 },
    { id: "not-yet-planning-one", label: "Not yet, but we're planning one", votes: 0 },
    { id: "no", label: "No", votes: 0 },
  ],
};
