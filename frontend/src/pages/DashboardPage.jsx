import { TopBar, StatCard, StatusBadge } from "../components/UI";//code reusability ke liye common UI components bana liye hai ji se ki ak alag input file ban kar import kiye hai.

export default function DashboardPage({ users, setCurrentPage, setSelectedUser }) {
  const active   = users.filter(u => u.status === "Active").length;// yaha par filtering function used kiye hai ji se ak ak user ko ham log filter kar sakte hai ki wo active hai ki nhi hai, same inactive ke liye next line used kaye hai.
  const inactive = users.filter(u => u.status === "Inactive").length;

  return (
    <div>
      <TopBar title="Dashboard" />
      <div className="p-7 space-y-7">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Users"    value={users.length} colorClass="bg-indigo-50 text-indigo-700 border-indigo-200 border" />
          <StatCard label="Active Users"   value={active}       colorClass="bg-green-50  text-green-700  border-green-200  border" />
          <StatCard label="Inactive Users" value={inactive}     colorClass="bg-red-50    text-red-700    border-red-200    border" />
        </div>

        {/* Recent Users Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-700">Recent Users</h2>
            <button
              onClick={() => setCurrentPage("viewUser")}
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              View all →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
                <tr>
                  {["Name", "Role", "Email", "Join Date", "Status"].map(h => (
                    <th key={h} className="px-5 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.slice(0, 5).map(u => (
                  <tr
                    key={u.id}
                    onClick={() => { setSelectedUser(u); setCurrentPage("userDetail"); }}//
                    className="hover:bg-indigo-50 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3 font-medium text-slate-800">{u.name}</td>
                    <td className="px-5 py-3 text-slate-600">{u.role}</td>
                    <td className="px-5 py-3 text-slate-600">{u.email}</td>
                    <td className="px-5 py-3 text-slate-600">{u.joinDate}</td>
                    <td className="px-5 py-3"><StatusBadge status={u.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
