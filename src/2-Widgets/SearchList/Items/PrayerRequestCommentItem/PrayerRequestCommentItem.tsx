import formatRelativeDate from '../../../../1-Utilities/dateFormat';
import { CardDisplay } from '../../../../1-Utilities/utilities';
import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { PrayerRequestCommentItemProps } from '../../SearchListItemCards-types';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage } from '../../SearchItemCard/SearchItemCard';
import './prayerRequestCommentItem.scss';

export const PrayerRequestCommentItem = (props:PrayerRequestCommentItemProps) => {
    if ((props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED) {
        const comment = props.prayerRequestComment;
        return (
            <SearchItemCard
                variant={props.variant || 'list'}
                bare
                className={props.className}
                onClick={() => props.onClick && props.onClick(comment.commentID, comment)}
            >
                <div className='comment-item'>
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
                    <SearchItemButtonRow
                        id={comment.commentID}
                        item={comment}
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
};

export default PrayerRequestCommentItem;
