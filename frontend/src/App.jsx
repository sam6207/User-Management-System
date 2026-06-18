import { useState } from "react";

import { Sidebar }        from "./components/UI";
import { initialUsers }   from "./data/users";

import DashboardPage      from "./pages/DashboardPage";
import AddUserPage        from "./pages/AddUserPage";
import ViewUserPage       from "./pages/ViewUserPage";
import RecentUserPage     from "./pages/RecentUserPage";
import UpdateUserPage     from "./pages/UpdateUserPage";
import { UserDetailPage, DocumentsPage } from "./pages/OtherPages";

export default function App() {
  const [currentPage,  setCurrentPage]  = useState("dashboard");
  const [users,        setUsers]        = useState(initialUsers);
  const [selectedUser, setSelectedUser] = useState(null);

  // Shared props jo har page ko chahiye
  const nav   = { setCurrentPage };
  const sel   = { selectedUser, setSelectedUser };
  const store = { users, setUsers };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":  return <DashboardPage  {...store} {...nav} {...sel} />;
      case "addUser":    return <AddUserPage     {...store} {...nav} {...sel} />;
      case "viewUser":   return <ViewUserPage    {...store} {...nav} {...sel} />;
      case "recentUser": return <RecentUserPage  {...store} {...nav} {...sel} />;
      case "updateUser": return <UpdateUserPage  {...store} {...nav} {...sel} />;
      case "userDetail": return <UserDetailPage  user={selectedUser} {...nav} />;
      case "documents":  return <DocumentsPage />;
      default:           return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  );
}