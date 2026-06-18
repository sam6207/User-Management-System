import { useState } from "react";
import { TopBar } from "../components/UI";

export default function UpdateUserPage({ users, setUsers, selectedUser, setSelectedUser, setCurrentPage }) {
  const [form, setForm] = useState(selectedUser ? { ...selectedUser } : null);//form state selected user ki copy se initialize ki gayi hai taki editing ke dauran original object directly modify na ho. 

  // Agar koi user select nahi hai
  if (!form) return (
    <div>
      <TopBar title="Update User" />
      <div className="p-7">
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
          <p className="mb-3 font-medium">No user selected. View Users mein jaake Edit click karo.</p>
          <button onClick={() => setCurrentPage("viewUser")} className="text-indigo-600 underline text-sm">
            Go to View Users
            <p>go to view user par click karne par view user page open hoga</p>
          </button>
        </div>
      </div>
    </div>
  );

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }));//object ka concept used kiye hai key value pair.

  const handleSave = () => {
    setUsers(users.map(u => u.id === form.id ? { ...form } : u));//user ka array update ho raha hai .map ka used kiye hai taki wo har user par loop chalayega. u.id === form.id check karega ki current user wahi hai ki nhi, ...form updateed user ko turant update kar dega.
    setSelectedUser(form);
    setCurrentPage("viewUser");// save hone ke baad view user page open hoga. 
  };

  const inputClass = "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400";// same tailwind classes baar-baar na likhe us ke liye ham log css class ko variable me store kiye hai.

  return (
    <div>
      <TopBar title="Update User" />
      <div className="p-7 max-w-2xl">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
          <p className="text-sm text-slate-500 mb-1">
            Editing: <span className="font-semibold text-slate-700">{form.name}</span>
          </p>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input type="text" value={form.name} onChange={e => setField("name", e.target.value)} className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select value={form.role} onChange={e => setField("role", e.target.value)} className={inputClass}> {/* current role selected hoga*/}
              <option>Admin</option>
              <option>Editor</option>
              <option>Viewer</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input type="email" value={form.email} onChange={e => setField("email", e.target.value)} className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select value={form.status} onChange={e => setField("status", e.target.value)} className={inputClass}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Join Date</label>
              <input type="date" value={form.joinDate} onChange={e => setField("joinDate", e.target.value)} className={inputClass} />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={handleSave} className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors">
              Save Changes
            </button>
            <button onClick={() => setCurrentPage("viewUser")} className="flex-1 border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold py-2.5 rounded-lg text-sm transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
