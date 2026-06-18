import { TopBar, StatusBadge } from "../components/UI";

export default function ViewUserPage({ users, setCurrentPage, setSelectedUser }) {
  return (
    <div>
      <TopBar title="View Users" />
      <div className="p-7 space-y-5">

        <div className="flex justify-end">
          <button
            onClick={() => setCurrentPage("addUser")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            + Add User
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
              <tr>
                {["#", "Name", "Role", "Email", "Join Date", "Status", "Actions"].map(h => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u, i) => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 text-slate-400">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{u.name}</td>
                  <td className="px-5 py-3 text-slate-600">{u.role}</td>
                  <td className="px-5 py-3 text-slate-600">{u.email}</td>
                  <td className="px-5 py-3 text-slate-600">{u.joinDate}</td>
                  <td className="px-5 py-3"><StatusBadge status={u.status} /></td>
                  <td className="px-5 py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => { setSelectedUser(u); setCurrentPage("userDetail"); }}
                        className="text-indigo-600 hover:underline text-xs font-medium"
                      >
                        View
                      </button>
                      <button
                        onClick={() => { setSelectedUser(u); setCurrentPage("updateUser"); }}
                        className="text-amber-600 hover:underline text-xs font-medium"
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
