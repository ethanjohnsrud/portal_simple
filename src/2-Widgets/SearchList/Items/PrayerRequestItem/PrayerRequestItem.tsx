import { FiGlobe as PrayerIcon } from 'react-icons/fi';
import { makeDisplayText } from '../../../../0-Assets/field-sync/input-config-sync/inputField';
import formatRelativeDate from '../../../../1-Utilities/dateFormat';
import { PrayerRequestTagEnum } from '../../../../0-Assets/field-sync/input-config-sync/prayer-request-field-config';
import { CardDisplay } from '../../../../1-Utilities/utilities';
import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { PrayerRequestItemProps } from '../../SearchListItemCards-types';
import { getPrayerTagClassName } from '../../SearchListItemCards-utilities';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage, SearchItemTagList } from '../../SearchItemCard/SearchItemCard';
import './prayerRequestItem.scss';

const getDashboardTagClassName = (tag:string):string => {
    switch (tag) {
        case PrayerRequestTagEnum.SELF:
            return 'prayer-tag prayer-tag--self';
        case PrayerRequestTagEnum.FAMILY:
            return 'prayer-tag prayer-tag--family';
        default:
            return 'prayer-tag';
    }
};

export const PrayerRequestItem = (props:PrayerRequestItemProps) => {
    if ((props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED) {
        return (
            <SearchItemCard
                variant={props.variant || 'list'}
                bare
                className={props.className}
                onClick={() => props.onClick && props.onClick(props.prayerRequest.prayerRequestID, props.prayerRequest)}
            >
                <div className='prayer-request-card'>
                    <div className='prayer-request-user'>
                        <img
                            src={props.prayerRequest.requestorProfile.image}
                            className='user-avatar'
                            alt=''
                        />
                        <div className='user-info'>
                            <span className='user-name'>{props.prayerRequest.requestorProfile.displayName}</span>
                            <span className='prayer-request-date'>{formatRelativeDate(props.prayerRequest.createdDT, undefined, { shortForm:false, includeHours:false, alwaysIncludeMonth:true })}</span>
                        </div>
                        <span className='prayer-count-header'>
                            <PrayerIcon className='icon' />
                            Total Prayer: {props.prayerRequest.prayerCount}
                        </span>
                    </div>
                    <div className='prayer-request-body'>
                        <h4 className='prayer-request-title'>{props.prayerRequest.topic}</h4>
                        <p className='prayer-request-message'>{props.prayerRequest.description}</p>
                    </div>
                    <div className='prayer-request-footer'>
                        <span className='prayer-count'>
                            🙏🏻 Prayer Count: {props.prayerRequest.prayerCount}
                        </span>
                        <div className='prayer-tags'>
                            {props.prayerRequest.tagList.slice(0, 3).map((tag, tagIndex) => (
                                <span key={tagIndex} className={getDashboardTagClassName(tag)}>{makeDisplayText(tag)}</span>
                            ))}
                        </div>
                    </div>
                    <SearchItemButtonRow
                        id={props.prayerRequest.prayerRequestID}
                        item={props.prayerRequest}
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
};

export default PrayerRequestItem;
