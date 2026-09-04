

/*********************************
*    ADDITIONAL UTILITY TYPES    *
**********************************/

import { ENVIRONMENT_TYPE } from "../input-config-sync/inputField"
import { ModelSourceEnvironmentEnum, RoleEnum } from "../input-config-sync/profile-field-config"


/* ADMIN DASHBOARD STATISTICS */
export type AdminStatsResponse = {
    generatedDT:string,
    runtimeDurationMS:number,
    environment:ENVIRONMENT_TYPE,
    modelSourceEnvironment:ModelSourceEnvironmentEnum,
    databaseUsageMap:Record<string, DatabaseTableUsage>,
    userStats:DatabaseUserStats,
    partnershipStats:DatabasePartnershipStats,
}

export interface DatabaseTableUsage {
    totalRows:number,
    created24Hours:number,
    created7Days:number,
    created30Days:number,
    modified24Hours:number,
    modified7Days:number,
    modified30Days:number,
}

export interface DatabaseUserStats extends DatabaseTableUsage {
    emailVerified:number,
    walkLevelMap:Record<number, number>,
    roleMap:Partial<Record<RoleEnum, number>>,
    unassignedUsers:number,
}

export type LogDailyTrend = {
    startTimestamp:number,
    total:number,
    unique:number,
    burstEvents:number
}

export enum AnnouncementType {
    IMMEDIATE = 'IMMEDIATE',
    IMPORTANT = 'IMPORTANT',
    ACTION_REQUIRED = 'ACTION_REQUIRED',
    ACTION_RECOMMENDED = 'ACTION_RECOMMENDED',
    INFORMATION = 'INFORMATION',
    OPTIONAL = 'OPTIONAL',
}

export interface DatabasePartnershipStats {
    totalUsers:number,                  // Total users in the selected model source environment.
    usersInPartnerships:number,         // Distinct users currently in active PARTNER relationships.
    unassignedPartners:number,          // Users with partner capacity enabled but no assigned partnerships.

    partnerships:number,                // Total active PARTNER relationships.
    pendingPartnerships:number,         // Total pending relationships awaiting one or both contracts.
    availablePartners:number,           // Users who can still accept at least one more partner.
    
    availablePartnerCapacity:number,    // Sum of all remaining partner slots across users.
    filledPartnerCapacity:number,       // Sum of all occupied partner slots across users.
    
    newUserAverageWaitTimeHours:number, // Average wait time in hours for new unassigned users within 30 days.
    wait24Hours:number,                 // Unassigned users waiting more than 24 hours and up to 7 days.
    wait7Days:number,                   // Unassigned users waiting more than 7 days and up to 30 days.
    acceptedLastWeek:number,          // Partnerships fully accepted in the last 7 days.
    acceptedLastMonth:number,         // Partnerships fully accepted in the last 30 days.
}
