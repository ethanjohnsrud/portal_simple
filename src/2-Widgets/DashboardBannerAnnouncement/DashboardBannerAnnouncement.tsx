import React from 'react';
import {
    FiAlertTriangle as WarningIcon,
    FiInfo as InfoIcon,
    FiCheckCircle as SuccessIcon,
    FiX as CloseIcon
} from 'react-icons/fi';
import { BiErrorAlt as ErrorIcon } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import type { AnnouncementListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import { AnnouncementType } from '../../0-Assets/field-sync/api-type-sync/utility-types';
import './dashboardBannerAnnouncement.scss';

type BannerVariant = 'warning' | 'info' | 'success' | 'error';

export interface DashboardBannerAnnouncementProps {
    announcement: AnnouncementListItem;
    onDismiss: () => void;
    className?: string;
}

const getVariantForType = (type: AnnouncementType): BannerVariant => {
    switch (type) {
        case AnnouncementType.IMMEDIATE:
            return 'error';
        case AnnouncementType.IMPORTANT:
            return 'error';
        case AnnouncementType.ACTION_REQUIRED:
            return 'info';
        case AnnouncementType.ACTION_RECOMMENDED:
            return 'warning';
        case AnnouncementType.INFORMATION:
            return 'info';
        case AnnouncementType.OPTIONAL:
            return 'success';
        default:
            return 'info';
    }
};

const getVariantIcon = (variant: BannerVariant) => {
    switch (variant) {
        case 'warning':
            return <WarningIcon className='alert-icon' />;
        case 'info':
            return <InfoIcon className='alert-icon' />;
        case 'success':
            return <SuccessIcon className='alert-icon' />;
        case 'error':
            return <ErrorIcon className='alert-icon' />;
        default:
            return <InfoIcon className='alert-icon' />;
    }
};

const DashboardBannerAnnouncement = ({
    announcement,
    onDismiss,
    className = ''
}: DashboardBannerAnnouncementProps) => {
    const variant = getVariantForType(announcement.type);

    return (
        <div className={`alert alert-${variant} dashboard-banner-announcement ${className}`}>
            {getVariantIcon(variant)}
            <span className='text alert-text'>{announcement.message}</span>
            {announcement.actionRoute && (
                <div className='alert-actions'>
                    <Link
                        to={announcement.actionRoute}
                        className='alert-btn alert-btn-primary'
                    >
                        View
                    </Link>
                </div>
            )}
            {announcement.dismissible && (
                <button className='alert-close' onClick={onDismiss} aria-label='Dismiss alert'>
                    <CloseIcon />
                </button>
            )}
        </div>
    );
};

export default DashboardBannerAnnouncement;
