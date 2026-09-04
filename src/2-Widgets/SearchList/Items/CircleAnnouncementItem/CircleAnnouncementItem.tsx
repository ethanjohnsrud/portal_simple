import formatRelativeDate from '../../../../1-Utilities/dateFormat';
import { CardDisplay } from '../../../../1-Utilities/utilities';
import type { CircleAnnouncementItemProps } from '../../SearchListItemCards-types';
import { getAnnouncementDateText } from '../../SearchListItemCards-utilities';
import { SearchItemButtonRow, SearchItemCard } from '../../SearchItemCard/SearchItemCard';
import './circleAnnouncementItem.scss';

export interface CircleAnnouncementItemDashboardProps extends CircleAnnouncementItemProps {
    avatarSrc?:string;
    authorName?:string;
}

export const CircleAnnouncementItem = (props:CircleAnnouncementItemDashboardProps) => {
    if ((props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED) {
        return (
            <SearchItemCard
                variant={props.variant || 'list'}
                bare
                className={props.className}
                onClick={() => props.onClick && props.onClick(props.circleAnnouncement.announcementID, props.circleAnnouncement)}
            >
                <div className='announcement-card'>
                    <div className='announcement-header'>
                        <div className='announcement-user'>
                            <img className='user-avatar' src={props.avatarSrc} alt='User avatar' />
                            <div className='user-info'>
                                <span className='user-name'>{props.authorName}</span>
                            </div>
                        </div>
                        <span className='announcement-date'>{formatRelativeDate(props.circleAnnouncement.startDate, undefined, { shortForm:false, includeHours:false, alwaysIncludeMonth:true })}</span>
                    </div>
                    <div className='announcement-body'>
                        <p className='announcement-message'>{props.circleAnnouncement.message}</p>
                    </div>
                    <SearchItemButtonRow
                        id={props.circleAnnouncement.announcementID}
                        item={props.circleAnnouncement}
                        primaryButtonText={props.primaryButtonText}
                        onPrimaryButtonClick={props.onPrimaryButtonClick}
                        alternativeButtonText={props.alternativeButtonText}
                        onAlternativeButtonClick={props.onAlternativeButtonClick}
                    />
                </div>
            </SearchItemCard>
        );
    }

    return (
        <SearchItemCard
            variant={props.variant || 'list'}
            className={props.className}
            onClick={() => props.onClick && props.onClick(props.circleAnnouncement.announcementID, props.circleAnnouncement)}
        >
            <div className='search-item-header announcement-header'>
                <span className='search-item-date'>{getAnnouncementDateText(props.circleAnnouncement)}</span>
                <span className='search-item-id'>#{props.circleAnnouncement.circleID} | #{props.circleAnnouncement.announcementID}</span>
            </div>
            <p className='search-item-message'>{props.circleAnnouncement.message}</p>
            <SearchItemButtonRow
                id={props.circleAnnouncement.announcementID}
                item={props.circleAnnouncement}
                primaryButtonText={props.primaryButtonText}
                onPrimaryButtonClick={props.onPrimaryButtonClick}
                alternativeButtonText={props.alternativeButtonText}
                onAlternativeButtonClick={props.onAlternativeButtonClick}
            />
        </SearchItemCard>
    );
};

export default CircleAnnouncementItem;
