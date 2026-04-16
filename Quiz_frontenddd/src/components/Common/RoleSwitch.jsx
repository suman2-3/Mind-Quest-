//react componenet
const RoleSwitch = ({ currentRole, onChange }) => (
  <select value={currentRole} onChange={(e) => onChange(e.target.value)}>
    <option value="admin">Admin</option>
    <option value="teacher">Teacher</option>
    <option value="student">Student</option>
  </select>
);
export default RoleSwitch;
