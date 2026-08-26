import React from 'react';
import { FiFileText as FileTextIcon, FiUser as UserIcon } from 'react-icons/fi';
import type { PartnerListItem } from '../../0-Assets/field-sync/api-type-sync/profile-types';
import formatRelativeDate from '../../1-Utilities/dateFormat';
import './partnersCard.scss';

interface PartnersCardProps {
    partners:PartnerListItem[];
    pendingPartners:PartnerListItem[];
}

const formatPartnerName = (partner:PartnerListItem):string =>
    `${partner.firstName} ${partner.displayName?.split(' ')[1] || ''}`.trim();

const PartnersCard = ({ partners, pendingPartners }:PartnersCardProps) => (
    <div className='partners-card'>
        <div className='partners-header'>
            <h2 className='partners-title'>Partners</h2>
            <button className='view-all-btn'>View All Partners</button>
        </div>
        <div className='partner-list'>
            {pendingPartners.slice(0, 1).map((partner, index) => (
                <div key={`pending-${index}`} className='partner-item'>
                    <img className='partner-avatar' src={partner.image} alt='Partner avatar' />
                    <div className='partner-info'>
                        <span className='partner-name'>{formatPartnerName(partner)}</span>
                        <span className='partner-date'>{formatRelativeDate(partner.contractDT, undefined, { shortForm:true, includeHours:true, alwaysIncludeMonth:true })}</span>
                    </div>
                    <div className='partner-actions'>
                        <span className='pending-badge'>Pending Partners</span>
                        <div className='action-buttons'>
                            <button className='decline-btn'>Decline</button>
                            <button className='view-contract-btn'><FileTextIcon /> View Contract</button>
                        </div>
                    </div>
                </div>
            ))}
            {partners.slice(0, 2).map((partner, index) => (
                <div key={`partner-${index}`} className='partner-item'>
                    <img className='partner-avatar' src={partner.image} alt='Partner avatar' />
                    <div className='partner-info'>
                        <span className='partner-name'>{formatPartnerName(partner)}</span>
                        <span className='partner-date'>{formatRelativeDate(partner.partnershipDT, undefined, { shortForm:true, includeHours:true, alwaysIncludeMonth:true })}</span>
                    </div>
                    <button className='partners-btn'><UserIcon /> Partners</button>
                </div>
            ))}
        </div>
    </div>
);

export default PartnersCard;
