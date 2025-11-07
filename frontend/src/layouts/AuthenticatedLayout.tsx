import React from 'react'
import { useAuthStore } from '../store/auth'
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { MdDashboard, MdCategory, MdLogout, MdAttachMoney } from 'react-icons/md';
import { FaExchangeAlt } from 'react-icons/fa';

const AuthenticatedLayout = () => {
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
        <aside style={{
            width: '240px',
            background: '#f4f4f4',
            padding: '1.5rem',
            borderRight: '1px solid #ddd',
            display: 'flex',
            flexDirection: 'column',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '0.5rem' }}>
                <MdAttachMoney size={24} />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Finance Tracker</h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <NavLink to='/dashboard' style={({ isActive }) => linkStyle(isActive)}>
                    <span style={{ marginRight: '0.5rem' }}>
                        <MdDashboard />
                    </span>
                    Dashboard
                </NavLink>
                <NavLink to='/transactions' style={({ isActive }) => linkStyle(isActive)}>
                    <span style={{ marginRight: '0.5rem' }}>
                        <FaExchangeAlt />
                    </span>
                    Transactions
                </NavLink>
                <NavLink to='/categories' style={({ isActive }) => linkStyle(isActive)}>
                    <span style={{ marginRight: '0.5rem' }}>
                        <MdCategory />
                    </span>
                    Categories
                </NavLink>

                <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MdLogout />
                    Logout
                </button>
            </nav>
        </aside>

        <main>
            <Outlet />
        </main>
    </div>
  )
}

const linkStyle = (isActive: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
    color: isActive ? '#1a73e8' : '#333',
    fontWeight: isActive ? 'bold' : 'normal',
})

export default AuthenticatedLayout