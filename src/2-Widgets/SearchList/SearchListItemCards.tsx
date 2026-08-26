import { calculateAge } from '../../1-Utilities/dateFormat';
import { makeAbbreviatedText, makeDisplayText } from '../../0-Assets/field-sync/input-config-sync/inputField';
import { ImageDefaultEnum, ImageWidget } from '../ImageWidgets';
import { CardDisplay } from '../../1-Utilities/utilities';
import {
    SearchItemCardProps,
    SearchItemButtonRowProps,
    SearchItemImageProps,
    SearchItemTagListProps,
    LabelItemProps,
    ProfileItemProps,
    PartnerItemProps,
    CircleItemProps,
    CircleAnnouncementItemProps,
    CircleEventItemProps,
    PrayerRequestItemProps,
    PrayerRequestCommentItemProps,
    ContentArchiveItemProps
} from './SearchListItemCards-types';
import {
    getPrayerTagClassName,
    getContentTagClassName,
    isNewPartnerListItem,
    getPartnerDetailDate,
    getAnnouncementDateText,
    getEventDateText
} from './SearchListItemCards-utilities';

/**********************************
 * LIST ITEM CARDS for SearchList *
 * ********************************/

const SearchItemCard = (props:SearchItemCardProps) => (
    <div
        className={['search-item', `search-item--${props.variant}`, props.className || ''].filter(Boolean).join(' ')}
        onClick={props.onClick}
    >
        {props.children}
    </div>
);

const SearchItemButtonRow = <T,>(props:SearchItemButtonRowProps<T>) => {
    if (!props.primaryButtonText && !props.alternativeButtonText) return null;

    return (
        <div className='search-item-button-row'>
            {props.alternativeButtonText && (
                <button
                    type='button'
                    className='search-item-alternative-button'
                    onClick={(event) => {
                        event.stopPropagation();
                        props.onAlternativeButtonClick && props.onAlternativeButtonClick(props.id, props.item);
                    }}
                >
                    {props.alternativeButtonText}
                </button>
            )}
            {props.primaryButtonText && (
                <button
                    type='button'
                    className='search-item-primary-button'
                    onClick={(event) => {
                        event.stopPropagation();
                        props.onPrimaryButtonClick && props.onPrimaryButtonClick(props.id, props.item);
                    }}
                >
                    {props.primaryButtonText}
                </button>
            )}
        </div>
    );
};

const SearchItemImage = (props:SearchItemImageProps) => (
    <ImageWidget src={props.src} defaultImage={props.defaultImage} className={props.className || ''} />
);

const SearchItemTagList = (props:SearchItemTagListProps) => {
    if (!props.tags || props.tags.length === 0) return null;

    return (
        <div className='search-item-tag-list'>
            {props.tags.map((tag, index) => (
                <span key={`${tag}-${index}`} className={props.getTagClassName(tag, index)}>
                    {makeDisplayText(tag)}
                </span>
            ))}
        </div>
    );
};

export const LabelItem = (props:LabelItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={`search-label-item ${props.className || ''}`.trim()}
        onClick={() => props.onClick && props.onClick(0, props.label)}
    >
        <label className='search-item-label'>{props.label}</label>
    </SearchItemCard>
);

export const ProfileItem = (props:ProfileItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={props.className}
        onClick={() => props.onClick && props.onClick(props.user.userID, props.user)}
    >
        <div className='search-item-header profile-header'>
            <SearchItemImage src={props.user.image} defaultImage={ImageDefaultEnum.PROFILE} className='search-item-avatar' />
            <div className='search-item-identity'>
                <span className='search-item-name'>{props.user.firstName}</span>
                <span className='search-item-subtitle'>{props.user.displayName}</span>
            </div>
            <span className='search-item-id'>#{props.user.userID}</span>
        </div>
        <SearchItemButtonRow
            id={props.user.userID}
            item={props.user}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);

export const PartnerItem = (props:PartnerItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={props.className}
        onClick={() => props.onClick && props.onClick(props.partner.userID, props.partner)}
    >
        <div className='search-item-header profile-header'>
            <SearchItemImage src={props.partner.image} defaultImage={ImageDefaultEnum.PROFILE} className='search-item-avatar' />
            <div className='search-item-identity'>
                <span className='search-item-name'>{props.partner.firstName}</span>
                <span className='search-item-subtitle'>{props.partner.displayName}</span>
            </div>
            <span className='search-item-id'>#{props.partner.userID}</span>
        </div>

        <div className='search-item-body'>
            {props.partner.status && <span className='search-item-badge search-item-badge--blue'>{makeDisplayText(String(props.partner.status))}</span>}
            {getPartnerDetailDate(props.partner) && <span className='search-item-meta'>{getPartnerDetailDate(props.partner)}</span>}
            {isNewPartnerListItem(props.partner) && (
                <>
                    {props.partner.gender && <span className='search-item-meta'>G: {makeAbbreviatedText(String(props.partner.gender))}</span>}
                    {props.partner.dateOfBirth && <span className='search-item-meta'>Age: {calculateAge(props.partner.dateOfBirth)}</span>}
                    {props.partner.postalCode && <span className='search-item-meta'>L: {String(props.partner.postalCode)}</span>}
                    {props.partner.walkLevel !== undefined && <span className='search-item-meta'>W: {String(props.partner.walkLevel)}</span>}
                </>
            )}
        </div>

        <SearchItemButtonRow
            id={props.partner.userID}
            item={props.partner}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);

