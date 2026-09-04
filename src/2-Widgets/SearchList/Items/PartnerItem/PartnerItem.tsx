import React, { useEffect, useRef, useState } from 'react';
import { FiFileText as FileTextIcon, FiUser as UserIcon, FiMoreVertical as MoreVerticalIcon } from 'react-icons/fi';
import type { PartnerListItem } from '../../../../0-Assets/field-sync/api-type-sync/profile-types';
import { makeAbbreviatedText, makeDisplayText } from '../../../../0-Assets/field-sync/input-config-sync/inputField';
import formatRelativeDate from '../../../../1-Utilities/dateFormat';
import { calculateAge } from '../../../../1-Utilities/dateFormat';
import { CardDisplay } from '../../../../1-Utilities/utilities';
import { ImageDefaultEnum } from '../../../ImageWidgets';
import type { PartnerItemProps } from '../../SearchListItemCards-types';
import { getPartnerDetailDate, isNewPartnerListItem } from '../../SearchListItemCards-utilities';
import { SearchItemButtonRow, SearchItemCard, SearchItemImage } from '../../SearchItemCard/SearchItemCard';
import './partnerItem.scss';

const formatPartnerName = (partner:PartnerListItem):string =>
    `${partner.firstName} ${partner.displayName?.split(' ')[1] || ''}`.trim();

export interface PartnerItemDashboardProps extends PartnerItemProps {
    pending?:boolean;
}

export const PartnerItem = (props:PartnerItemDashboardProps) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!menuOpen) return;
        const handleClickOutside = (e:MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [menuOpen]);

    if ((props.display ?? CardDisplay.PREVIEW) === CardDisplay.DETAILED) {
        const pending = props.pending ?? false;
        return (
            <SearchItemCard
                variant={props.variant || 'list'}
                bare
                className={props.className}
                onClick={() => props.onClick && props.onClick(props.partner.userID, props.partner)}
            >
                <div className='partner-item'>
                    <img className='partner-avatar' src={props.partner.image} alt='Partner avatar' />
                    <div className='partner-info'>
                        <span className='partner-name'>{formatPartnerName(props.partner)}</span>
                        <span className='partner-date'>
                            {pending
                                ? formatRelativeDate(props.partner.contractDT, undefined, { shortForm:true, includeHours:true, alwaysIncludeMonth:true })
                                : formatRelativeDate(props.partner.partnershipDT, undefined, { shortForm:true, includeHours:true, alwaysIncludeMonth:true })}
                        </span>
                    </div>
                    {pending ? (
                        <div className='partner-actions'>
                            <span className='pending-badge'>Pending Partners</span>
                            <div className='action-buttons'>
                                <button
                                    type='button'
                                    className='decline-btn'
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        props.onAlternativeButtonClick && props.onAlternativeButtonClick(props.partner.userID, props.partner);
                                    }}
                                >
                                    {props.alternativeButtonText || 'Decline'}
                                </button>
                                <button
                                    type='button'
                                    className='view-contract-btn'
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        props.onPrimaryButtonClick && props.onPrimaryButtonClick(props.partner.userID, props.partner);
                                    }}
                                >
                                    <FileTextIcon /> {props.primaryButtonText || 'View Contract'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <button
                                type='button'
                                className='partners-btn'
                                onClick={(event) => {
                                    event.stopPropagation();
                                    props.onPrimaryButtonClick && props.onPrimaryButtonClick(props.partner.userID, props.partner);
                                }}
                            >
                                <UserIcon /> {props.primaryButtonText || 'Partners'}
                            </button>
                            <div className='partner-menu' ref={menuRef}>
                                <button
                                    type='button'
                                    className='menu-trigger'
                                    aria-label='Open partner menu'
                                    aria-expanded={menuOpen}
                                    aria-haspopup='menu'
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        setMenuOpen(prev => !prev);
                                    }}
                                >
                                    <MoreVerticalIcon />
                                </button>
                                {menuOpen && (
                                    <div className='menu-dropdown' role='menu'>
                                        <button
                                            type='button'
                                            className='menu-item'
                                            role='menuitem'
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setMenuOpen(false);
                                            }}
                                        >
                                            Leave Partnership
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </SearchItemCard>
        );
    }

    return (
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
};

export default PartnerItem;
