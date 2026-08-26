import React from 'react';
import { FiGlobe as PrayerIcon } from 'react-icons/fi';
import { FaPrayingHands as PrayingHandsIcon } from 'react-icons/fa';
import { PrayerRequestListItem } from '../../0-Assets/field-sync/api-type-sync/prayer-request-types';
import { PrayerRequestTagEnum } from '../../0-Assets/field-sync/input-config-sync/prayer-request-field-config';
import { makeDisplayText } from '../../0-Assets/field-sync/input-config-sync/inputField';
import formatRelativeDate from '../../1-Utilities/dateFormat';
import './newPrayerRequestsSection.scss';

interface NewPrayerRequestsSectionProps {
    prayerRequests:PrayerRequestListItem[];
}

const tagClassName = (tag:string):string => {
    switch (tag) {
        case PrayerRequestTagEnum.SELF:
            return 'prayer-tag prayer-tag--self';
        case PrayerRequestTagEnum.FAMILY:
            return 'prayer-tag prayer-tag--family';
        default:
            return 'prayer-tag';
    }
};

const NewPrayerRequestsSection = ({ prayerRequests }:NewPrayerRequestsSectionProps) => {
    return (
        <div className='new-prayer-requests-section'>
            <div className='section-header'>
                <h2 className='section-title'>New Prayer Request</h2>
                <button className='my-requests-btn'>My Prayer Requests</button>
            </div>
            <div className='prayer-requests-scroll'>
                {prayerRequests.map((prayerRequest, index) => (
                    <div key={index} className='prayer-request-card'>
                        <div className='prayer-request-user'>
                            <img
                                src={prayerRequest.requestorProfile.image}
                                className='user-avatar'
                                alt=''
                            />
                            <div className='user-info'>
                                <span className='user-name'>{prayerRequest.requestorProfile.displayName}</span>
                                <span className='prayer-request-date'>{formatRelativeDate(prayerRequest.createdDT, undefined, { shortForm:false, includeHours:false, alwaysIncludeMonth:true })}</span>
                            </div>
                            <span className='prayer-count-header'>
                                <PrayerIcon className='icon' />
                                Total Prayer: {prayerRequest.prayerCount}
                            </span>
                        </div>
                        <div className='prayer-request-body'>
                            <h4 className='prayer-request-title'>{prayerRequest.topic}</h4>
                            <p className='prayer-request-message'>{prayerRequest.description}</p>
                        </div>
                        <div className='prayer-request-footer'>
                            <span className='prayer-count'>
                                🙏🏻 Prayer Count: {prayerRequest.prayerCount}
                            </span>
                            <div className='prayer-tags'>
                                {prayerRequest.tagList.slice(0, 3).map((tag, tagIndex) => (
                                    <span key={tagIndex} className={tagClassName(tag)}>{makeDisplayText(tag)}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewPrayerRequestsSection;
