import { CircleAnnouncementListItem, CircleEventListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import { NewPartnerListItem, PartnerListItem } from '../../0-Assets/field-sync/api-type-sync/profile-types';
import formatRelativeDate from '../../1-Utilities/dateFormat';

export const getPrayerTagClassName = (tag:string):string =>
    `search-item-tag search-item-tag--${tag.toLowerCase()}`;

export const getContentTagClassName = (_tag:string, index:number):string =>
    `search-item-tag search-item-tag--${['pink', 'blue', 'yellow'][index % 3]}`;

export const isNewPartnerListItem = (partner:PartnerListItem):partner is NewPartnerListItem =>
    'gender' in partner || 'dateOfBirth' in partner || 'postalCode' in partner || 'walkLevel' in partner;

export const getPartnerDetailDate = (partner:PartnerListItem):string =>
    partner.partnershipDT
        ? formatRelativeDate(partner.partnershipDT, undefined, { shortForm:false, includeHours:false })
        : partner.contractDT
            ? formatRelativeDate(partner.contractDT, undefined, { shortForm:false, includeHours:false })
            : '';

export const getAnnouncementDateText = (announcement:CircleAnnouncementListItem):string =>
    announcement.startDate ? formatRelativeDate(new Date(announcement.startDate)) : '';

export const getEventDateText = (event:CircleEventListItem):string =>
    formatRelativeDate(new Date(event.startDate), new Date(event.endDate), { markPassed:true });
