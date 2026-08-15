import React from 'react';
import { RoleEnum } from '../../0-Assets/field-sync/input-config-sync/profile-field-config';
import DonutChart, { DonutSegment } from '../DonutChart/DonutChart';
import './userRolesCard.scss';

interface UserRolesCardProps {
    roleMap:Record<RoleEnum, number>;
}

const UserRolesCard = ({ roleMap }:UserRolesCardProps) => {
    const donutSegments:DonutSegment[] = [
        { label: 'User', percentage: 15, color: '#3B82F6' },
        { label: 'Unassigned', percentage: 10, color: '#F59E0B' },
        { label: 'Test User', percentage: 30, color: '#6B7280' },
        { label: 'Advanced', percentage: 5, color: '#10B981' },
        { label: 'Other', percentage: 40, color: '#E5E7EB' },
    ];

    return (
        <div className='user-roles-card'>
            <h2 className='section-title'>User Roles</h2>
            <div className='roles-content'>
                <div className='roles-chart'>
                    <DonutChart segments={donutSegments} size={120} thickness={3} showRing={false} />
                    <div className='roles-legend'>
                        {donutSegments.filter(s => s.label !== 'Other').map((segment, i) => (
                            <div key={i} className='legend-row'>
                                <span className='legend-dot' style={{ backgroundColor: segment.color }} />
                                <span className='legend-label'>{segment.label} {segment.percentage}%</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='roles-list'>
                    <div className='admins'>
                        <div className='role-item'>
                            <span className='role-label'>Admin</span>
                            <span className='role-count'>{roleMap.ADMIN}</span>
                        </div>
                        <div className='role-item'>
                            <span className='role-label'>Developers</span>
                            <span className='role-count'>{roleMap.ADMIN}</span>
                        </div>
                        <div className='role-item'>
                            <span className='role-label'>Content Approves</span>
                            <span className='role-count'>{roleMap.ADMIN}</span>
                        </div>
                    </div>
                    <div className='role-item'>
                        <span className='role-label'>Mock User</span>
                        <span className='role-count'>{roleMap.DEMO_USER}</span>
                    </div>
                    <div className='role-item'>
                        <span className='role-label'>Inactive User</span>
                        <span className='role-count'>{roleMap.INACTIVE}</span>
                    </div>
                    <div className='role-item'>
                        <span className='role-label'>Unverified Email</span>
                        <span className='role-count'>{roleMap.INACTIVE}</span>
                    </div>
                    <div className='role-item role-danger'>
                        <span className='role-label'>Reported</span>
                        <span className='role-count'>{roleMap.REPORTED}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserRolesCard;
