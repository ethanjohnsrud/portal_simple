import React from 'react';
import { FiThumbsUp as LikeIcon, FiPlay as VideoIcon, FiChevronUp as ChevronIcon } from 'react-icons/fi';
import { ContentListItem } from '../../0-Assets/field-sync/api-type-sync/content-types';
import { ContentTypeEnum } from '../../0-Assets/field-sync/input-config-sync/content-field-config';
import { makeDisplayText } from '../../0-Assets/field-sync/input-config-sync/inputField';
import { ImageWidget, ImageDefaultEnum } from '../ImageWidgets';
import './recommendedMediaSection.scss';

interface RecommendedMediaSectionProps {
    contentList:ContentListItem[];
}

const RecommendedMediaSection = ({ contentList }:RecommendedMediaSectionProps) => {
    return (
        <div className='recommended-media-section'>
            <div className='section-header'>
                <h2 className='section-title'>Recommended Media</h2>
                <a href='#' className='view-all-link'>View All Media</a>
            </div>
            <div className='media-scroll'>
                {contentList.map((content, index) => (
                    <div key={index} className='media-card'>
                        <div className='media-thumbnail'>
                            <ImageWidget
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
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecommendedMediaSection;
