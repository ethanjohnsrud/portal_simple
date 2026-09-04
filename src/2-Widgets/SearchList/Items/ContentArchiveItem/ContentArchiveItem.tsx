import { FiThumbsUp as LikeIcon, FiPlay as VideoIcon, FiChevronUp as ChevronIcon } from 'react-icons/fi';
import { ContentTypeEnum } from '../../../../0-Assets/field-sync/input-config-sync/content-field-config';
import { makeDisplayText } from '../../../../0-Assets/field-sync/input-config-sync/inputField';
import { CardDisplay } from '../../../../1-Utilities/utilities';
import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { ContentArchiveItemProps } from '../../SearchListItemCards-types';
import { getContentTagClassName } from '../../SearchListItemCards-utilities';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage, SearchItemTagList } from '../../SearchItemCard/SearchItemCard';
import './contentArchiveItem.scss';

export const ContentArchiveItem = (props:ContentArchiveItemProps) => {
    if ((props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED) {
        const content = props.content;
        return (
            <SearchItemCard
                variant={props.variant || 'list'}
                bare
                className={props.className}
                onClick={() => props.onClick && props.onClick(content.contentID, content)}
            >
                <div className='media-card'>
                    <div className='media-thumbnail'>
                        <SearchItemImage
                            src={content.image}
                            defaultImage={ImageDefaultEnum.MEDIA}
                            className='media-image'
                        />
                        {content.type === ContentTypeEnum.VIDEO && (
                            <span className='media-type-badge'>
                                <VideoIcon className='icon' />
                                Video
                            </span>
                        )}
                        <span className='media-chevron'><ChevronIcon /></span>
                    </div>
                    <div className='media-content'>
                        <h4 className='media-title'>{content.title}</h4>
                        <span className='media-source'>{makeDisplayText(content.source)}</span>
                        <p className='media-description'>{content.description}</p>
                        <div className='media-tags'>
                            {content.keywordList.slice(0, 3).map((tag, tagIndex) => (
                                <span key={tagIndex} className={`media-tag media-tag--${['pink','blue','yellow'][tagIndex % 3]}`}>
                                    {makeDisplayText(tag)}
                                </span>
                            ))}
                        </div>
                        <button className='media-like-button'>
                            <LikeIcon className='icon' />
                            {content.likeCount}
                        </button>
                        <SearchItemButtonRow
                            id={content.contentID}
                            item={content}
                            primaryButtonText={props.primaryButtonText}
                            onPrimaryButtonClick={props.onPrimaryButtonClick}
                            alternativeButtonText={props.alternativeButtonText}
                            onAlternativeButtonClick={props.onAlternativeButtonClick}
                        />
                    </div>
                </div>
            </SearchItemCard>
        );
    }

    return (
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
};

export default ContentArchiveItem;
