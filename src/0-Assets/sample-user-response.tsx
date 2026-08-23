import PROFILE_DEFAULT from '../0-Assets/default-images/profile-default.png';
import type { CircleAnnouncementListItem, CircleEventListItem, CircleListItem } from '../0-Assets/field-sync/api-type-sync/circle-types';
import type { ContentListItem } from '../0-Assets/field-sync/api-type-sync/content-types';
import type { PrayerRequestCommentListItem, PrayerRequestListItem } from '../0-Assets/field-sync/api-type-sync/prayer-request-types';
import type { PartnerListItem, ProfileListItem, ProfileResponse } from '../0-Assets/field-sync/api-type-sync/profile-types';
import { CircleStatusEnum } from '../0-Assets/field-sync/input-config-sync/circle-field-config';
import { ContentSourceEnum, ContentTypeEnum } from '../0-Assets/field-sync/input-config-sync/content-field-config';
import { PrayerRequestTagEnum } from '../0-Assets/field-sync/input-config-sync/prayer-request-field-config';
import { GenderEnum, ModelSourceEnvironmentEnum, PartnerStatusEnum, RoleEnum } from '../0-Assets/field-sync/input-config-sync/profile-field-config';
import { getFutureDate } from '../1-Utilities/dateFormat';


export enum SIMPLE_ACTIONS {
    VERIFY = 'VERIFY',
    DISMISS = 'DISMISS',
    VIEW_ALL_PARTNERS = 'VIEW_ALL_PARTNERS',
    VIEW_CONTRACT = 'VIEW_CONTRACT',
    DECLINE = 'DECLINE',
    JOIN = 'JOIN',
    SEARCH_NEW_CIRCLE = 'SEARCH_NEW_CIRCLE',
    SIGN_UP = 'SIGN_UP',
}

export type SimpleActionReference = {
    referenceID:number,
    action:SIMPLE_ACTIONS,
};

/* USERS */
export const USER_1:ProfileListItem = {
    userID: 1,
    firstName: 'Ethan',
    displayName: 'Ethan Carter',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-2.jpg',
};

export const USER_2:ProfileListItem = {
    userID: 2,
    firstName: 'Sophia',
    displayName: 'Sophia Bennett',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-4.jpg',
};

export const USER_3:ProfileListItem = {
    userID: 3,
    firstName: 'Caleb',
    displayName: 'Caleb Morgan',
    image: PROFILE_DEFAULT,
};

export const USER_4:ProfileListItem = {
    userID: 4,
    firstName: 'Noah',
    displayName: 'Noah Walker',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-2.jpg',
};

export const USER_5:ProfileListItem = {
    userID: 5,
    firstName: 'Grace',
    displayName: 'Grace Mitchell',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-4.jpg',
};

export const USER_6:ProfileListItem = {
    userID: 6,
    firstName: 'Liam',
    displayName: 'Liam Brooks',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-male-5.jpg',
};

export const USER_7:ProfileListItem = {
    userID: 7,
    firstName: 'Maya',
    displayName: 'Maya Reynolds',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-user-female-1.jpg',
};

/* CIRCLES */
export const CIRCLE_1:CircleListItem = {
    circleID: 101,
    name: 'Prayer for School',
    description: 'A student circle focused on prayer, encouragement, and support for school needs.',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    status: CircleStatusEnum.MEMBER,
};

export const CIRCLE_2:CircleListItem = {
    circleID: 102,
    name: 'Faith Leaders',
    description: 'A dynamic group strengthening Christian faith through service projects, Bible study, and fellowship.',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    status: CircleStatusEnum.MEMBER,
};

export const CIRCLE_3:CircleListItem = {
    circleID: 103,
    name: 'Vine Followers',
    description: 'A community for young believers growing through prayer, Scripture, service, and shared discipleship.',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    status: CircleStatusEnum.MEMBER,
};

export const CIRCLE_4:CircleListItem = {
    circleID: 104,
    name: 'Morning Prayer Gathering',
    description: 'A welcoming circle for morning prayer, daily encouragement, and building consistent spiritual habits.',
    image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    status: CircleStatusEnum.MEMBER,
};

