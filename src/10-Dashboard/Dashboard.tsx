import React, { useState } from 'react';
import './dashboard.scss';

import { FiUsers as UsersIcon, FiFilter as FilterIcon, FiChevronDown as ChevronDownIcon } from 'react-icons/fi';
import { CiSearch as SearchIcon } from 'react-icons/ci';
import { SAMPLE_PROFILE_RESPONSE, EVENT_LIST, NEW_PRAYER_REQUESTS, LATEST_COMMENTS, RECOMMENDED_CONTENT, CIRCLE_CARD_ACTIONS } from '../0-Assets/sample-user-response';
import { STATISTICS_RESPONSE } from '../0-Assets/sample-statistics-response';
import formatRelativeDate from '../1-Utilities/dateFormat';
import Alert from '../2-Widgets/Alert/Alert';
import DatabaseTableUsageCard from '../2-Widgets/DatabaseTableUsageCard/DatabaseTableUsageCard';
import UserRolesCard from '../2-Widgets/UserRolesCard/UserRolesCard';
import StatisticsCard from '../2-Widgets/StatisticsCard/StatisticsCard';
import CirclesCard from '../2-Widgets/CirclesCard/CirclesCard';
import NewPrayerRequestsSection from '../2-Widgets/NewPrayerRequestsSection/NewPrayerRequestsSection';
import LatestCommentsSection from '../2-Widgets/LatestCommentsSection/LatestCommentsSection';
import RecommendedMediaSection from '../2-Widgets/RecommendedMediaSection/RecommendedMediaSection';
import WalkLevelCard from '../2-Widgets/WalkLevelCard/WalkLevelCard';
import PartnersCard from '../2-Widgets/PartnersCard/PartnersCard';
import EventsSection from '../2-Widgets/EventsSection/EventsSection';

interface CollapsibleSectionProps {
    title:string;
    className?:string;
    children:React.ReactNode;
}

const CollapsibleSection = ({ title, className = '', children }:CollapsibleSectionProps) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className={`collapsible-section ${className}${isOpen ? ' collapsible-section--open' : ''}`}>
            <button type='button' className='collapsible-toggle' aria-expanded={isOpen} onClick={() => setIsOpen(prev => !prev)}>
                <span className='collapsible-title'>{title}</span>
                <ChevronDownIcon className='collapsible-chevron' />
            </button>
            {isOpen && <div className='collapsible-content'>{children}</div>}
        </div>
    );
};

