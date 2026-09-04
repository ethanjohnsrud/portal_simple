import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { ProfileItemProps } from '../../SearchListItemCards-types';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage } from '../../SearchItemCard/SearchItemCard';
import './profileItem.scss';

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

export default ProfileItem;
