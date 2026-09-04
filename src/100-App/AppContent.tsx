import React, { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { FiMenu as MenuIcon, FiX as CloseIcon } from 'react-icons/fi';
import { makeDisplayText } from '../0-Assets/field-sync/input-config-sync/inputField';
import Dashboard from '../10-Dashboard/Dashboard';
import UserEditPage from '../11-Models/UserEditPage';
import { getDefaultImage, ImageDefaultEnum, ImageWidget, ProfileImage } from '../2-Widgets/ImageWidgets';
import PROFILE_ICON from '../0-Assets/icons/profile-icon-blue.png';
import PROFILE_ICON_ACTIVE from '../0-Assets/icons/profile-icon-white.png';
import DASHBOARD_ICON from '../0-Assets/brand/logo-icon.png';

import './App.scss';

const PROFILE_ROUTE = '/portal/edit/profile/1';

const AppContent = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => setIsMobileMenuOpen(false), [location.pathname]);

    const menuPages = [
        { label: 'Dashboard', route: '/portal/dashboard', activeIcon: DASHBOARD_ICON, inactiveIcon: DASHBOARD_ICON },
        { label: 'Edit Profile', route: PROFILE_ROUTE, activeIcon: PROFILE_ICON_ACTIVE, inactiveIcon: PROFILE_ICON },
    ];

    return (
        <div id='app'>
            <div id='app-navigation'>
                <button
                    id='mobile-menu-bar'
                    type='button'
                    aria-label='Menu'
                    aria-expanded={isMobileMenuOpen}
                >
                    <ImageWidget className='mobile-logo' defaultImage={ImageDefaultEnum.LOGO} />
                    <span id='menu-close-button' onClick={() => setIsMobileMenuOpen(prev => !prev)}>
                        {isMobileMenuOpen
                            ? <CloseIcon className='mobile-menu-icon' />
                            : <ProfileImage defaultSrc={PROFILE_ICON_ACTIVE} />
                        }
                    </span>
                </button>

                {isMobileMenuOpen && (
                    <>
                        <div id='absolute-wrapper' onClick={() => setIsMobileMenuOpen(false)} />
                        <div id='profile-menu'>
                            {menuPages.map((page) => (
                                <NavLink key={page.route} to={page.route} className={({ isActive }) => `${isActive ? 'active ' : ''}page`} onClick={() => setIsMobileMenuOpen(false)}>
                                    {({ isActive }) => (
                                        <>
                                            <img className={`page-icon active-icon ${isActive ? '' : 'hide'}`} src={page.activeIcon} alt='' />
                                            <img className={`page-icon inactive-icon ${isActive ? 'hide' : ''}`} src={page.inactiveIcon} alt='' />
                                            <label className='page-label'>{page.label}</label>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </>
                )}

                <Link to='/portal/dashboard' style={{ textDecoration: 'none' }}>
                    <div id='logo-box' className='page'>
                        <ImageWidget defaultImage={ImageDefaultEnum.LOGO} />
                        <h1>Encouraging Prayer</h1>
                    </div>
                </Link>

                <div id='app-menu'>
                    {menuPages.map((page) => (
                        <NavLink key={page.route} to={page.route} className={({ isActive }) => `${isActive ? 'active ' : ''}page`}>
                            {({ isActive }) => (
                                <>
                                    <img className={`page-icon active-icon ${isActive ? '' : 'hide'}`} src={page.activeIcon} alt='' />
                                    <img className={`page-icon inactive-icon ${isActive ? 'hide' : ''}`} src={page.inactiveIcon} alt='' />
                                    <label className='page-label'>{page.label}</label>
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                <section id='profile-box' className='page' onClick={() => navigate(PROFILE_ROUTE)}>
                    <ProfileImage className='page-icon active-icon' defaultSrc={PROFILE_ICON_ACTIVE} />
                    <ProfileImage className='page-icon inactive-icon' defaultSrc={PROFILE_ICON} />
                    <section id='profile-box-vertical'>
                        <h2>Display Name</h2>
                    </section>
                </section>
            </div>

            <div id='app-content'>
                <Routes>
                    <Route path='/' element={<Navigate to='/dashboard' />} />
                    <Route path='/dashboard/*' element={<Dashboard />} />
                    <Route path='/edit/profile' element={<Navigate to='/edit/profile/1' replace />} />
                    <Route path='/edit/profile/1' element={<UserEditPage />} />
                    <Route path='*' element={<div>404 Page Not Found</div>} />
                </Routes>
            </div>
        </div>
    );
};

export default AppContent;
