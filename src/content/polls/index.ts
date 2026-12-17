import { Poll } from "@/types/poll";
import { pollAIBudgetLine } from "./ai-budget-line";
import { pollAIAgentSpendVisibility } from "./ai-agent-spend-visibility";
import { pollAIOutputCheckingHours } from "./ai-output-checking-hours";
import { pollMonthEndCloseBottleneck } from "./month-end-close-bottleneck";
import { pollAIFinanceUseCase } from "./ai-finance-use-case";
import { pollAISecurityConcern } from "./ai-security-concern";
import { pollAIROIMeasurement } from "./ai-roi-measurement";
import { pollUnwrittenWorkarounds } from "./unwritten-workarounds-finance-process";
import { pollAIFirstFinanceArea } from "./ai-first-finance-area";
import { pollGenAIScalingBarrier } from "./genai-scaling-barrier";
import { pollAIAdoptionBlocker } from "./ai-adoption-blocker";
import { pollMTDReadiness } from "./mtd-digital-links-readiness";
import { pollAIPriorityFinanceFunction } from "./ai-priority-finance-function";

/**
 * MASTER LIST OF ALL WEEKLY NEWSLETTER POLLS
 *
 * The poll shown on /polls is the most recently published active one —
 * see getActivePoll() in src/lib/polls.ts. Older polls stay reachable at
 * /polls/[pollId] and keep their live Firestore tallies.
 */
export const allPolls: Poll[] = [
  pollAIBudgetLine,
  pollAIAgentSpendVisibility,
  pollAIOutputCheckingHours,
  pollMonthEndCloseBottleneck,
  pollAIFinanceUseCase,
  pollAISecurityConcern,
  pollAIROIMeasurement,
  pollUnwrittenWorkarounds,
  pollAIFirstFinanceArea,
  pollGenAIScalingBarrier,
  pollAIPriorityFinanceFunction,
  pollAIAdoptionBlocker, // Poll ID "1"
  pollMTDReadiness,
];
