import React from 'react';
import { GENERAL_USER_ROLES, RoleEnum } from '../../../0-Assets/field-sync/input-config-sync/profile-field-config';
import { makeDisplayText } from '../../../0-Assets/field-sync/input-config-sync/inputField';
import DonutChart, { DonutSegment } from '../../../2-Widgets/DonutChart/DonutChart';
import './userRolesCard.scss';

interface UserRolesCardProps {
    roleMap:Partial<Record<RoleEnum, number>>;
    unassignedUsers:number;
}

const ADVANCED_ROLES:RoleEnum[] = [RoleEnum.ADMIN, RoleEnum.DEVELOPER, RoleEnum.CONTENT_APPROVER];
const GENERAL_ROLES:RoleEnum[] = GENERAL_USER_ROLES;
const STATUS_ROLES:RoleEnum[] = [RoleEnum.INACTIVE, RoleEnum.REPORTED];
const DANGER_ROLES:RoleEnum[] = [RoleEnum.REPORTED];

const SEGMENT_COLOR_MAP:Record<string, string> = {
    [RoleEnum.USER]: '#3B82F6',
    UNASSIGNED: '#F59E0B',
    [RoleEnum.TEST_USER]: '#6B7280',
    [RoleEnum.DEMO_USER]: '#8B5CF6',
    ADVANCED: '#10B981',
    OTHER: '#E5E7EB',
};

const UserRolesCard = ({ roleMap = {}, unassignedUsers = 0 }:UserRolesCardProps) => {
    const getRoleCount = (role:RoleEnum):number => Math.max(roleMap?.[role] ?? 0, 0);
    const sumRoleCounts = (roles:RoleEnum[]):number => roles.reduce((sum, role) => sum + getRoleCount(role), 0);

    const totalCount:number = sumRoleCounts([...GENERAL_ROLES, ...ADVANCED_ROLES, ...STATUS_ROLES]) + Math.max(unassignedUsers, 0);
    const makePercentage = (count:number):number => (totalCount > 0 ? Math.round((count / totalCount) * 100) : 0);

    const donutSegments:DonutSegment[] = [
        ...GENERAL_ROLES.map((role):DonutSegment => ({ label:makeDisplayText(role), percentage:makePercentage(getRoleCount(role)), color:SEGMENT_COLOR_MAP[role] })),
        { label:'Unassigned', percentage:makePercentage(Math.max(unassignedUsers, 0)), color:SEGMENT_COLOR_MAP.UNASSIGNED },
        { label:'Advanced', percentage:makePercentage(sumRoleCounts(ADVANCED_ROLES)), color:SEGMENT_COLOR_MAP.ADVANCED },
        { label:'Other', percentage:makePercentage(sumRoleCounts(STATUS_ROLES)), color:SEGMENT_COLOR_MAP.OTHER },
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
                        {ADVANCED_ROLES.map((role) => (
                            <div key={role} className='role-item'>
                                <span className='role-label'>{makeDisplayText(role)}</span>
                                <span className='role-count'>{getRoleCount(role)}</span>
                            </div>
                        ))}
                    </div>
                    {[...GENERAL_ROLES, ...STATUS_ROLES].map((role) => (
                        <div key={role} className={`role-item${DANGER_ROLES.includes(role) ? ' role-danger' : ''}`}>
                            <span className='role-label'>{makeDisplayText(role)}</span>
                            <span className='role-count'>{getRoleCount(role)}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default UserRolesCard;