export const CircleItem = (props:CircleItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={props.className}
        onClick={() => props.onClick && props.onClick(props.circle.circleID, props.circle)}
    >
        <div className='search-item-header circle-header'>
            <SearchItemImage src={props.circle.image} defaultImage={ImageDefaultEnum.CIRCLE} className='search-item-thumb' />
            <div className='search-item-identity'>
                <span className='search-item-name'>{props.circle.name}</span>
                {props.circle.status && <span className='search-item-badge search-item-badge--blue'>{makeDisplayText(String(props.circle.status))}</span>}
            </div>
            <span className='search-item-id'>#{props.circle.circleID}</span>
        </div>
        {props.variant === 'card' && (props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED && props.circle.description && <p className='search-item-description'>{props.circle.description}</p>}
        <SearchItemButtonRow
            id={props.circle.circleID}
            item={props.circle}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);

export const CircleAnnouncementItem = (props:CircleAnnouncementItemProps) => (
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

export const PrayerRequestItem = (props:PrayerRequestItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={`search-prayer-request-item ${props.className || ''}`.trim()}
        onClick={() => props.onClick && props.onClick(props.prayerRequest.prayerRequestID, props.prayerRequest)}
    >
        {props.prayerRequest.requestorProfile && (
            <div className='search-item-header prayer-request-header'>
                <SearchItemImage src={props.prayerRequest.requestorProfile.image} defaultImage={ImageDefaultEnum.PROFILE} className='search-item-avatar' />
                <span className='search-item-name'>{props.prayerRequest.requestorProfile.displayName}</span>
                {props.prayerRequest.prayerCount > 0 && <span className='search-item-count'>{props.prayerRequest.prayerCount}</span>}
            </div>
        )}
        <div className='search-item-body'>
            <span className='search-item-title'>{props.prayerRequest.topic}</span>
            <span className='search-item-id'>#{props.prayerRequest.prayerRequestID}</span>
        </div>
        {props.prayerRequest.tagList && props.prayerRequest.tagList.length > 0 && (
            <SearchItemTagList tags={[...props.prayerRequest.tagList]} getTagClassName={getPrayerTagClassName} />
        )}
        <SearchItemButtonRow
            id={props.prayerRequest.prayerRequestID}
            item={props.prayerRequest}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);

export const PrayerRequestCommentItem = (props:PrayerRequestCommentItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={props.className}
        onClick={() => props.onClick && props.onClick(props.prayerRequestComment.commentID, props.prayerRequestComment)}
    >
        {props.prayerRequestComment.commenterProfile && (
            <div className='search-item-header comment-header'>
                <SearchItemImage src={props.prayerRequestComment.commenterProfile.image} defaultImage={ImageDefaultEnum.PROFILE} className='search-item-avatar' />
                <span className='search-item-name'>{props.prayerRequestComment.commenterProfile.displayName}</span>
                <span className='search-item-id'>#{props.prayerRequestComment.prayerRequestID} | #{props.prayerRequestComment.commentID}</span>
                {props.prayerRequestComment.likeCount > 0 && <span className='search-item-count'>{props.prayerRequestComment.likeCount}</span>}
            </div>
        )}
        {props.variant === 'card' && (props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED && props.prayerRequestComment.prayerRequest && (
            <span className='search-item-related'>{props.prayerRequestComment.prayerRequest.topic}</span>
        )}
        <p className='search-item-comment'>{props.prayerRequestComment.message}</p>
        <SearchItemButtonRow
            id={props.prayerRequestComment.commentID}
            item={props.prayerRequestComment}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);

export const ContentArchiveItem = (props:ContentArchiveItemProps) => (
    <SearchItemCard
        variant={props.variant || 'list'}
        className={props.className}
        onClick={() => props.onClick && props.onClick(props.content.contentID, props.content)}
    >
        <SearchItemImage src={props.content.image} defaultImage={ImageDefaultEnum.MEDIA} className='search-item-media' />
        <span className='search-item-id'>#{props.content.contentID}</span>
        <div className='search-item-body'>
            <span className='search-item-badge search-item-badge--red'>{makeDisplayText(String(props.content.type))}</span>
            <span className='search-item-badge search-item-badge--blue'>{makeDisplayText(String(props.content.source))}</span>
            {props.variant === 'card' && (props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED && props.content.title && <span className='search-item-title'>{props.content.title}</span>}
            {props.content.keywordList && props.content.keywordList.length > 0 && (
                <SearchItemTagList tags={[...props.content.keywordList]} getTagClassName={getContentTagClassName} />
            )}
        </div>
        {props.variant === 'card' && (props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED && props.content.description && <p className='search-item-description'>{props.content.description}</p>}
        {props.variant === 'card' && (props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED && props.content.likeCount > 0 && <span className='search-item-count'>{props.content.likeCount}</span>}
        <SearchItemButtonRow
            id={props.content.contentID}
            item={props.content}
            primaryButtonText={props.primaryButtonText}
            onPrimaryButtonClick={props.onPrimaryButtonClick}
            alternativeButtonText={props.alternativeButtonText}
            onAlternativeButtonClick={props.onAlternativeButtonClick}
        />
    </SearchItemCard>
);
