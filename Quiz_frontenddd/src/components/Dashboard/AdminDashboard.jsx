// src/components/Dashboard/AdminDashboard.jsx
import UserManagement from "../User/UserManagement";
import DepartmentManagement from "../Department/DepartmentManagement";
import CourseManagement from "../Department/CourseManagement";
const AdminDashboard = () => (
  <div>
    <h2>Admin Dashboard</h2>
    <UserManagement />
    <DepartmentManagement />
    <CourseManagement />
    {/* Add system monitoring/reporting components */}
  </div>
);
export default AdminDashboard;
