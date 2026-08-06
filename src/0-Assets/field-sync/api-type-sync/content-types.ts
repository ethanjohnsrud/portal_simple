/*********** ONLY DEPENDENCIES FROM DIRECTORY: /field-sync/ ***********/

import { ContentSourceEnum, ContentTypeEnum } from '../input-config-sync/content-field-config';
import { ProfileListItem } from './profile-types';


/***********************************************************************
*                   CONTENT TYPES                                      *
* Sync across all repositories: server, portal, mobile                 *
* Sever:                                                               *
* Portal:                                                              *
* Mobile:                                                              *
************************************************************************/

export interface ContentListItem {
    contentID: number,
    type: ContentTypeEnum,
    source: ContentSourceEnum,
    url: string,
    keywordList: string[],
    title?: string,
    description?: string, 
    image?: string,
    likeCount: number,
    modifiedDT: string,
}

