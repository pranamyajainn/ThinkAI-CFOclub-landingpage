// Claude 101 course content for /courses.
//
// To publish a video:
//   1. Upload it to the YouTube channel (https://www.youtube.com/@CFOAIHub) and add
//      its cover image: the lesson's YouTube thumbnail as a 1280x720 JPG, saved as
//        public/course-videos/claude-101-mX-vY-cover.jpg
//   2. Set `status: "live"`, `youtubeId`, `poster` and `duration` on that video.
//   Each live video gets its own page at /courses/<slug>. The slug is made from
//   the title. Once a video's link has been shared, set `slug` by hand before
//   changing its title, so the old link keeps working.
//   Files in /course-videos are cached for a year, so a changed cover image needs a new file name.
// Videos marked "coming-soon" (and modules with no live video) show blurred and locked.

export type LessonStatus = "live" | "coming-soon";

export interface CourseLesson {
  id: string;
  /** Web address of the video page: /courses/<slug> */
  slug: string;
  number: number;
  title: string;
  topics: string[];
  status: LessonStatus;
  duration?: string;
  /** YouTube video ID, e.g. "cEdz3Dy6knk" from https://youtu.be/cEdz3Dy6knk. The page plays this. */
  youtubeId?: string;
  /** Cover image shown before the video plays. */
  poster?: string;
  /** One line shown under the title. */
  summary?: string;
  /** "Task & resources" panel. The button shows only when task or readMore is set. */
  task?: string;
  /** Small muted tip shown under the task. */
  taskTip?: string;
  /** Rows of the sample table; the first row is the header. Copied as "a, b, c" per line. */
  sampleData?: string[][];
  /** Shown next to the "Sample data" heading, e.g. "USD thousands". */
  sampleDataNote?: string;
  /** File name in /public/course-files, offered as "Download Excel". */
  sampleFile?: string;
  readMore?: { title: string; url: string }[];
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  lessons: CourseLesson[];
}

export const courseName = "Claude 101";

/** Course cover, same picture as the YouTube playlist. Shown on /courses and used when the page is shared. */
export const courseCover = "/course-videos/claude-101-course-cover.jpg";

type LessonInput = Omit<CourseLesson, "id" | "number" | "status" | "slug"> &
  Partial<Pick<CourseLesson, "status" | "slug">>;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildModule(number: number, title: string, lessons: LessonInput[]): CourseModule {
  return {
    id: `module-${number}`,
    number,
    title,
    lessons: lessons.map((l, i) => ({
      status: "coming-soon",
      ...l,
      slug: l.slug ?? slugify(l.title),
      id: `m${number}-v${i + 1}`,
      number: i + 1,
    })),
  };
}

