// src/components/Layout/Sidebar.jsx
import { NavLink } from "react-router-dom";
const Sidebar = ({ role }) => (
  <nav>
    <NavLink to="/dashboard">Dashboard</NavLink>
    {role === "admin" && <NavLink to="/users">User Management</NavLink>}
    {role === "teacher" && <NavLink to="/quizzes">Quizzes</NavLink>}
    <NavLink to="/account">Account</NavLink>
  </nav>
);
export default Sidebar;
