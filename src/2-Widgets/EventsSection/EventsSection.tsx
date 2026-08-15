import React from 'react';
import { FiShare2 as ShareIcon } from 'react-icons/fi';
import { CircleEventListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import { ImageWidget, ImageDefaultEnum } from '../ImageWidgets';
import './eventsSection.scss';

interface EventsSectionProps {
    events:CircleEventListItem[];
    avatarSrc?:string;
}

const DAY_SHORT = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatEventDate = (startDate:Date, endDate:Date):string => {
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();
    const year = startDate.getFullYear();
    const startText = `${DAY_SHORT[startDate.getDay()]}, ${MONTH_SHORT[startDate.getMonth()]} ${String(startDay).padStart(2, '0')}`;

    if (endDate && endDate.getTime() !== startDate.getTime()) {
        if (endDate.getFullYear() !== year) {
            return `${startText}, ${year} - ${MONTH_SHORT[endDate.getMonth()]} ${String(endDay).padStart(2, '0')}, ${endDate.getFullYear()}`;
        }
        if (endDate.getMonth() !== startDate.getMonth()) {
            return `${startText} - ${MONTH_SHORT[endDate.getMonth()]} ${String(endDay).padStart(2, '0')}, ${year}`;
        }
        return `${startText} - ${String(endDay).padStart(2, '0')}, ${year}`;
    }

    return `${startText}, ${year}`;
};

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
                                {formatEventDate(new Date(event.startDate), new Date(event.endDate))}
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