export const courseModules: CourseModule[] = [
  buildModule(1, "The basics", [
    {
      title: "Meet Claude, your new analyst",
      status: "live",
      duration: "4:30",
      youtubeId: "cEdz3Dy6knk",
      poster: "/course-videos/claude-101-m1-v1-cover.jpg",
      topics: [
        "What Claude is and who makes it",
        "The one rule: Claude drafts, you decide",
        "Which plan to start on, and the rule on company data",
        "First task: summarise a public annual report and check two numbers",
      ],
    },
    {
      title: "Your first conversation",
      summary: "Same data, same Claude, two very different answers. The difference is the brief.",
      task: "Open Claude and attach the annual report you used in Lesson 1. Write a brief that says who it is for, what data Claude has, what to do, and what to send back. Send it. Then reply twice: once to fix something, and once to change the format.",
      readMore: [
        {
          title: "Change the model, effort and thinking settings",
          url: "https://support.claude.com/en/articles/8664678-change-the-model-effort-and-extended-thinking-settings",
        },
        { title: "Upload files to Claude", url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude" },
      ],
      status: "live",
      duration: "4:31",
      youtubeId: "J-KTGpR3LZk",
      poster: "/course-videos/claude-101-m1-v2-cover.jpg",
      topics: [
        "A tour of the chat screen",
        "What a good brief contains",
        "Choosing a model and effort level",
        "Replying to improve an answer instead of starting over",
      ],
    },
    {
      title: "Claude makes things",
      summary: "Most finance work ends in a file. In this lesson, you ask Claude for the file itself.",
      task: "Copy the sample table below into Claude, or attach the Excel file. Ask for an Excel tracker with a growth formula for each region and a total row. Open the file and click two growth cells to see the formulas. Then ask for one change: add a column for each region's share of total sales. Check that the shares add up to 100%.",
      taskTip: "If Claude replies in text instead of sending a file, go to Settings, then Capabilities, and turn on Code execution and file creation.",
      sampleData: [
        ["Region", "Q2", "Q3"],
        ["North", "410", "490"],
        ["South", "380", "320"],
        ["West", "220", "260"],
        ["East", "500", "570"],
      ],
      sampleDataNote: "USD thousands",
      sampleFile: "claude101-sample-sales.xlsx",
      readMore: [
        {
          title: "Create and edit files with Claude",
          url: "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
        },
        {
          title: "What are artifacts and how do I use them?",
          url: "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
        },
        { title: "Use Research on Claude", url: "https://support.claude.com/en/articles/11088861-use-research-on-claude" },
      ],
      status: "live",
      duration: "4:23",
      youtubeId: "-opjKWmQudk",
      poster: "/course-videos/claude-101-m1-v3-cover.jpg",
      topics: [
        "Real files: Excel, Word and slides",
        "Artifacts: pages and small tools Claude builds in the chat",
        "When to use web search and when to use Research",
        "Asking for changes to a file Claude made",
      ],
    },
    {
      title: "Projects, memory and privacy",
      slug: "projects-memory-and-privacy",
      summary: "Every new chat starts from zero. A project briefs Claude once, for every chat inside it.",
      task: "Click Projects, then New project, and call it Practice. Add the annual report from Lesson 1 to the project knowledge. In the instructions, write three house rules: figures in millions, cite the page for every number, and keep answers under 150 words. Then start a chat in the project and ask for the three biggest risks. Check that Claude followed all three rules.",
      taskTip: "Use a public annual report. Company data belongs on the plan your firm has approved.",
      readMore: [
        { title: "What are projects?", url: "https://support.claude.com/en/articles/9517075-what-are-projects" },
        {
          title: "Create and manage projects",
          url: "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects",
        },
        {
          title: "How chat search and memory work",
          url: "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",
        },
        { title: "Use incognito chats", url: "https://support.claude.com/en/articles/12260368-use-incognito-chats" },
        {
          title: "Change your model improvement privacy setting",
          url: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings",
        },
      ],
      status: "live",
      duration: "4:41",
      youtubeId: "KIQNJESFHXk",
      poster: "/course-videos/claude-101-m1-v4-cover.jpg",
      topics: [
        "One project for each piece of work",
        "Adding your files and house rules once",
        "How memory works, and where its settings are",
        "Who can see your data",
      ],
    },
    {
      title: "Skills and plugins",
      slug: "skills-and-plugins",
      summary: "Finance runs on repeat. Teach Claude a monthly task once, and it does it your way every month.",
      task: "Open Settings, then Customize, then Skills. Click Add, then Create with Claude. Describe one monthly task in five sentences: the input, the format, the thresholds, the tone, and who reads it. Attach a past example with sample figures, and let Claude build the skill. Then run it once on last month's sample inputs, and compare the draft with the original.",
      taskTip: "Skills need Code execution and file creation turned on. You did this in Lesson 3: Settings, then Capabilities.",
      readMore: [
        { title: "What are skills?", url: "https://support.claude.com/en/articles/12512176-what-are-skills" },
        { title: "Use skills in Claude", url: "https://support.claude.com/en/articles/12512180-use-skills-in-claude" },
        {
          title: "Create a skill by talking to Claude",
          url: "https://support.claude.com/en/articles/12599426-how-to-create-a-skill-with-claude-through-conversation",
        },
        { title: "Use plugins in Claude", url: "https://support.claude.com/en/articles/13837440-use-plugins-in-claude" },
        {
          title: "Install the finance plugins",
          url: "https://support.claude.com/en/articles/13851150-install-financial-services-plugins",
        },
      ],
      status: "live",
      duration: "4:28",
      youtubeId: "GtDWNY8t0TU",
      poster: "/course-videos/claude-101-m1-v5-cover.jpg",
      topics: [
        "What a skill is",
        "Turning a monthly task into a skill",
        "Finance plugins",
        "Testing a skill on last month's work",
      ],
    },
    {
      title: "Connectors, and Claude in your tools",
      slug: "connectors-and-claude-in-your-tools",
      summary: "Stop copying numbers in and out of Excel. Claude can work inside the tools you already use.",
      task: "If you are on Pro or above, install Claude for Excel. Open the tracker Claude made for you in Lesson 3, and ask Claude to explain one growth formula and the cells it comes from. If you are not on a paid plan yet, attach the tracker in a normal chat and ask the same question.",
      taskTip: "No tracker yet? Make one with the Lesson 3 task first. It takes five minutes.",
      readMore: [
        {
          title: "Use connectors",
          url: "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities",
        },
        { title: "Use Claude for Excel", url: "https://support.claude.com/en/articles/12650343-use-claude-for-excel" },
        { title: "Use Claude for Word", url: "https://support.claude.com/en/articles/14465370-use-claude-for-word" },
        {
          title: "Use Claude for PowerPoint",
          url: "https://support.claude.com/en/articles/13521390-use-claude-for-powerpoint",
        },
        { title: "Use Claude for Outlook", url: "https://support.claude.com/en/articles/14855664-use-claude-for-outlook" },
        {
          title: "Work across Microsoft 365 apps",
          url: "https://support.claude.com/en/articles/13892150-work-across-microsoft-365-apps",
        },
      ],
      status: "live",
      duration: "4:40",
      youtubeId: "C-DU4wv4E8M",
      poster: "/course-videos/claude-101-m1-v6-cover.jpg",
      topics: [
        "What a connector is, and what it can reach",
        "Claude inside Excel, Word, PowerPoint and Outlook",
        "Why you connect only what you need",
        "A plan for your first week: one small task a day",
      ],
    },
  ]),
  buildModule(2, "Prompting for finance", [
    {
      title: "Why your prompts disappoint",
      topics: [
        "Why answers come back weak",
        "Where AI helps in finance, and where it does not",
        "The new-hire test for any prompt",
      ],
    },
    {
      title: "PTCF: the four-part brief",
      topics: ["Persona, Task, Context, Format", "Building a real prompt live", "Spotting the missing part"],
    },
    {
      title: "Before and after: variance commentary",
      topics: [
        "One common prompt and the five decisions it hides",
        "Rebuilding it for a board pack",
        "Basis, period, currency and threshold",
      ],
    },
    {
      title: "Prompt clinic: three near-misses",
      topics: [
        "A cash forecast prompt",
        "An overhead review prompt",
        "An accounting question prompt",
        "The one fault all three share",
      ],
    },
    {
      title: "The five-step prompting loop",
      topics: [
        "Define, Supply, Constrain, Audit, Iterate",
        "Why you should not start over",
        "Asking for the rows behind each figure",
      ],
    },
  ]),
  buildModule(3, "Real work, end to end", [
    {
      title: "Case study: the pack and the brief",
      topics: [
        "The raw workbook, untouched",
        "The prompt, mapped to the four-part brief",
        "Claude checking the data first",
      ],
    },
    {
      title: "Case study: the output, checked",
      topics: [
        "What Claude caught",
        "What stays with you",
        "A ratio that changed between two runs",
        "Tracing figures back to their cells",
      ],
    },
    {
      title: "Prompt library: analysis and forecasting",
      topics: [
        "Ready prompts for analysis and forecasting",
        "The inputs each prompt needs",
        "Swapping in your own figures",
      ],
    },
    {
      title: "Prompt library: strategy and the thought partner",
      topics: ["Board and deal work", "Covenants and policy", "Claude as your critic before you send a paper"],
    },
    {
      title: "Your role, your first task",
      topics: [
        "Three tests for a good AI task",
        "Task ideas by role",
        "Three tracks to choose from",
        "Running your first task end to end",
      ],
    },
  ]),
  buildModule(4, "Context, trust and guardrails", [
    {
      title: "What Claude actually sees",
      topics: [
        "What context means: files, figures and earlier turns",
        "Why long threads change answers",
        "Asking Claude what it is using",
      ],
    },
    {
      title: "When context goes wrong",
      topics: [
        "Four failures: poisoning, drift, distraction, clash",
        "The clue for each one",
        "Checking numbers against the source",
      ],
    },
    {
      title: "Six habits for clean context",
      topics: ["Six habits, and the words to use", "One thread for each deliverable", "When to start fresh"],
    },
    {
      title: "Trust the numbers",
      topics: [
        "Why typed numbers can wander",
        "Calculate, do not generate",
        "Recalculating figures before you use them",
      ],
    },
    {
      title: "Guardrails and the confident wrong answer",
      topics: [
        "What never goes into Claude",
        "How to catch an answer that sounds right and is wrong",
        "One monthly task, with a saved brief and an owner",
      ],
    },
  ]),
];

export function isModuleLive(mod: CourseModule): boolean {
  return mod.lessons.some((l) => l.status === "live");
}

export interface LessonRef {
  lesson: CourseLesson;
  mod: CourseModule;
}

/** Every video in course order, with its module. */
export function getAllLessons(): LessonRef[] {
  return courseModules.flatMap((mod) => mod.lessons.map((lesson) => ({ lesson, mod })));
}

export function getLiveLessons(): LessonRef[] {
  return getAllLessons().filter((x) => x.lesson.status === "live");
}

/** Only live videos have a page; locked ones return undefined. */
export function getLiveLessonBySlug(slug: string): LessonRef | undefined {
  return getLiveLessons().find((x) => x.lesson.slug === slug);
}

export function getNextLesson(id: string): LessonRef | undefined {
  const all = getAllLessons();
  const i = all.findIndex((x) => x.lesson.id === id);
  return i >= 0 ? all[i + 1] : undefined;
}

export function getPreviousLiveLesson(id: string): LessonRef | undefined {
  const all = getAllLessons();
  const i = all.findIndex((x) => x.lesson.id === id);
  for (let j = i - 1; j >= 0; j--) if (all[j].lesson.status === "live") return all[j];
  return undefined;
}

export function lessonHref(lesson: CourseLesson): string {
  return `/courses/${lesson.slug}`;
}

export { SITE_URL } from "@/lib/site";
