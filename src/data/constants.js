export const AVC = {
  Alice: "#6366f1",
  Bob: "#0ea5e9",
  Carol: "#f59e0b",
  David: "#10b981",
  Eve: "#ec4899",
};

export const PROJ_COLORS = {
  Alpha: "#2563eb",
  Beta: "#d97706",
  Gamma: "#16a34a",
  Delta: "#9333ea",
};

export const PRIO_COLORS = {
  LOW: "#16a34a",
  MEDIUM: "#d97706",
  HIGH: "#c2410c",
  CRITICAL: "#dc2626",
};

export const STATUS_LABELS = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

export const PROJECTS = ["Alpha", "Beta", "Gamma", "Delta"];
export const PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
export const ASSIGNEES = ["Alice", "Bob", "Carol", "David", "Eve"];
export const STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

export const SEED_ISSUES = [
  { id: 1, title: "Login page throws 500 on empty email", description: "Server returns 500 instead of 422 validation error when email is left blank. Steps to reproduce: Navigate to /login → leave email blank → fill any password → click Submit. Expected: 422 with 'Email is required'. Actual: 500 Internal Server Error.", project: "Alpha", priority: "CRITICAL", status: "OPEN", assignee: "Alice", created_at: "2026-02-28" },
  { id: 2, title: "Dashboard filters reset on page refresh", description: "All applied filters are lost on refresh. State should persist via URL params.", project: "Beta", priority: "HIGH", status: "IN_PROGRESS", assignee: "Bob", created_at: "2026-02-27" },
  { id: 3, title: "Add CSV export for issue list", description: "Product team needs to export filtered issues as a CSV for weekly reporting.", project: "Alpha", priority: "MEDIUM", status: "OPEN", assignee: "Carol", created_at: "2026-02-26" },
  { id: 4, title: "Mobile layout broken on issue detail", description: "On screens below 480px the sidebar overlaps the main content area.", project: "Gamma", priority: "HIGH", status: "RESOLVED", assignee: "David", created_at: "2026-02-25" },
  { id: 5, title: "Add dark mode toggle to navbar", description: "Users have requested a dark/light mode toggle in the navigation.", project: "Beta", priority: "LOW", status: "OPEN", assignee: "Eve", created_at: "2026-02-24" },
  { id: 6, title: "Comment timestamps show UTC not local time", description: "All comment timestamps display UTC. Should auto-convert to user timezone.", project: "Delta", priority: "MEDIUM", status: "IN_PROGRESS", assignee: "Alice", created_at: "2026-02-23" },
  { id: 7, title: "Seed script fails on Windows path slashes", description: "data.sql uses forward slashes which break on Windows. Needs OS-agnostic paths.", project: "Gamma", priority: "HIGH", status: "CLOSED", assignee: "Bob", created_at: "2026-02-22" },
  { id: 8, title: "API returns 200 instead of 404 for missing issue", description: "GET /api/issues/9999 returns empty 200 response. Should return 404 with error.", project: "Delta", priority: "CRITICAL", status: "OPEN", assignee: "Carol", created_at: "2026-02-21" },
];

export const SEED_COMMENTS = {
  1: [
    { id: 1, author: "Bob", text: "Reproduced on Chrome 121. Looks like a null pointer in the email parser. Checking EmailValidator.java now.", time: "28 Feb · 10:30" },
    { id: 2, author: "Alice", text: "Fixed the null check. Pushing patch to staging now. Will need QA sign-off before merging to main.", time: "28 Feb · 11:15" },
    { id: 3, author: "Carol", text: "Confirmed fix on staging. Returning 422 with proper validation message. Approved for merge.", time: "28 Feb · 14:00" },
  ],
};

export function fmtId(id) {
  return `#ISS-${String(id).padStart(4, "0")}`;
}