//For now reuse CircleAnnouncementListItem
const ACCOUNT_ANNOUNCEMENTS:CircleAnnouncementListItem[] = [
    {
        announcementID: 1,
        circleID: -1,
        message: 'Your account has been reported. While under review some features may be restricted.',
        startDate: getFutureDate(new Date(), -2).toISOString(),
        endDate: getFutureDate(new Date(), 28).toISOString(),
    },
    {
        announcementID: 2,
        circleID: -1,
        message: 'Please verify your email to access all features.',
        startDate: getFutureDate(new Date(), -1).toISOString(),
        endDate: getFutureDate(new Date(), 29).toISOString(),
    },
    {
        announcementID: 3,
        circleID: -1,
        message: 'Some account features remain restricted while the moderation review is active.',
        startDate: getFutureDate(new Date(), -3).toISOString(),
        endDate: getFutureDate(new Date(), 27).toISOString(),
    },
    {
        announcementID: 4,
        circleID: -1,
        message: 'Review your profile preferences to keep notifications and privacy settings current.',
        startDate: getFutureDate(new Date(), -4).toISOString(),
        endDate: getFutureDate(new Date(), 26).toISOString(),
    },
];

export const ACCOUNT_ANNOUNCEMENT_ACTIONS:SimpleActionReference[] = [
    { referenceID: 1, action: SIMPLE_ACTIONS.DISMISS },
    { referenceID: 2, action: SIMPLE_ACTIONS.VERIFY },
    { referenceID: 3, action: SIMPLE_ACTIONS.DISMISS },
    { referenceID: 4, action: SIMPLE_ACTIONS.DISMISS },
];

const ACTIVE_PARTNERS:PartnerListItem[] = [
    { ...USER_2, status: PartnerStatusEnum.PARTNER, partnershipDT: getFutureDate(new Date(), -24, -3).toISOString() },
    { ...USER_4, status: PartnerStatusEnum.PARTNER, partnershipDT: getFutureDate(new Date(), -18, -1).toISOString() },
    { ...USER_5, status: PartnerStatusEnum.PARTNER, partnershipDT: getFutureDate(new Date(), -11, -5).toISOString() },
    { ...USER_6, status: PartnerStatusEnum.PARTNER, partnershipDT: getFutureDate(new Date(), -7, -2).toISOString() },
];

const PENDING_USER_PARTNERS:PartnerListItem[] = [
    { ...USER_3, status: PartnerStatusEnum.PENDING_CONTRACT_USER, contractDT: getFutureDate(new Date(), -3, -2).toISOString() },
    { ...USER_5, status: PartnerStatusEnum.PENDING_CONTRACT_USER, contractDT: getFutureDate(new Date(), -6, -4).toISOString() },
    { ...USER_6, status: PartnerStatusEnum.PENDING_CONTRACT_USER, contractDT: getFutureDate(new Date(), -9, -1).toISOString() },
    { ...USER_7, status: PartnerStatusEnum.PENDING_CONTRACT_USER, contractDT: getFutureDate(new Date(), -12, -3).toISOString() },
];

const PENDING_PARTNER_ACCEPTANCE:PartnerListItem[] = [
    { ...USER_4, status: PartnerStatusEnum.PENDING_CONTRACT_PARTNER, contractDT: getFutureDate(new Date(), -2, -5).toISOString() },
    { ...USER_2, status: PartnerStatusEnum.PENDING_CONTRACT_PARTNER, contractDT: getFutureDate(new Date(), -5, -3).toISOString() },
    { ...USER_6, status: PartnerStatusEnum.PENDING_CONTRACT_BOTH, contractDT: getFutureDate(new Date(), -8, -2).toISOString() },
    { ...USER_7, status: PartnerStatusEnum.PENDING_CONTRACT_PARTNER, contractDT: getFutureDate(new Date(), -10, -4).toISOString() },
];

