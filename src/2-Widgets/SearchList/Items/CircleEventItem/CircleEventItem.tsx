import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { CircleEventItemProps } from '../../SearchListItemCards-types';
import { getEventDateText } from '../../SearchListItemCards-utilities';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage } from '../../SearchItemCard/SearchItemCard';
import './circleEventItem.scss';

export const CircleEventItem = (props:CircleEventItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={props.className}
        onClick={() => props.onClick && props.onClick(props.circleEvent.eventID, props.circleEvent)}
    >
        <SearchItemImage src={props.circleEvent.image} defaultImage={ImageDefaultEnum.CIRCLE} className='search-item-media' />
        <div className='search-item-header event-header'>
            <div className='search-item-identity'>
                <span className='search-item-name'>{props.circleEvent.name}</span>
                <span className='search-item-date'>{getEventDateText(props.circleEvent)}</span>
            </div>
            <span className='search-item-id'>[{props.circleEvent.circleID}] #{props.circleEvent.eventID}</span>
        </div>
        {props.circleEvent.description && <p className='search-item-description'>{props.circleEvent.description}</p>}
        <SearchItemButtonRow
            id={props.circleEvent.eventID}
            item={props.circleEvent}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);

export default CircleEventItem;
