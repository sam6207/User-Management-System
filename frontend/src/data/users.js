// ── Sample Users ──────────────────────────────────────────────
export const initialUsers = [
  { id: 1, name: "Aarav Sharma",  role: "Admin",  email: "aarav@example.com",  joinDate: "2026-01-10", status: "Active"   },
  { id: 2, name: "Priya Mehta",   role: "Editor", email: "priya@example.com",  joinDate: "2026-02-15", status: "Active"   },
  { id: 3, name: "Rohan Verma",   role: "Viewer", email: "rohan@example.com",  joinDate: "2026-03-20", status: "Inactive" },
  { id: 4, name: "Sneha Patel",   role: "Editor", email: "sneha@example.com",  joinDate: "2026-04-05", status: "Active"   },
  { id: 5, name: "Karan Singh",   role: "Viewer", email: "karan@example.com",  joinDate: "2026-05-12", status: "Inactive" },
  {id:6, name: "sameer shukla", role: "Admin", email: "sameer@example.com", joinDate: "2026-06-17", status: "Active"}
];

// ── Logged-in Admin (replace with real auth later) ─────────────
export const LOGGED_IN_USER = {
  name: "Sameer User",
  email: "sameer@example.com",
};