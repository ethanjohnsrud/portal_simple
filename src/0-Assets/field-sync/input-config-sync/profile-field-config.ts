/***** ONLY DEPENDENCY: ./inputField - Define all other types locally *****/
import InputField, { ENVIRONMENT_TYPE, InputType, InputRangeField, InputSelectionField, PLAIN_TEXT_REGEX, DATE_REGEX } from './inputField';

/*******************************************************
*        PROFILE FIELD CONFIGURATION FILE
* Sync across all repositories: server, portal, mobile
*******************************************************/

export const EMAIL_REGEX = new RegExp(/^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()\.,;\s@\"]+\.{0,1})+([^<>()\.,;:\s@\"]{2,}|[\d\.]+))$/);

export const PASSWORD_REGEX_DEV = new RegExp(/^.{5,}$/);
export const PASSWORD_VALIDATION_MESSAGE_DEV = "Minimum 5 characters";


/***************************************
*    PROFILE TYPES AND DEPENDENCIES
****************************************/
//Note: enums must have matching values to cast (string as Enum) or define (Enum[string]) equally
export enum ModelSourceEnvironmentEnum { //Allowed Interactions:
    DEVELOPMENT = 'DEVELOPMENT',         //DEVELOPMENT, MOCK
    MOCK = 'MOCK',                       //DEVELOPMENT, MOCK, INTERNAL
    INTERNAL = 'INTERNAL',               //MOCK, INTERNAL
    PRODUCTION = 'PRODUCTION'            //PRODUCTION
}

export enum GenderEnum {
    MALE = 'MALE',
    FEMALE = 'FEMALE'
}

export enum RoleEnum {
    REPORTED = 'REPORTED',                     // Restricted account pending administrative review for flagged behavior.
    INACTIVE = 'INACTIVE',                     // Permanently or indefinitely disabled account with no app access.
    DEMO_USER = 'DEMO_USER',                   // Temporary trial user with limited access.
    USER = 'USER',                             // Standard user role with access to mobile app features only.
    TEST_USER = 'TEST_USER',                   // Internal role for QA to stay separate from production users.
    DEVELOPER = 'DEVELOPER',                   // Technical role with developer tooling access.
    CONTENT_APPROVER = 'CONTENT_APPROVER',     // Role permitted to review and approve published content.
    ADMIN = 'ADMIN'                            // All access and privileges.
}

export const GENERAL_USER_ROLES:RoleEnum[] = [RoleEnum.USER, RoleEnum.TEST_USER, RoleEnum.DEMO_USER];


export enum UserSearchRefineEnum {
    ALL = 'ALL',                     //default search all fields
    ID = 'ID',                       //userID exact match
    NAME = 'NAME',                   //firstname, lastname, displayname
    EMAIL = 'EMAIL',
    NOTES = 'NOTES',
    LOCATION = 'LOCATION'
}

//Sync with DATABASE_PARTNER_STATUS_ENUM
export enum PartnerStatusEnum {
    PARTNER = 'PARTNER',
    PENDING_CONTRACT_BOTH = 'PENDING_CONTRACT_BOTH',
    PENDING_CONTRACT_USER = 'PENDING_CONTRACT_USER',
    PENDING_CONTRACT_PARTNER = 'PENDING_CONTRACT_PARTNER',
    ENDED = 'ENDED',
    FAILED = 'FAILED'
}


/*****************************************
*   FIELD LISTS: LOGIN | SIGNUP | EDIT
* Used for dynamic display and privileges
******************************************/

export const EDIT_PROFILE_FIELDS:InputField[] = [
    new InputField({title: 'First Name', field: 'firstName', type: InputType.TEXT, required: true, length:{min:1, max:30}, validationRegex:PLAIN_TEXT_REGEX }),
    new InputField({title: 'Last Name', field: 'lastName', type: InputType.TEXT, required: true, length:{min:1, max:30}, validationRegex:PLAIN_TEXT_REGEX }),
    new InputField({title: 'Public Name', field: 'displayName', type: InputType.TEXT, required: true, unique: true, length:{min:5, max:15}, validationRegex: PLAIN_TEXT_REGEX }),
    new InputField({title: 'Password', field: 'password', type: InputType.PASSWORD, required: false, validationRegex: PASSWORD_REGEX_DEV, validationMessage: PASSWORD_VALIDATION_MESSAGE_DEV, environmentList:[] }),
    new InputField({title: 'Verify Password', field: 'passwordVerify', type: InputType.PASSWORD, required: false, validationRegex: PASSWORD_REGEX_DEV, validationMessage: 'Must match password field.', environmentList:[] }),
    new InputField({title: 'Postal Code', field: 'postalCode', type: InputType.TEXT, required: true, length:{min:5, max:15}, validationRegex:PLAIN_TEXT_REGEX}),
];

export const getDateYearsAgo = (years:number):Date => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - years);
    return date;
};

export const getDOBMinDate = (role?:RoleEnum):Date => {
    void role;
    return getDateYearsAgo(100);
};

export const getDOBMaxDate = (role?:RoleEnum):Date => {
    void role;
    return getDateYearsAgo(13);
};

export const getShortDate = (date:string|Date):string => {
    const value = typeof date === 'string' ? new Date(date) : date;
    return Number.isNaN(value.getTime()) ? '' : value.toISOString().slice(0, 10);
};

export const EDIT_PROFILE_FIELDS_ADMIN:InputField[] = [...EDIT_PROFILE_FIELDS];