export const PARTNER_CARD_ACTIONS:SimpleActionReference[] = [
    { referenceID: USER_2.userID, action: SIMPLE_ACTIONS.VIEW_ALL_PARTNERS },
    { referenceID: USER_3.userID, action: SIMPLE_ACTIONS.VIEW_CONTRACT },
    { referenceID: USER_4.userID, action: SIMPLE_ACTIONS.DECLINE },
    { referenceID: USER_5.userID, action: SIMPLE_ACTIONS.VIEW_CONTRACT },
    { referenceID: USER_6.userID, action: SIMPLE_ACTIONS.DECLINE },
    { referenceID: USER_7.userID, action: SIMPLE_ACTIONS.VIEW_CONTRACT },
];

const CIRCLES:CircleListItem[] = [CIRCLE_1, CIRCLE_2, CIRCLE_3, CIRCLE_4];

const CIRCLE_INVITES:CircleListItem[] = [
    { ...CIRCLE_1, status: CircleStatusEnum.INVITE },
    { ...CIRCLE_2, status: CircleStatusEnum.INVITE },
    { ...CIRCLE_3, status: CircleStatusEnum.INVITE },
    { ...CIRCLE_4, status: CircleStatusEnum.INVITE },
];

const CIRCLE_REQUESTS:CircleListItem[] = [
    { ...CIRCLE_1, status: CircleStatusEnum.REQUEST },
    { ...CIRCLE_2, status: CircleStatusEnum.REQUEST },
    { ...CIRCLE_3, status: CircleStatusEnum.REQUEST },
    { ...CIRCLE_4, status: CircleStatusEnum.REQUEST },
];

export const CIRCLE_CARD_ACTIONS:SimpleActionReference[] = [
    { referenceID: CIRCLE_1.circleID, action: SIMPLE_ACTIONS.JOIN },
    { referenceID: CIRCLE_2.circleID, action: SIMPLE_ACTIONS.JOIN },
    { referenceID: CIRCLE_3.circleID, action: SIMPLE_ACTIONS.SEARCH_NEW_CIRCLE },
    { referenceID: CIRCLE_4.circleID, action: SIMPLE_ACTIONS.JOIN },
];

const CIRCLE_ANNOUNCEMENTS:CircleAnnouncementListItem[] = [
    {
        announcementID: 301,
        circleID: CIRCLE_1.circleID,
        message: "Welcome to our team! We're excited to have a new member joining us.",
        startDate: getFutureDate(new Date(), -8).toISOString(),
        endDate: getFutureDate(new Date(), 6).toISOString(),
    },
    {
        announcementID: 302,
        circleID: CIRCLE_2.circleID,
        message: 'The next faith leadership gathering begins after the evening prayer meeting.',
        startDate: getFutureDate(new Date(), -6).toISOString(),
        endDate: getFutureDate(new Date(), 8).toISOString(),
    },
    {
        announcementID: 303,
        circleID: CIRCLE_3.circleID,
        message: 'Vine Followers will meet this week for fellowship, Scripture discussion, and prayer.',
        startDate: getFutureDate(new Date(), -4).toISOString(),
        endDate: getFutureDate(new Date(), 10).toISOString(),
    },
    {
        announcementID: 304,
        circleID: CIRCLE_4.circleID,
        message: 'Morning Prayer Gathering will begin fifteen minutes early for new-member introductions.',
        startDate: getFutureDate(new Date(), -2).toISOString(),
        endDate: getFutureDate(new Date(), 12).toISOString(),
    },
];

