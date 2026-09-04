import React, { useState } from 'react';
import './dashboard.scss';

import { FiUsers as UsersIcon, FiFilter as FilterIcon, FiChevronDown as ChevronDownIcon } from 'react-icons/fi';
import { CiSearch as SearchIcon } from 'react-icons/ci';
import { SAMPLE_PROFILE_RESPONSE, EVENT_LIST, NEW_PRAYER_REQUESTS, LATEST_COMMENTS, RECOMMENDED_CONTENT, CIRCLE_CARD_ACTIONS, SIMPLE_ACTIONS } from '../0-Assets/sample-user-response';
import { STATISTICS_RESPONSE } from '../0-Assets/sample-statistics-response';
import { CardDisplay, SCROLL_DIRECTION } from '../1-Utilities/utilities';
import DashboardBannerAnnouncement from '../Dashboard/Cards/DashboardAnnouncementCard/DashboardAnnouncementCard';
import DatabaseTableUsageCard from '../Dashboard/Cards/DatabaseTableUsageCard/DatabaseTableUsageCard';
import UserRolesCard from '../Dashboard/Cards/UserRolesCard/UserRolesCard';
import WalkLevelCard from '../Dashboard/Cards/WalkLevelCard/WalkLevelCard';
import DashboardList from '../Dashboard/DashboardList/DashboardList';
import { CircleAnnouncementItem } from '../2-Widgets/SearchList/Items/CircleAnnouncementItem/CircleAnnouncementItem';
import { EventItem } from '../2-Widgets/SearchList/Items/EventItem/EventItem';
import { PrayerRequestItem } from '../2-Widgets/SearchList/Items/PrayerRequestItem/PrayerRequestItem';
import { PrayerRequestCommentItem } from '../2-Widgets/SearchList/Items/PrayerRequestCommentItem/PrayerRequestCommentItem';
import { ContentArchiveItem } from '../2-Widgets/SearchList/Items/ContentArchiveItem/ContentArchiveItem';
import { PartnerItem } from '../2-Widgets/SearchList/Items/PartnerItem/PartnerItem';
import { CircleItem } from '../2-Widgets/SearchList/Items/CircleItem/CircleItem';
import StatisticsCard from '../2-Widgets/StatisticsCard/StatisticsCard';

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
    const accountAnnouncements = profile.announcementList || [];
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

    const hasJoinAction = (circleID:number):boolean =>
        CIRCLE_CARD_ACTIONS.some((action) => action.referenceID === circleID && action.action === SIMPLE_ACTIONS.JOIN);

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
                {accountAnnouncements
                    .filter(announcement => !alertsDismissed.get(announcement.announcementID))
                    .map(announcement => (
                        <DashboardBannerAnnouncement
                            key={announcement.announcementID}
                            announcement={announcement}
                            onDismiss={() => handleAlertDismiss(announcement.announcementID)}
                        />
                    ))}
            </div>

            <div className='dashboard-body'>
                <div className='main-content'>
                    <CollapsibleSection title='Circle Announcements'>
                        <DashboardList
                            title='Circle Announcements'
                            scrollDirection={SCROLL_DIRECTION.HORIZONTAL}
                            items={announcements}
                            renderItem={(announcement) => (
                                <CircleAnnouncementItem
                                    circleAnnouncement={announcement}
                                    variant='card'
                                    display={CardDisplay.DETAILED}
                                    avatarSrc={profile.image}
                                    authorName='Ethan John'
                                />
                            )}
                        />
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
                            <DashboardList
                                title='Partners'
                                scrollDirection={SCROLL_DIRECTION.VERTICAL}
                                className='dashboard-list--flush dashboard-list--scrollable-tablet'
                                action={<button className='view-all-btn'>View All Partners</button>}
                                items={[...pendingPartners.slice(0, 1).map(partner => ({ partner, pending: true })), ...partners.slice(0, 2).map(partner => ({ partner, pending: false }))]}
                                renderItem={({ partner, pending }) => (
                                    <PartnerItem
                                        partner={partner}
                                        pending={pending}
                                        display={CardDisplay.DETAILED}
                                    />
                                )}
                            />
                        </CollapsibleSection>
                    </div>

                    <CollapsibleSection title='Events'>
                        <DashboardList
                            scrollDirection={SCROLL_DIRECTION.HORIZONTAL}
                            framed={false}
                            items={events}
                            renderItem={(event) => (
                                <EventItem
                                    event={event}
                                    avatarSrc={profile.image}
                                />
                            )}
                        />
                    </CollapsibleSection>
                </div>

                <div className='dashboard-content-secondary'>
                    <div className='secondary-top-row'>
                        <CollapsibleSection className='collapsible-section--prayer-requests' title='New Prayer Requests'>
                            <DashboardList
                                title='New Prayer Request'
                                scrollDirection={SCROLL_DIRECTION.GRID}
                                action={<button className='my-requests-btn'>My Prayer Requests</button>}
                                items={NEW_PRAYER_REQUESTS}
                                renderItem={(prayerRequest) => (
                                    <PrayerRequestItem
                                        prayerRequest={prayerRequest}
                                        variant='card'
                                        display={CardDisplay.DETAILED}
                                    />
                                )}
                            />
                        </CollapsibleSection>
                        <CollapsibleSection className='collapsible-section--latest-comments' title='Latest Comments'>
                            <DashboardList
                                title='Latest Comments'
                                scrollDirection={SCROLL_DIRECTION.VERTICAL}
                                className='dashboard-list--scrollable-tablet'
                                items={LATEST_COMMENTS}
                                renderItem={(comment) => (
                                    <PrayerRequestCommentItem
                                        prayerRequestComment={comment}
                                        variant='card'
                                        display={CardDisplay.DETAILED}
                                    />
                                )}
                            />
                        </CollapsibleSection>
                    </div>
                    <CollapsibleSection title='Recommended Media'>
                        <DashboardList
                            title='Recommended Media'
                            scrollDirection={SCROLL_DIRECTION.HORIZONTAL}
                            action={<a href='#' className='view-all-link'>View All Media</a>}
                            items={RECOMMENDED_CONTENT}
                            renderItem={(content) => (
                                <ContentArchiveItem
                                    content={content}
                                    variant='card'
                                    display={CardDisplay.DETAILED}
                                />
                            )}
                        />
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
                        <DashboardList
                            title='Circles'
                            scrollDirection={SCROLL_DIRECTION.VERTICAL}
                            className='dashboard-list--loose'
                            items={[...circleInvites.slice(0, 1), ...circleRequests.slice(0, 1)]}
                            renderItem={(circle) => (
                                <CircleItem
                                    circle={circle}
                                    display={CardDisplay.DETAILED}
                                    primaryButtonText={hasJoinAction(circle.circleID) ? 'Join' : undefined}
                                />
                            )}
                        />
                        <button className='search-circle-btn'>Search for a New Circle</button>
                    </CollapsibleSection>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;