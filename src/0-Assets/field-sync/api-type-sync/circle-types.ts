/*********** ONLY DEPENDENCIES FROM DIRECTORY: /field-sync/ ***********/

import { CircleStatusEnum } from '../input-config-sync/circle-field-config'
import { PrayerRequestListItem } from './prayer-request-types'
import { ProfileListItem } from './profile-types'
import { AnnouncementType } from './utility-types'

/***********************************************************************
*                   CIRCLE TYPES                                       *
* Sync across all repositories: server, portal, mobile                 *
* Sever: Additional Types Declared in: 1-api/4-circle/circle-types.mts *
* Portal:                                                              *
* Mobile:                                                              *
************************************************************************/

export interface CircleListItem {
    circleID: number,
    name: string,
    description: string,
    image?: string,
    status?: CircleStatusEnum
}


export interface CircleAnnouncementListItem {
    announcementID: number, 
    circleID: number, 
    message?: string,
    startDate?: string,
    endDate?: string, 
};

export interface AnnouncementListItem {
    announcementID: number, 
    message?: string,
    startDate?: string,
    endDate?: string, 
    actionRoute?: string,
    dismissible?: boolean,
    type: AnnouncementType
};

export interface CircleEventListItem {
    eventID: number,
    circleID: number, 
    name: string,
    description: string,
    startDate: string,
    endDate: string,
    image?: string
}
