import { Poll } from "@/types/poll";

export const pollAIAgentSpendVisibility: Poll = {
  id: "ai-agent-spend-visibility-2026",
  editionNumber: 12, // Poll #12 on the site, counted by publish date
  question: "Can your company see what its AI agents are spending?",
  context: "Cast your vote below to benchmark your organization against your peers in the CFO AI Hub community.",
  category: "Risk & Governance",
  status: "active",
  publishedAt: "2026-12-10",
  closingDate: "2027-01-07",
  keyTakeawayInsight: "Voting is open — results will be benchmarked and published in an upcoming CFO AI Hub executive briefing.",
  tags: ["AI Agents", "AI Spend", "Cost Control", "Executive Poll"],
  // New poll, no baseline: every count starts at zero and is built entirely
  // from votes cast on the site. See src/lib/pollVotes.ts — Firestore seeds
  // `pollVotes/{id}` from these numbers on first access.
  // Option order matters: newsletter links use ?a=1..4 to pre-select an answer.
  totalVotes: 0,
  options: [
    { id: "yes-all-of-it", label: "Yes, all of it", votes: 0 },
    { id: "most-of-it", label: "Most of it", votes: 0 },
    { id: "very-little", label: "Very little", votes: 0 },
    { id: "no-ai-agents-yet", label: "We don't use AI agents yet", votes: 0 },
  ],
};
