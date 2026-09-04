import { makeDisplayText } from '../../../../0-Assets/field-sync/input-config-sync/inputField';
import type { CircleListItem } from '../../../../0-Assets/field-sync/api-type-sync/circle-types';
import { CircleStatusEnum } from '../../../../0-Assets/field-sync/input-config-sync/circle-field-config';
import { CardDisplay } from '../../../../1-Utilities/utilities';
import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { CircleItemProps } from '../../SearchListItemCards-types';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage } from '../../SearchItemCard/SearchItemCard';
import './circleItem.scss';

const getCircleBadgeText = (circle:CircleListItem):string =>
    circle.status === CircleStatusEnum.INVITE ? 'Pending Invite' : 'Pending Acceptance';

export const CircleItem = (props:CircleItemProps) => {
    if ((props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED) {
        return (
            <SearchItemCard
                variant={props.variant || 'list'}
                bare
                className={props.className}
                onClick={() => props.onClick && props.onClick(props.circle.circleID, props.circle)}
            >
                <div className='circle-item'>
                    <div className='circle-header'>
                        <SearchItemImage src={props.circle.image} defaultImage={ImageDefaultEnum.CIRCLE} className='circle-avatar' />
                        <div className='circle-info'>
                            <span className='circle-name'>{props.circle.name}</span>
                            <span className='circle-badge'>{getCircleBadgeText(props.circle)}</span>
                        </div>
                    </div>
                    <p className='circle-description'>{props.circle.description}</p>
                    {props.primaryButtonText && (
                        <button
                            type='button'
                            className='join-btn'
                            onClick={(event) => {
                                event.stopPropagation();
                                props.onPrimaryButtonClick && props.onPrimaryButtonClick(props.circle.circleID, props.circle);
                            }}
                        >
                            {props.primaryButtonText}
                        </button>
                    )}
                    <SearchItemButtonRow
                        id={props.circle.circleID}
                        item={props.circle}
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
};

export default CircleItem;
