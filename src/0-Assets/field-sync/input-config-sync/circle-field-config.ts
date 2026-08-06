/***** ONLY DEPENDENCY: ./inputField - Define all other types locally *****/
import InputField, { DATE_REGEX, InputSelectionField, InputType, PLAIN_TEXT_REGEX } from './inputField';

/*******************************************************
*        CIRCLE FIELD CONFIGURATION FILE
* Sync across all repositories: server, portal
*******************************************************/
    
/***************************************
*    CIRCLE TYPES AND DEPENDENCIES
****************************************/
//Note: enums must have matching values to cast (string as Enum) or define (Enum[string]) equally
//Extends: DATABASE_CIRCLE_STATUS_ENUM
export enum CircleStatusEnum {
    LEADER = 'LEADER',
    MEMBER = 'MEMBER',
    INVITE = 'INVITE',
    REQUEST = 'REQUEST',
    NON_MEMBER = 'NON_MEMBER',
    CONNECTED = 'CONNECTED',          //MEMBER && INVITE && REQUEST
    AVAILABLE = 'AVAILABLE',          //INVITE && NON_MEMBER
    NONE = 'NONE'                     //skip filtering
}

export enum CircleSearchRefineEnum {
    ALL = 'ALL',                     //default search all fields
    ID = 'ID',                       //circleID exact match
    MEMBER_ID = 'MEMBER_ID',         //Any relation or leader
    NAME = 'NAME',
    DESCRIPTION = 'DESCRIPTION',
    NAME_DESCRIPTION = 'NAME_DESCRIPTION',
    LEADER = 'LEADER',
    LOCATION = 'LOCATION'
}
