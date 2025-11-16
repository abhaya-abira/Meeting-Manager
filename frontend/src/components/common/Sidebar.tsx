import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-64 bg-white h-screen p-4 shadow-md">
      <div className="flex items-center mb-10">
        <div className="w-8 h-8 bg-purple-600 rounded-lg mr-3"></div>
        <h1 className="text-xl font-bold">MeetingAI</h1>
      </div>
      <nav>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => `flex items-center p-3 my-1 rounded-lg ${isActive ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              <span className="mr-3">Icon</span> {/* Replace with actual icon */}
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/meetings" className={({ isActive }) => `flex items-center p-3 my-1 rounded-lg ${isActive ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              <span className="mr-3">Icon</span> {/* Replace with actual icon */}
              <span>Meetings</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/action-items" className={({ isActive }) => `flex items-center p-3 my-1 rounded-lg ${isActive ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              <span className="mr-3">Icon</span> {/* Replace with actual icon */}
              <span>Action Items</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={({ isActive }) => `flex items-center p-3 my-1 rounded-lg ${isActive ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              <span className="mr-3">Icon</span> {/* Replace with actual icon */}
              <span>Settings</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