export const EVENT_LIST:CircleEventListItem[] = [
    {
        eventID: 201,
        circleID: CIRCLE_1.circleID,
        name: 'Christmas Party & End of Semester Celebration',
        description: 'Join us for an exciting gathering with activities, inspiring speakers, prayer, and opportunities to connect with like-minded students.',
        startDate: '2026-09-02T18:00:00.000Z',
        endDate: '2026-09-05T21:00:00.000Z',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    },
    {
        eventID: 202,
        circleID: CIRCLE_2.circleID,
        name: 'Faith and Life Student Weekend',
        description: 'A weekend of worship, practical teaching, service planning, and fellowship for students and young leaders.',
        startDate: '2026-09-11T18:00:00.000Z',
        endDate: '2026-09-13T20:00:00.000Z',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    },
    {
        eventID: 203,
        circleID: CIRCLE_3.circleID,
        name: 'Morning Prayer and Gathering Retreat',
        description: 'A prayer-centered retreat with daily habits workshops, group discussions, and time for spiritual growth.',
        startDate: '2026-09-25T14:00:00.000Z',
        endDate: '2026-09-28T18:00:00.000Z',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    },
    {
        eventID: 204,
        circleID: CIRCLE_4.circleID,
        name: 'Community Prayer and Service Night',
        description: 'An evening of shared prayer, service planning, student testimonies, and practical support for local families.',
        startDate: '2026-09-29T22:00:00.000Z',
        endDate: '2026-09-30T01:00:00.000Z',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
    },
];

export const EVENT_CARD_ACTIONS:SimpleActionReference[] = [
    { referenceID: EVENT_LIST[0].eventID, action: SIMPLE_ACTIONS.SIGN_UP },
    { referenceID: EVENT_LIST[1].eventID, action: SIMPLE_ACTIONS.SIGN_UP },
    { referenceID: EVENT_LIST[2].eventID, action: SIMPLE_ACTIONS.SIGN_UP },
    { referenceID: EVENT_LIST[3].eventID, action: SIMPLE_ACTIONS.SIGN_UP },
];

export const NEW_PRAYER_REQUESTS:PrayerRequestListItem[] = [
    {
        prayerRequestID: 401,
        requestorID: USER_1.userID,
        requestorProfile: USER_1,
        topic: 'Prayer for School',
        description: 'Please pray for our new friend who has just joined us. May they find comfort and support in our community.',
        tagList: [PrayerRequestTagEnum.SELF, PrayerRequestTagEnum.FAMILY, PrayerRequestTagEnum.SCHOOL, PrayerRequestTagEnum.PRAISE],
        prayerCountRecipient: 3,
        prayerCount: 125,
        createdDT: getFutureDate(new Date(), -20).toISOString(),
        modifiedDT: getFutureDate(new Date(), -2).toISOString(),
    },
    {
        prayerRequestID: 402,
        requestorID: USER_2.userID,
        requestorProfile: USER_2,
        topic: 'Support for a New Friend',
        description: 'Please pray that a new student feels welcomed, encouraged, and connected to caring people in the community.',
        tagList: [PrayerRequestTagEnum.FAMILY, PrayerRequestTagEnum.SCHOOL, PrayerRequestTagEnum.PRAISE, PrayerRequestTagEnum.GLOBAL],
        prayerCountRecipient: 4,
        prayerCount: 118,
        createdDT: getFutureDate(new Date(), -17).toISOString(),
        modifiedDT: getFutureDate(new Date(), -3).toISOString(),
    },
    {
        prayerRequestID: 403,
        requestorID: USER_3.userID,
        requestorProfile: USER_3,
        topic: 'Healing and Peace',
        description: 'Please pray for healing, calm conversations, and renewed trust for a family experiencing a difficult week.',
        tagList: [PrayerRequestTagEnum.HEALING, PrayerRequestTagEnum.FAMILY, PrayerRequestTagEnum.SELF, PrayerRequestTagEnum.PRAISE],
        prayerCountRecipient: 5,
        prayerCount: 132,
        createdDT: getFutureDate(new Date(), -14).toISOString(),
        modifiedDT: getFutureDate(new Date(), -4).toISOString(),
    },
    {
        prayerRequestID: 404,
        requestorID: USER_4.userID,
        requestorProfile: USER_4,
        topic: 'Wisdom for Student Leaders',
        description: 'Please pray for wisdom, patience, and unity as student leaders prepare the next gathering and service project.',
        tagList: [PrayerRequestTagEnum.SCHOOL, PrayerRequestTagEnum.PRAISE, PrayerRequestTagEnum.GLOBAL, PrayerRequestTagEnum.SELF],
        prayerCountRecipient: 6,
        prayerCount: 109,
        createdDT: getFutureDate(new Date(), -11).toISOString(),
        modifiedDT: getFutureDate(new Date(), -1).toISOString(),
    },
];

