import { LOGGED_IN_USER } from "../data/users";

// ── Status Badge ───────────────────────────────────────────────
export function StatusBadge({ status }) {
  const isActive = status === "Active";
  const colors = isActive
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-600";
  const dotColor = isActive ? "bg-green-500" : "bg-red-400";

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${colors}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotColor}`} />
      {status}
    </span>
  );
}

// ── Stat Card ──────────────────────────────────────────────────
export function StatCard({ label, value, colorClass }) {
  return (
    <div className={`rounded-xl border p-5 ${colorClass}`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm font-medium opacity-80 mt-0.5">{label}</p>
    </div>
  );
}

// ── Top Bar ────────────────────────────────────────────────────
export function TopBar({ title }) {
  const { name, email } = LOGGED_IN_USER;
  return (
    <div className="flex items-center justify-between px-7 py-4 border-b border-slate-200 bg-white">
      <h1 className="text-lg font-bold text-slate-800">{title}</h1>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
          {name[0]}
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-800 leading-tight">{name}</p>
          <p className="text-xs text-slate-400">{email}</p>
        </div>
      </div>
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard",  label: "Dashboard"    },
  { id: "addUser",    label: "Add User"     },
  { id: "viewUser",   label: "View Users"   },
  { id: "recentUser", label: "Recent Users" },
  { id: "updateUser", label: "Update User"  },
  { id: "documents",  label: "Documents"    },
];

export function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="w-56 min-h-screen bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-lg">S</div>
          <div>
            <p className="font-semibold text-sm text-slate-800 leading-tight">Sameer </p>
            <p className="text-slate-400 text-xs">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setCurrentPage(id)}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentPage === id
                ? "bg-indigo-50 text-indigo-700 font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-slate-100">
        <button
          onClick={() => alert("Logged out!")}
          className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
