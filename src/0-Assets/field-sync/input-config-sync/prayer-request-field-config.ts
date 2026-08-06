/***** ONLY DEPENDENCY: ./inputField - Define all other types locally *****/

/***********************************************
*   PRAYER REQUEST FIELD CONFIGURATION FILE    *
* Sync across all repositories: server, portal *
************************************************/
    
/****************************************
*  PRAYER REQUEST TYPES AND DEPENDENCIES
*****************************************/
//Note: enums must have matching values to cast (string as Enum) or define (Enum[string]) equally

export enum PrayerRequestSearchRefineEnum {
    ALL = 'ALL',
    ID = 'ID',
    TITLE = 'TITLE',
    DESCRIPTION = 'DESCRIPTION',
    TAG = 'TAG'
}

//List doesn't sync with database; stored as list of strings stringified as `tagListStringified`
export enum PrayerRequestTagEnum { 
    SELF = 'SELF',
    FAMILY = 'FAMILY',
    SCHOOL = 'SCHOOL',
    HEALING = 'HEALING',
    PRAISE = 'PRAISE',
    GLOBAL = 'GLOBAL'
}
