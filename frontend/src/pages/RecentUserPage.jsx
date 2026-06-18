import { TopBar, StatusBadge } from "../components/UI";

export default function RecentUserPage({ users, setCurrentPage, setSelectedUser }) {
  const recent = [...users].reverse().slice(0, 5);//pehle users array ki copy create ki , phir reverse() se latest users ko top par laye  hai aur slice() ka used kar ke  se sirf recent 5 users display kiye hai.

  return (
    <div>
      <TopBar title="Recent Users" />
      <div className="p-7">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <div className="px-5 py-4 border-b border-slate-100">
            <p className="text-sm text-slate-500">Showing the 5 most recently added users</p>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
              <tr>
                {["#", "Name", "Role", "Email", "Join Date", "Status"].map(h => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.map((u, i) => (
                <tr
                  key={u.id}
                  onClick={() => { setSelectedUser(u); setCurrentPage("userDetail"); }}
                  className="hover:bg-indigo-50 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3 text-slate-400">{i + 1}</td>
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
  );
}
