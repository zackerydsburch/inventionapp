import { NavLink } from 'react-router-dom';
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-black border-bottom border-dark px-3">
      <div className="container-fluid">
        <span className="navbar-brand fw-bold text-info">
          ⚙️ CPU Architecture Hub
        </span>
        <div className="navbar-nav ms-auto">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `nav-link px-3 ${isActive ? 'active text-white fw-semibold border-bottom border-primary' : 'text-secondary'}`
            }
          >
            Overview
          </NavLink>
          <NavLink 
            to="/background" 
            className={({ isActive }) => 
              `nav-link px-3 ${isActive ? 'active text-white fw-semibold border-bottom border-primary' : 'text-secondary'}`
            }
          >
            Milestones
          </NavLink>
          <NavLink 
            to="/usages" 
            className={({ isActive }) => 
              `nav-link px-3 ${isActive ? 'active text-white fw-semibold border-bottom border-primary' : 'text-secondary'}`
            }
          >
            Usages & Scaling
          </NavLink>
        </div>
      </div>
    </nav>
  );
}