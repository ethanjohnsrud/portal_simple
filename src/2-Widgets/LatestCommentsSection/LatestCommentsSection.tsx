import React from 'react';
import { PrayerRequestCommentListItem } from '../../0-Assets/field-sync/api-type-sync/prayer-request-types';
import formatRelativeDate from '../../1-Utilities/dateFormat';
import './latestCommentsSection.scss';

interface LatestCommentsSectionProps {
    comments:PrayerRequestCommentListItem[];
}

const LatestCommentsSection = ({ comments }:LatestCommentsSectionProps) => {
    return (
        <div className='latest-comments-section'>
            <div className='section-header'>
                <h2 className='section-title'>Latest Comments</h2>
            </div>
            <div className='comments-list'>
                {comments.map((comment, index) => (
                    <div key={index} className='comment-item'>
                        <div className='comment-thread'>
                            <span className='thread-arrow'>
                                <span className='thread-arrow-head' />
                            </span>
                            <div className='thread-body'>
                                <div className='thread-top'>
                                    <img
                                        src={comment.prayerRequest?.requestorProfile.image}
                                        className='comment-avatar comment-avatar--top'
                                        alt='Prayer Requestor Avatar'
                                    />
                                    <a href='#' className='prayer-request-title'>
                                        {comment.prayerRequest?.topic}
                                    </a>
                                    <span className='comment-date'>{formatRelativeDate(comment.createdDT, undefined, { shortForm:false, includeHours:true })}</span>
                                </div>
                                <div className='thread-bottom'>
                                    <img
                                        src={comment.commenterProfile.image}
                                        className='comment-avatar comment-avatar--bottom'
                                        alt='Commenter Avatar'
                                    />
                                    <p className='comment-message'>
                                        <strong className='commenter-name'>{comment.commenterProfile.displayName}</strong>
                                        {' '}{comment.message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LatestCommentsSection;
