import { useState } from "react";
import { TopBar } from "../components/UI";

const DEFAULT_FORM = { name: "", role: "Viewer", email: "", joinDate: "", status: "Active", docType: "Image" };

export default function AddUserPage({ users, setUsers, setCurrentPage, setSelectedUser }) {
  const [form, setForm]     = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const validate = () => { // client side validation used kiye hai client ka data sahi lene ke liye. 
    const e = {};
    if (!form.name.trim())  e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.joinDate)     e.joinDate = "Join date is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();// submite button click karne par wo validation check karega agar sahi to submit
    if (Object.keys(e).length) { setErrors(e); return; }// agar error aa gya to ye function stop kar dega 

    const newUser = { id: users.length + 1, ...form };// new user create karne ke liye used kiya hua 
    setUsers([...users, newUser]);//Purane users + naya user ko add karne ke liye 
    setSelectedUser(newUser);// new user ke liye 
    setCurrentPage("userDetail");// is me user ka details open hoga 
  };

  const inputClass = (err) => //Dynamic Tailwind classes generate kar ne kiye liye used karte hai.
    `w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400 ${err ? "border-red-400" : "border-slate-300"}`;

  return (
    <div>
      <TopBar title="Add New User" />
      <div className="p-7 max-w-2xl">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              placeholder="e.g. Aarav Sharma"
              value={form.name}
              onChange={e => setField("name", e.target.value)}
              className={inputClass(errors.name)}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select value={form.role} onChange={e => setField("role", e.target.value)} className={inputClass()}>
              <option>Admin</option>
              <option>Editor</option>
              <option>Viewer</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="user@example.com"
              value={form.email}
              onChange={e => setField("email", e.target.value)}
              className={inputClass(errors.email)}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Status + Join Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select value={form.status} onChange={e => setField("status", e.target.value)} className={inputClass()}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Join Date</label>
              <input
                type="date"
                value={form.joinDate}
                onChange={e => setField("joinDate", e.target.value)}
                className={inputClass(errors.joinDate)}
              />
              {errors.joinDate && <p className="text-red-500 text-xs mt-1">{errors.joinDate}</p>}
            </div>
          </div>

          {/* Document Upload */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Upload Document</label>
            <div className="flex gap-2 mb-2">
              {["Image", "PDF", "Text"].map(t => (
                <button
                  key={t}
                  onClick={() => setField("docType", t)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                    form.docType === t
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-slate-300 text-slate-600 hover:border-indigo-400"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              type="file"
              accept={form.docType === "Image" ? "image/*" : form.docType === "PDF" ? ".pdf" : ".txt"}
              className="w-full border border-dashed border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-500 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-indigo-50 file:text-indigo-700"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button onClick={handleSubmit} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors">
              Submit
            </button>
            <button onClick={() => setCurrentPage("dashboard")} className="flex-1 border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold py-2.5 rounded-lg text-sm transition-colors">
              Cancel
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