const OWNED_PRAYER_REQUESTS:PrayerRequestListItem[] = [NEW_PRAYER_REQUESTS[0], NEW_PRAYER_REQUESTS[1], NEW_PRAYER_REQUESTS[2], NEW_PRAYER_REQUESTS[3]];
const EXPIRING_PRAYER_REQUESTS:PrayerRequestListItem[] = [NEW_PRAYER_REQUESTS[1], NEW_PRAYER_REQUESTS[2], NEW_PRAYER_REQUESTS[3], NEW_PRAYER_REQUESTS[0]];
const ANSWERED_PRAYER_REQUESTS:PrayerRequestListItem[] = [NEW_PRAYER_REQUESTS[2], NEW_PRAYER_REQUESTS[0], NEW_PRAYER_REQUESTS[1], NEW_PRAYER_REQUESTS[3]];

export const LATEST_COMMENTS:PrayerRequestCommentListItem[] = [
    {
        commentID: 601,
        prayerRequestID: NEW_PRAYER_REQUESTS[0].prayerRequestID,
        commenterProfile: USER_4,
        message: 'Dear Ethan, our Sunday School prayed for you today.',
        likeCount: 14,
        isLikedByRecipient: true,
        createdDT: getFutureDate(new Date(), 0, -2).toISOString(),
        prayerRequest: NEW_PRAYER_REQUESTS[0],
    },
    {
        commentID: 602,
        prayerRequestID: NEW_PRAYER_REQUESTS[1].prayerRequestID,
        commenterProfile: USER_5,
        message: 'Sophia, we are praying that your new friend feels welcomed and supported.',
        likeCount: 11,
        isLikedByRecipient: false,
        createdDT: getFutureDate(new Date(), -1, -4).toISOString(),
        prayerRequest: NEW_PRAYER_REQUESTS[1],
    },
    {
        commentID: 603,
        prayerRequestID: NEW_PRAYER_REQUESTS[2].prayerRequestID,
        commenterProfile: USER_6,
        message: 'Caleb, our group is praying for healing, peace, and steady encouragement.',
        likeCount: 17,
        isLikedByRecipient: true,
        createdDT: getFutureDate(new Date(), -2, -3).toISOString(),
        prayerRequest: NEW_PRAYER_REQUESTS[2],
    },
    {
        commentID: 604,
        prayerRequestID: NEW_PRAYER_REQUESTS[3].prayerRequestID,
        commenterProfile: USER_7,
        message: 'Noah, we are praying for wisdom and unity as the student leaders prepare to serve.',
        likeCount: 9,
        isLikedByRecipient: false,
        createdDT: getFutureDate(new Date(), -3, -1).toISOString(),
        prayerRequest: NEW_PRAYER_REQUESTS[3],
    },
];