const Dashboard = () => {
    const [alertsDismissed, setAlertsDismissed] = useState<Map<number, boolean>>(new Map());

    const profile = SAMPLE_PROFILE_RESPONSE;
    const stats = STATISTICS_RESPONSE;

    const announcements = profile.circleAnnouncementList || [];
    const partners = profile.partnerList || [];
    const pendingPartners = profile.partnerPendingUserList || [];
    const circleInvites = profile.circleInviteList || [];
    const circleRequests = profile.circleRequestList || [];
    const events = EVENT_LIST;

    const roleMap = stats.userStats.roleMap || {};
    const walkLevelMap = stats.userStats.walkLevelMap || {};

    const handleAlertDismiss = (id:number) => {
        setAlertsDismissed(prev => new Map(prev).set(id, true));
    };

    return (
        <div id='dashboard-page'>
            <nav>
                <div className='left-side'>
                    <div className='icon-button user'>
                        <UsersIcon className='icon' />
                        <span className='icon-label'>User</span>
                    </div>
                    <div className='search-bar'>
                        <SearchIcon className='icon' />
                        <input type='text' placeholder='Search User, Group, Events' />
                    </div>
                </div>
                <div className='right-side'>
                    <div className='filter'>
                        <FilterIcon className='icon' />
                        <select>
                            <option value='all'>All</option>
                        </select>
                    </div>
                </div>
            </nav>

            <div className='alerts-section'>
                {!alertsDismissed.get(1) && (
                    <Alert
                        variant='error'
                        message='Your account has been reported. While under review some of the feature may be restricted'
                    />
                )}
                {!alertsDismissed.get(2) && (
                    <Alert
                        variant='info'
                        message='Please verify your email to access all features'
                        actions={[
                            {
                                label: 'Verify',
                                onClick: () => {},
                                variant: 'primary'
                            },
                            {
                                label: 'Dismiss',
                                onClick: () => handleAlertDismiss(2),
                                variant: 'danger'
                            }
                        ]}
                    />
                )}
            </div>

            <div className='dashboard-body'>
                <div className='main-content'>
                    <CollapsibleSection title='Circle Announcements'>
                        <div className='section-card'>
                            <h2 className='section-title'>Circle Announcements</h2>
                            <div className='announcements-scroll'>
                                {announcements.map((announcement, index) => (
                                    <div key={index} className='announcement-card'>
                                        <div className='announcement-header'>
                                            <div className='announcement-user'>
                                                <img className='user-avatar' src={profile.image} alt='User avatar' />
                                                <div className='user-info'>
                                                    <span className='user-name'>Ethan John</span>
                                                </div>
                                            </div>
                                            <span className='announcement-date'>{formatRelativeDate(announcement.startDate, undefined, { shortForm:false, includeHours:false, alwaysIncludeMonth:true })}</span>
                                        </div>
                                        <div className='announcement-body'>
                                            <p className='announcement-message'>{announcement.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CollapsibleSection>

                    <CollapsibleSection title='Statistics'>
                        <div className='statistics-section'>
                            <DatabaseTableUsageCard
                                title='Total User'
                                tables={new Map([
                                    ['User', stats.databaseUsageMap.user],
                                ])}
                            />

                            <DatabaseTableUsageCard
                                title='Total Prayer Request'
                                tables={new Map([
                                    ['Prayer Request', stats.databaseUsageMap.prayerRequest],
                                    ['Prayer Count', stats.databaseUsageMap.prayerCount],
                                ])}
                            />

                            <DatabaseTableUsageCard
                                title='Total Prayer Count'
                                tables={new Map([
                                    ['Circle', stats.databaseUsageMap.circle],
                                    ['Content', stats.databaseUsageMap.content],
                                ])}
                            />
                        </div>
                    </CollapsibleSection>

                    <div className='middle-section'>
                        <CollapsibleSection className='collapsible-section--walk-level' title='Walk Level'>
                            <WalkLevelCard walkLevelMap={walkLevelMap} />
                        </CollapsibleSection>
                        <CollapsibleSection className='collapsible-section--partners' title='Partners'>
                            <PartnersCard partners={partners} pendingPartners={pendingPartners} />
                        </CollapsibleSection>
                    </div>

                    <CollapsibleSection title='Events'>
                        <EventsSection events={events} avatarSrc={profile.image} />
                    </CollapsibleSection>
                </div>

                <div className='dashboard-content-secondary'>
                    <div className='secondary-top-row'>
                        <CollapsibleSection className='collapsible-section--prayer-requests' title='New Prayer Requests'>
                            <NewPrayerRequestsSection prayerRequests={NEW_PRAYER_REQUESTS} />
                        </CollapsibleSection>
                        <CollapsibleSection className='collapsible-section--latest-comments' title='Latest Comments'>
                            <LatestCommentsSection comments={LATEST_COMMENTS} />
                        </CollapsibleSection>
                    </div>
                    <CollapsibleSection title='Recommended Media'>
                        <RecommendedMediaSection contentList={RECOMMENDED_CONTENT} />
                    </CollapsibleSection>
                </div>

                <div className='sidebar'>
                    <CollapsibleSection title='Statistics Metadata'>
                        <StatisticsCard stats={stats} />
                    </CollapsibleSection>
                    <CollapsibleSection title='User Roles'>
                        <UserRolesCard roleMap={roleMap} unassignedUsers={stats.userStats.unassignedUsers ?? 0} />
                    </CollapsibleSection>
                    <CollapsibleSection title='Circles'>
                        <CirclesCard circleInvites={circleInvites} circleRequests={circleRequests} actions={CIRCLE_CARD_ACTIONS} />
                    </CollapsibleSection>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;