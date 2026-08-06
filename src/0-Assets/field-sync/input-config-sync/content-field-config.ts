/***** ONLY DEPENDENCY: ./inputField - Define all other types locally *****/

/*******************************************************
*      CONTENT ARCHIVE FIELD CONFIGURATION FILE
* Sync across all repositories: server, portal
*******************************************************/
    
/***************************************
*    PROFILE TYPES AND DEPENDENCIES
****************************************/
//Note: enums must have matching values to cast (string as Enum) or define (Enum[string]) equally

export enum ContentTypeEnum {
    VIDEO = 'VIDEO',
    ARTICLE = 'ARTICLE',
    IMAGE = 'IMAGE',
    POST = 'POST',
    CUSTOM = 'CUSTOM'
}

export enum ContentSourceEnum {
    YOUTUBE = 'YOUTUBE',
    GOT_QUESTIONS = 'GOT_QUESTIONS',
    BIBLE_PROJECT = 'BIBLE_PROJECT',
    THROUGH_THE_WORD = 'THROUGH_THE_WORD',
    FACEBOOK = 'FACEBOOK',
    INSTAGRAM = 'INSTAGRAM',
    PINTEREST = 'PINTEREST',
    TIKTOK = 'TIKTOK',
    X_TWITTER = 'X_TWITTER',
    CUSTOM = 'CUSTOM'
}

//TS can't extend enum, but object operates similar
export const ContentSearchFilterEnum = {
    ...ContentSourceEnum,
    NONE: 'NONE',
    MOBILE: 'MOBILE',
}
export enum ContentSearchRefineEnum {
    ALL = 'ALL',                     //default search all fields
    ID = 'ID',
    RECORDER_ID = 'RECORDER_ID',
    TYPE = 'TYPE',
    SOURCE = 'SOURCE',
    KEYWORD = 'KEYWORD',
    DESCRIPTION = 'DESCRIPTION',
    NOTES = 'NOTES'
}