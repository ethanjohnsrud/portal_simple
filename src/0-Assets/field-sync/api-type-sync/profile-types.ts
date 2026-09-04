/************* ONLY DEPENDENCIES FROM DIRECTORY: /field-sync/ *************/
import { GenderEnum, ModelSourceEnvironmentEnum, PartnerStatusEnum, RoleEnum } from '../input-config-sync/profile-field-config'
import { AnnouncementListItem, CircleAnnouncementListItem, CircleEventListItem, CircleListItem } from './circle-types'
import { ContentListItem } from './content-types';
import { PrayerRequestCommentListItem, PrayerRequestListItem } from './prayer-request-types'

/**************************************************************************
*                   PROFILE TYPES                                         *
* Sync across all repositories: server, portal, mobile                    *
* Server: Additional Types Declared in: 1-api/3-profile/profile-types.mts *
* Portal:                                                                 *
* Mobile:                                                                 *
***************************************************************************/

export interface ProfileListItem {
    userID: number,
    firstName: string,
    displayName: string,
    image?: string,
}

export interface ModeratedProfileListItem extends ProfileListItem {
    moderationStatus:string;
    modifiedDT:Date;
}

export interface PartnerListItem extends ProfileListItem {
    status: PartnerStatusEnum, //Transformed in reference to requesting userID
    contractDT?: Date|string,
    partnershipDT?: Date|string,
}

export interface NewPartnerListItem extends PartnerListItem {
    maxPartners: number,
    gender: GenderEnum,
    dateOfBirth: Date|string,
    walkLevel: number,
    postalCode: string,
}


export interface ProfileResponse extends ProfileListItem {
    modelSourceEnvironment: ModelSourceEnvironmentEnum,
    userRole: RoleEnum,
    lastName: string, 
    email:string,
    isEmailVerified: boolean,
    emailVerifiedDT?: string,
    gender: GenderEnum,
    postalCode: string, 
    dateOfBirth: string,
    maxPartners: number,
    walkLevel: number,
    notes?: string,
    createdDT: string,
    modifiedDT: string,

    userRoleList: RoleEnum[],
    announcementList?: AnnouncementListItem[],
    eventList?: CircleEventListItem[],
    circleList?: CircleListItem[],
    circleInviteList?: CircleListItem[],
    circleRequestList?: CircleListItem[],
    circleAnnouncementList?: CircleAnnouncementListItem[],
    partnerList?: PartnerListItem[],
    partnerPendingUserList?: PartnerListItem[],
    partnerPendingPartnerList?: PartnerListItem[],
    newPrayerRequestList?: PrayerRequestListItem[], //Recipient for dashboard
    ownedPrayerRequestList?: PrayerRequestListItem[], //Not resolved (pending) for which user is the Requestor
    expiringPrayerRequestList?:PrayerRequestListItem[], // Owned prayer requests that are long term but past their set expiration date
    answeredPrayerRequestList?:PrayerRequestListItem[], // Owned prayer requests that are answered (resolved)
    latestPrayerRequestCommentList?: PrayerRequestCommentListItem[], // Comments made by others on owned prayer requests
    recommendedContentList?: ContentListItem[],
    contactList?: ProfileListItem[],
};
