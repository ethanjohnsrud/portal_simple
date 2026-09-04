import { makeDisplayText } from '../../../0-Assets/field-sync/input-config-sync/inputField';
import { ImageWidget } from '../../ImageWidgets';
import type {
    SearchItemCardProps,
    SearchItemButtonRowProps,
    SearchItemImageProps,
    SearchItemTagListProps,
} from '../SearchListItemCards-types';
import './searchItemCard.scss';

export const SearchItemCard = (props:SearchItemCardProps) => (
    <div
        className={['search-item', props.bare ? 'search-item--bare' : `search-item--${props.variant}`, props.className || ''].filter(Boolean).join(' ')}
        onClick={props.onClick}
    >
        {props.children}
    </div>
);

export const SearchItemButtonRow = <T,>(props:SearchItemButtonRowProps<T>) => {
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

export const SearchItemImage = (props:SearchItemImageProps) => (
    <ImageWidget src={props.src} defaultImage={props.defaultImage} className={props.className || ''} />
);

export const SearchItemTagList = (props:SearchItemTagListProps) => {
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

export default SearchItemCard;
