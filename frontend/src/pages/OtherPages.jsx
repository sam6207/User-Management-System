import { TopBar, StatusBadge } from "../components/UI";

// ── User Detail Page ───────────────────────────────────────────
export function UserDetailPage({ user, setCurrentPage }) {
  if (!user) return (
    <div>
      <TopBar title="User Profile" />
      <div className="p-7 text-slate-500">
        No user selected.{" "}
        <button onClick={() => setCurrentPage("viewUser")} className="text-indigo-600 underline">
          Go back
        </button>
      </div>
    </div>
  );

  const fields = [
    ["Full Name", user.name],
    ["Role",      user.role],
    ["Email",     user.email],
    ["Join Date", user.joinDate],
  ];

  return (
    <div>
      <TopBar title="User Profile" />
      <div className="p-7 max-w-lg">

        {/* Success Banner */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-5 flex items-center gap-4 text-green-700">
          <div className="text-3xl">✅</div>
          <div>
            <p className="font-bold text-lg">User Saved Successfully!</p> {/* jab vi user vi user update karega ye edit par click karga to ye aa jayrga*/}
            <p className="text-sm opacity-80">The user profile has been created.</p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-800 mb-3">User Profile</h2>
          {fields.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
              <span className="text-sm text-slate-500 font-medium">{label}</span>
              <span className="text-sm text-slate-800 font-semibold">{value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm text-slate-500 font-medium">Status</span>
            <StatusBadge status={user.status} />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-5">
          <button onClick={() => setCurrentPage("viewUser")} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors">
            View All Users
          </button>
          <button onClick={() => setCurrentPage("addUser")} className="flex-1 border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold py-2.5 rounded-lg text-sm transition-colors">
            Add Another
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Documents Page ─────────────────────────────────────────────
export function DocumentsPage() {
  return (
    <div>
      <TopBar title="Documents" />
      <div className="p-7">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center text-slate-400">
          <p className="text-4xl mb-3">Document-Images</p>
          <p className="font-medium">No documents uploaded yet.</p>
          <p className="text-sm mt-1">Add a user with a document to see it here.</p>
          <p>Agar user apna document ko upload karega to yahi par uska sara document show karega jo backend se jab ham log conect karenge to upload hoga</p>
          <p>currently DocumentsPage placeholder state me hai. jab ham log implementation  kar ke uploaded documents karenge to yahan fetch aur display kar diya jayega.</p>
        </div>
      </div>
    </div>
  );
}

