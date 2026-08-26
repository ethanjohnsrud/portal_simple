import React from 'react';
import { FiShare2 as ShareIcon } from 'react-icons/fi';
import { CircleEventListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import formatRelativeDate from '../../1-Utilities/dateFormat';
import { ImageWidget, ImageDefaultEnum } from '../ImageWidgets';
import './eventsSection.scss';

interface EventsSectionProps {
    events:CircleEventListItem[];
    avatarSrc?:string;
}

const truncateDescription = (description:string):string => {
    const maxLength = 90;
    if (description.length <= maxLength) return description;

    const truncated = description.slice(0, maxLength);
    const lastSpace = truncated.lastIndexOf(' ');

    return truncated.slice(0, lastSpace > 0 ? lastSpace : maxLength);
};

const EventsSection = ({ events, avatarSrc }:EventsSectionProps) => {
    return (
        <div className='events-section'>
            <div className='events-grid'>
                {events.map((event, index) => (
                    <div key={event.eventID} className={`event-card${index === 0 ? ' event-card-primary' : ''}`}>
                        <div className='event-header'>
                            <ImageWidget src={avatarSrc} defaultImage={ImageDefaultEnum.PROFILE} className='event-avatar' />
                            <span className='event-owner'>John Moxely</span>
                            <button className='event-share' aria-label='Share event'>
                                <ShareIcon />
                            </button>
                        </div>
                        <div className='event-media'>
                            <img className='event-image' src={event.image} alt={event.name} />
                            <h4 className='event-title'>{event.name}</h4>
                        </div>
                        <div className='event-body'>
                            <span className='event-date'>
                                {formatRelativeDate(event.startDate, event.endDate, { shortForm:true, includeHours:false, alwaysIncludeMonth:true })}
                            </span>
                            <p className='event-description'>
                                {truncateDescription(event.description)} <button className='see-more'>see more</button>
                            </p>
                        </div>
                        <div className='event-footer'>
                            <button className='event-sign-up'>Sign Up</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventsSection;
