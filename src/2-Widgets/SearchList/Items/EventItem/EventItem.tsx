import { FiShare2 as ShareIcon } from 'react-icons/fi';
import type { CircleEventListItem } from '../../../../0-Assets/field-sync/api-type-sync/circle-types';
import formatRelativeDate from '../../../../1-Utilities/dateFormat';
import { truncateDescription } from '../../../../1-Utilities/utilities';
import { ImageDefaultEnum, ImageWidget } from '../../../ImageWidgets';
import { SearchItemCard } from '../../SearchItemCard/SearchItemCard';
import './eventItem.scss';

export interface EventItemProps {
    event:CircleEventListItem;
    avatarSrc?:string;
    onClick?:(id:number, item:CircleEventListItem) => void;
    primaryButtonText?:string;
    onPrimaryButtonClick?:(id:number, item:CircleEventListItem) => void;
    className?:string;
}

export const EventItem = (props:EventItemProps) => {
    const {truncated, wasTruncated} = truncateDescription(props.event.description);

    return (
        <SearchItemCard
            variant='list'
            bare
            className={props.className}
            onClick={() => props.onClick && props.onClick(props.event.eventID, props.event)}
        >
            <div className='event-card'>
                <div className='event-header'>
                    <ImageWidget src={props.avatarSrc} defaultImage={ImageDefaultEnum.PROFILE} className='event-avatar' />
                    <span className='event-owner'>John Moxely</span>
                    <button className='event-share' aria-label='Share event'>
                        <ShareIcon />
                    </button>
                </div>
                <div className='event-media'>
                    <img className='event-image' src={props.event.image} alt={props.event.name} />
                    <h4 className='event-title'>{props.event.name}</h4>
                </div>
                <div className='event-body'>
                    <span className='event-date'>
                        {formatRelativeDate(props.event.startDate, props.event.endDate, { shortForm:true, includeHours:false, alwaysIncludeMonth:true })}
                    </span>
                    <p className='event-description'>
                        {truncated} {wasTruncated && <button className='see-more'>see more</button>}
                    </p>
                </div>
                <div className='event-footer'>
                    <button
                        className='event-sign-up'
                        onClick={props.onPrimaryButtonClick ? (event) => {
                            event.stopPropagation();
                            props.onPrimaryButtonClick && props.onPrimaryButtonClick(props.event.eventID, props.event);
                        } : undefined}
                    >
                        {props.primaryButtonText || 'Sign Up'}
                    </button>
                </div>
            </div>
        </SearchItemCard>
    );
};

export default EventItem;
