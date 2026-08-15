import React from 'react';
import type { CircleListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import { CircleStatusEnum } from '../../0-Assets/field-sync/input-config-sync/circle-field-config';
import { SIMPLE_ACTIONS, SimpleActionReference } from '../../0-Assets/sample-user-response';
import { ImageDefaultEnum, ImageWidget } from '../ImageWidgets';
import './circlesCard.scss';

interface CirclesCardProps {
    circleInvites:CircleListItem[];
    circleRequests:CircleListItem[];
    actions:SimpleActionReference[];
}

const getCircleBadgeText = (circle:CircleListItem):string =>
    circle.status === CircleStatusEnum.INVITE ? 'Pending Invite' : 'Pending Acceptance';

const hasJoinAction = (circleID:number, actions:SimpleActionReference[]):boolean =>
    actions.some((action) => action.referenceID === circleID && action.action === SIMPLE_ACTIONS.JOIN);

const CirclesCard = ({ circleInvites, circleRequests, actions }:CirclesCardProps) => (
    <div className='circles-card'>
        <h2 className='section-title'>Circles</h2>
        <div className='circles-list'>
            {circleInvites.slice(0, 1).map((circle) => (
                <div key={circle.circleID} className='circle-item'>
                    <div className='circle-header'>
                        <ImageWidget src={circle.image} defaultImage={ImageDefaultEnum.CIRCLE} className='circle-avatar' />
                        <div className='circle-info'>
                            <span className='circle-name'>{circle.name}</span>
                            <span className='circle-badge'>{getCircleBadgeText(circle)}</span>
                        </div>
                    </div>
                    <p className='circle-description'>{circle.description}</p>
                </div>
            ))}
            {circleRequests.slice(0, 1).map((circle) => (
                <div key={circle.circleID} className='circle-item'>
                    <div className='circle-header'>
                        <ImageWidget src={circle.image} defaultImage={ImageDefaultEnum.CIRCLE} className='circle-avatar' />
                        <div className='circle-info'>
                            <span className='circle-name'>{circle.name}</span>
                            <span className='circle-badge'>{getCircleBadgeText(circle)}</span>
                        </div>
                    </div>
                    <p className='circle-description'>{circle.description}</p>
                    {hasJoinAction(circle.circleID, actions) && <button className='join-btn'>Join</button>}
                </div>
            ))}
        </div>
        <button className='search-circle-btn'>Search for a New Circle</button>
    </div>
);

export default CirclesCard;
