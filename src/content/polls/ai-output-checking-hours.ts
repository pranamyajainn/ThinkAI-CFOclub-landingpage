import { Poll } from "@/types/poll";

export const pollAIOutputCheckingHours: Poll = {
  id: "ai-output-checking-hours-2026",
  editionNumber: 1,
  question: "How many hours a week does your team spend checking AI output?",
  context: "Cast your vote below to benchmark your organization against your peers in the CFO AI Hub community.",
  category: "Risk & Governance",
  status: "active",
  publishedAt: "2026-12-03",
  closingDate: "2026-12-31",
  keyTakeawayInsight: "Voting is open — results will be benchmarked and published in an upcoming CFO AI Hub executive briefing.",
  tags: ["AI Review", "Human in the Loop", "Finance Controls", "Executive Poll"],
  // New poll, no baseline: every count starts at zero and is built entirely
  // from votes cast on the site. See src/lib/pollVotes.ts — Firestore seeds
  // `pollVotes/{id}` from these numbers on first access.
  // Option order matters: newsletter links use ?a=1..4 to pre-select an answer.
  totalVotes: 0,
  options: [
    { id: "no-ai-in-finance-yet", label: "We don't use AI in finance yet", votes: 0 },
    { id: "under-2-hours", label: "Under 2 hours", votes: 0 },
    { id: "2-to-10-hours", label: "2 to 10 hours", votes: 0 },
    { id: "more-than-10-hours", label: "More than 10 hours", votes: 0 },
  ],
};
