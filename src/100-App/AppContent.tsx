import React, { useCallback } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Dashboard from '../10-Dashboard/Dashboard';
import UserEditPage from '../11-Models/UserEditPage';
import { ImageDefaultEnum, ImageWidget, ProfileImage } from '../2-Widgets/ImageWidgets';
import ModelDetailOverlay from '../2-Widgets/ModelDetailOverlay/ModelDetailOverlay';
import { getSampleProfileListItem } from '../0-Assets/sample-user-response';
import PROFILE_ICON from '../0-Assets/icons/profile-icon-blue.png';
import PROFILE_ICON_ACTIVE from '../0-Assets/icons/profile-icon-white.png';
import DASHBOARD_ICON from '../0-Assets/brand/logo-icon.png';

import './App.scss';

const PROFILE_ROUTE = '/portal/edit/profile/1';

const AppContent = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const displayValue = new URLSearchParams(location.search).get('display');
    const displayMatch = displayValue?.match(/^profile:(\d+)$/);
    const displayUserID = displayMatch ? Number(displayMatch[1]) : undefined;
    const displayedProfile = displayUserID === undefined ? undefined : getSampleProfileListItem(displayUserID);

    const closeDisplay = useCallback(():void => {
        const params = new URLSearchParams(location.search);
        params.delete('display');
        navigate({ pathname:location.pathname, search:params.toString() }, { replace:true });
    }, [location.pathname, location.search, navigate]);

    const menuPages = [
        { label: 'Dashboard', route: '/portal/dashboard', activeIcon: DASHBOARD_ICON, inactiveIcon: DASHBOARD_ICON },
        { label: 'Edit Profile', route: PROFILE_ROUTE, activeIcon: PROFILE_ICON_ACTIVE, inactiveIcon: PROFILE_ICON },
    ];

    return (
        <div id='app'>
            <div id='app-navigation'>
                <Link to='/portal/dashboard' style={{ textDecoration: 'none' }}>
                    <div id='logo-box' className='page'>
                        <ImageWidget defaultImage={ImageDefaultEnum.LOGO} />
                        <h1>Application</h1>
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
                    <Route path='/edit/profile/:id' element={<UserEditPage />} />
                    <Route path='*' element={<div>404 Page Not Found</div>} />
                </Routes>
            </div>

            {displayedProfile &&
                <ModelDetailOverlay
                    item={displayedProfile}
                    onClose={closeDisplay}
                    onEdit={() => navigate(`/portal/edit/profile/${displayedProfile.userID}`)}
                />}
        </div>
    );
};

export default AppContent;