export const RECOMMENDED_CONTENT:ContentListItem[] = [
    {
        contentID: 501,
        type: ContentTypeEnum.ARTICLE,
        source: ContentSourceEnum.BIBLE_PROJECT,
        url: '/content/morning-prayer-and-gathering',
        keywordList: ['Spiritual Growth', 'Patience', 'Daily Habits', 'Prayer'],
        title: 'Morning prayer and gathering',
        description: 'A practical guide to beginning the day with prayer, Scripture reflection, and habits that support spiritual growth.',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
        likeCount: 19,
        modifiedDT: getFutureDate(new Date(), -2).toISOString(),
    },
    {
        contentID: 502,
        type: ContentTypeEnum.ARTICLE,
        source: ContentSourceEnum.GOT_QUESTIONS,
        url: '/content/faith-and-life-journal',
        keywordList: ['Faith', 'Community', 'Prayer', 'Reflection'],
        title: 'Faith and Life Journal',
        description: 'Reflection prompts for connecting everyday decisions, patient prayer, and Christian community life.',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
        likeCount: 23,
        modifiedDT: getFutureDate(new Date(), -4).toISOString(),
    },
    {
        contentID: 503,
        type: ContentTypeEnum.VIDEO,
        source: ContentSourceEnum.THROUGH_THE_WORD,
        url: '/content/daily-habits-for-students',
        keywordList: ['Daily Habits', 'Students', 'Encouragement', 'Discipleship'],
        title: 'Daily habits for a growing faith',
        description: 'A short teaching on prayer, patience, and simple habits students can practice throughout the week.',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
        likeCount: 17,
        modifiedDT: getFutureDate(new Date(), -6).toISOString(),
    },
    {
        contentID: 504,
        type: ContentTypeEnum.ARTICLE,
        source: ContentSourceEnum.CUSTOM,
        url: '/content/serving-with-faith',
        keywordList: ['Service', 'Faith', 'Leadership', 'Community'],
        title: 'Serving with faith and patience',
        description: 'A student-focused article on serving others with humility, patience, prayer, and practical leadership.',
        image: 'https://encouragingprayer-userdata-prod.s3.us-east-2.amazonaws.com/demo-circle-1.jpg',
        likeCount: 21,
        modifiedDT: getFutureDate(new Date(), -8).toISOString(),
    },
];

export const SAMPLE_PROFILE_RESPONSE:ProfileResponse = {
    ...USER_1,
    lastName: 'Carter',
    modelSourceEnvironment: ModelSourceEnvironmentEnum.DEVELOPMENT,
    userRole: RoleEnum.USER,
    email: 'ethan.carter@example.com',
    isEmailVerified: false,
    gender: GenderEnum.MALE,
    postalCode: '60615',
    dateOfBirth: '2004-10-14T00:00:00.000Z',
    maxPartners: 3,
    walkLevel: 6,
    notes: 'Demo profile for the portal dashboard mockup.',
    createdDT: getFutureDate(new Date(), -28).toISOString(),
    modifiedDT: getFutureDate(new Date(), -1).toISOString(),
    userRoleList: [RoleEnum.USER, RoleEnum.REPORTED, RoleEnum.DEMO_USER, RoleEnum.TEST_USER],
    announcementList: ACCOUNT_ANNOUNCEMENTS,
    circleList: CIRCLES,
    circleInviteList: CIRCLE_INVITES,
    circleRequestList: CIRCLE_REQUESTS,
    circleAnnouncementList: CIRCLE_ANNOUNCEMENTS,
    eventList: EVENT_LIST,
    partnerList: ACTIVE_PARTNERS,
    partnerPendingUserList: PENDING_USER_PARTNERS,
    partnerPendingPartnerList: PENDING_PARTNER_ACCEPTANCE,
    newPrayerRequestList: NEW_PRAYER_REQUESTS,
    ownedPrayerRequestList: OWNED_PRAYER_REQUESTS,
    expiringPrayerRequestList: EXPIRING_PRAYER_REQUESTS,
    answeredPrayerRequestList: ANSWERED_PRAYER_REQUESTS,
    latestPrayerRequestCommentList: LATEST_COMMENTS,
    recommendedContentList: RECOMMENDED_CONTENT,
    contactList: [USER_2, USER_3, USER_4, USER_7],
};

export const getSampleProfileListItem = (userID:number):ProfileListItem|PartnerListItem|undefined => {
    const profileList:(ProfileListItem|PartnerListItem)[] = [
        ...(SAMPLE_PROFILE_RESPONSE.partnerList || []),
        ...(SAMPLE_PROFILE_RESPONSE.partnerPendingUserList || []),
        ...(SAMPLE_PROFILE_RESPONSE.partnerPendingPartnerList || []),
        ...(SAMPLE_PROFILE_RESPONSE.contactList || []),
        USER_1,
        USER_2,
        USER_3,
        USER_4,
        USER_5,
        USER_6,
        USER_7,
    ];

    return profileList.find((profile) => profile.userID === userID);
};
