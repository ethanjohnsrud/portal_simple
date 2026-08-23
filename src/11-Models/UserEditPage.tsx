import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { CircleListItem } from '../0-Assets/field-sync/api-type-sync/circle-types';
import type { PrayerRequestListItem } from '../0-Assets/field-sync/api-type-sync/prayer-request-types';
import type { NewPartnerListItem, PartnerListItem, ProfileListItem, ProfileResponse } from '../0-Assets/field-sync/api-type-sync/profile-types';
import InputField from '../0-Assets/field-sync/input-config-sync/inputField';
import { EDIT_PROFILE_FIELDS } from '../0-Assets/field-sync/input-config-sync/profile-field-config';
import { DisplayItemType, ListItemTypesEnum, SearchType } from '../0-Assets/field-sync/input-config-sync/search-config';
import { notify, processAJAXError } from '../1-Utilities/hooks';
import { assembleRequestBody } from '../1-Utilities/utilities';
import { ModelPopUpAction, PageState, ToastStyle } from '../100-App/app-types';
import FormInput from '../2-Widgets/Form/FormInput';
import SearchList from '../2-Widgets/SearchList/SearchList';
import { SearchListKey, SearchListValue } from '../2-Widgets/SearchList/searchList-types';
import { ProfileImage } from '../2-Widgets/ImageWidgets';
import { SAMPLE_PROFILE_RESPONSE } from '../0-Assets/sample-user-response';
import { openProfileDisplay } from '../1-Utilities/displayNavigation';

import '../2-Widgets/Form/form.scss';


const DEFAULT_DISPLAY_TITLE_LIST:string[] = ['Contacts', 'Partners', 'Circles', 'Prayer Request'];

const createUserEditInputMap = (profile:ProfileResponse, fields:InputField[]):Map<string, any> => {
    const inputMap = new Map<string, any>();

    fields.forEach((field) => {
        inputMap.set(field.field, profile[field.field as keyof ProfileResponse] ?? field.value);
    });

    return inputMap;
};

const UserEditPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const userID:number = 1;
    const [userProfile, setUserProfile] = useState<ProfileResponse>(SAMPLE_PROFILE_RESPONSE);

    const userAccessProfileList:ProfileListItem[] = SAMPLE_PROFILE_RESPONSE.contactList || [];
    const userContactList:ProfileListItem[] = SAMPLE_PROFILE_RESPONSE.contactList || [];
    const userCircleList:CircleListItem[] = SAMPLE_PROFILE_RESPONSE.circleList || [];
    const userCircleInviteList:CircleListItem[] = SAMPLE_PROFILE_RESPONSE.circleInviteList || [];
    const userCircleRequestList:CircleListItem[] = SAMPLE_PROFILE_RESPONSE.circleRequestList || [];
    const userPartnerList:PartnerListItem[] = SAMPLE_PROFILE_RESPONSE.partnerList || [];
    const userPartnerPendingUserList:PartnerListItem[] = SAMPLE_PROFILE_RESPONSE.partnerPendingUserList || [];
    const userPartnerPendingPartnerList:PartnerListItem[] = SAMPLE_PROFILE_RESPONSE.partnerPendingPartnerList || [];
    const userPrayerRequestList:PrayerRequestListItem[] = SAMPLE_PROFILE_RESPONSE.ownedPrayerRequestList || [];

    const EDIT_FIELDS:InputField[] = EDIT_PROFILE_FIELDS;

    const [inputMap, setInputMap] = useState<Map<string, any>>(new Map());
    const [editingUserID, setEditingUserID] = useState<number>(userID);
    const [viewState] = useState<PageState>(PageState.VIEW);
    const [newPartner, setNewPartner] = useState<PartnerListItem|NewPartnerListItem|undefined>(undefined);

    //SearchList Cache unique for editingUserID
    const [defaultDisplayTitleList, setDefaultDisplayTitleList] = useState<string[]>(DEFAULT_DISPLAY_TITLE_LIST);
    const [contactList, setContactList] = useState<ProfileListItem[]>(userContactList);
    const [memberCircleList, setMemberCircleList] = useState<CircleListItem[]>(userCircleList);
    const [circleInviteList, setCircleInviteList] = useState<CircleListItem[]>(userCircleInviteList);
    const [circleRequestList, setCircleRequestList] = useState<CircleListItem[]>(userCircleRequestList);
    const [partnerList, setPartnerList] = useState<PartnerListItem[]>(userPartnerList);
    const [partnerPendingUserList, setPartnerPendingUserList] = useState<PartnerListItem[]>(userPartnerPendingUserList);
    const [partnerPendingPartnerList, setPartnerPendingPartnerList] = useState<PartnerListItem[]>(userPartnerPendingPartnerList);
    const [availablePartnerList, setAvailablePartnerList] = useState<NewPartnerListItem[]>([]);
    const [prayerRequestList, setPrayerRequestList] = useState<PrayerRequestListItem[]>(userPrayerRequestList);

    useEffect(() => {
        setEditingUserID(userProfile.userID);
        setInputMap(createUserEditInputMap(userProfile, EDIT_FIELDS));
        setDefaultDisplayTitleList(DEFAULT_DISPLAY_TITLE_LIST);
        setContactList(userContactList);
        setMemberCircleList(userCircleList);
        setCircleInviteList(userCircleInviteList);
        setCircleRequestList(userCircleRequestList);
        setPartnerList(userPartnerList);
        setPartnerPendingUserList(userPartnerPendingUserList);
        setPartnerPendingPartnerList(userPartnerPendingPartnerList);
        setAvailablePartnerList([]);
        setPrayerRequestList(userPrayerRequestList);
    }, [
        EDIT_FIELDS,
        DEFAULT_DISPLAY_TITLE_LIST,
        userCircleInviteList,
        userCircleList,
        userContactList,
        userPartnerList,
        userPartnerPendingPartnerList,
        userPartnerPendingUserList,
        userPrayerRequestList,
        userProfile,
        userCircleRequestList,
    ]);

    /***************************
     *   Edit Field Handlers
     * *************************/
    const getInputField = (field:string):any|undefined => inputMap.get(field) ?? EDIT_FIELDS.find((f) => f.field === field)?.value;

    const setInputField = (field:string, value:any):void => {
        setInputMap((currentMap) => {
            const nextMap = new Map(currentMap);
            nextMap.set(field, value);
            return nextMap;
        });
    };


    const updatePopUpAction = (action:ModelPopUpAction):void => {
        notify(`${action || 'Action'} is disabled in the stripped profile view`, ToastStyle.INFO);
    };

    const makeEditRequest = async():Promise<void> => {
        try {
            const requestBody = assembleRequestBody(EDIT_FIELDS, inputMap) as Partial<ProfileResponse>;
            const nextProfile:ProfileResponse = {
                ...userProfile,
                ...requestBody,
                modifiedDT: new Date().toISOString(),
            };

            setUserProfile(nextProfile);

            if (typeof nextProfile.displayName === 'string') {
                window.localStorage.setItem('displayName', nextProfile.displayName);
            }
            if (typeof nextProfile.image === 'string') {
                window.localStorage.setItem('profileImage', nextProfile.image);
            }

            notify('PATCH stubbed for stripped profile page', ToastStyle.SUCCESS);
        } catch (error) {
            processAJAXError(error as any);
        }
    };


    /*****************************
     * REDIRECT LINKED UTILITIES *
     *****************************/
    const redirectToProfile = (redirectUserID:number):void => {
        openProfileDisplay(navigate, location, redirectUserID);
    };

    const redirectToCircle = (redirectCircleID:number):void => {
        notify(`Circle ${redirectCircleID} preview is unavailable in this build`, ToastStyle.INFO);
    };

    const redirectToPrayerRequest = (prayerRequestItem:PrayerRequestListItem):void => {
        notify(`Prayer Request ${prayerRequestItem.prayerRequestID} preview is unavailable`, ToastStyle.INFO);
    };


    /*********************
     *   RENDER DISPLAY
     * *******************/
    return (
        <div id='edit-profile' className='form-page form-page-stretch'>
            {(viewState === PageState.VIEW) &&
                <FormInput
                    key={editingUserID}
                    pageViewState={viewState}
                    getIDField={() => ({modelIDField: 'userID', modelID: editingUserID})}
                    validateUniqueFields={true}
                    getInputField={getInputField}
                    setInputField={setInputField}
                    FIELDS={EDIT_FIELDS}
                    onSubmitText='Save Changes'
                    onSubmitCallback={makeEditRequest}
                    alternativeButtonList={[{ text:'Delete Profile', onClick:() => updatePopUpAction(ModelPopUpAction.DELETE) }]}
                    headerChildren={[
                        <div key='user-edit-header' className='form-header-vertical'>
                            <div className='form-header-detail-box'>
                                <h1 className='name'>{getInputField('firstName')} {getInputField('lastName')}</h1>
                                <label className='title id-left'>{getInputField('displayName')}</label>
                                <span>
                                    {(memberCircleList.length > 0) && <label className='title id-left'>{memberCircleList.length} Circles</label>}
                                    {(partnerList.length > 0) && <label className='title id-left'>{partnerList.length} Partners</label>}
                                </span>
                            </div>
                            <ProfileImage className='form-header-image' src={userProfile.image} />
                            <div className='form-header-horizontal'>
                                <button type='button' className='alternative-button form-header-button' onClick={() => updatePopUpAction(ModelPopUpAction.IMAGE)}>Edit Image</button>
                            </div>
                            <h2>Edit Profile</h2>
                        </div>,
                    ]}
                />}

            {(viewState === PageState.VIEW) &&
                <SearchList
                    key={`UserEdit-${editingUserID}`}
                    defaultDisplayTitleKeySearch={'Contacts'}
                    defaultDisplayTitleList={defaultDisplayTitleList}
                    displayMap={new Map<SearchListKey, SearchListValue[]>([
        [
            new SearchListKey({displayTitle:'Profiles', searchType: SearchType.USER,
                onSearchClick: (id:number) => redirectToProfile(id),
            }),
            [...userAccessProfileList].map((profile:ProfileListItem) => new SearchListValue({displayType: ListItemTypesEnum.USER, displayItem: profile,
                onClick: (id:number) => redirectToProfile(id),
            })),
        ],
        [
            new SearchListKey({displayTitle:'Contacts', searchType: SearchType.CONTACT,
                onSearchClick: (id:number) => redirectToProfile(id),
            }),
            [...contactList].map((profile:ProfileListItem) => new SearchListValue({displayType: ListItemTypesEnum.USER, displayItem: profile,
                onClick: (id:number) => redirectToProfile(id),
            })),
        ],
        [
            new SearchListKey({ displayTitle:'Partners' }),
            [...partnerList].map((profile:PartnerListItem) => new SearchListValue({displayType: ListItemTypesEnum.USER, displayItem: profile,
                onClick: (id:number) => redirectToProfile(id),
                primaryButtonText: 'Leave Partnership',
                onPrimaryButtonCallback: (id:number) => {
                    setPartnerList((list) => list.filter((partner) => partner.userID !== id));
                    notify(`Left Partnership with ${profile.displayName}`, ToastStyle.SUCCESS);
                },
            })),
        ],
        [
            new SearchListKey({ displayTitle:'Pending Partners' }),
            [...partnerPendingUserList].map((partner:PartnerListItem) => new SearchListValue({displayType: ListItemTypesEnum.USER, displayItem: partner,
                onClick: (id:number) => redirectToProfile(id),
                primaryButtonText: 'View Contract',
                onPrimaryButtonCallback: () => setNewPartner(partner),
                alternativeButtonText: 'Decline Partnership',
                onAlternativeButtonCallback: (id:number) => {
                    setPartnerPendingUserList((list) => list.filter((pendingPartner) => pendingPartner.userID !== id));
                    notify(`Declined Partnership with ${partner.displayName}`, ToastStyle.SUCCESS);
                },
            })),
        ],
        [
            new SearchListKey({ displayTitle:'Pending Partner Acceptance' }),
            [...partnerPendingPartnerList].map((partner:PartnerListItem) => new SearchListValue({displayType: ListItemTypesEnum.USER, displayItem: partner,
                onClick: (id:number) => redirectToProfile(id),
                alternativeButtonText: 'Decline Partnership',
                onAlternativeButtonCallback: (id:number) => {
                    setPartnerPendingPartnerList((list) => list.filter((pendingPartner) => pendingPartner.userID !== id));
                    notify(`Declined Partnership with ${partner.displayName}`, ToastStyle.SUCCESS);
                },
            })),
        ],
        [
            new SearchListKey({displayTitle:'Available Partners', searchType: SearchType.NONE,
                onSearchClick: (id:number) => redirectToProfile(id),
                searchPrimaryButtonText: 'Assign Partnership',
                onSearchPrimaryButtonCallback: (id:number, item:DisplayItemType) => setNewPartner(item as PartnerListItem),
            }),
            [...availablePartnerList].map((partner:NewPartnerListItem) => new SearchListValue({displayType: ListItemTypesEnum.PARTNER, displayItem: partner,
                onClick: (id:number) => redirectToProfile(id),
            })),
        ],
        [
            new SearchListKey({displayTitle:'Circles', searchType: SearchType.NONE,
                onSearchClick: (id:number) => redirectToCircle(id),
                searchPrimaryButtonText: 'Join Circle',
                onSearchPrimaryButtonCallback: (id:number, item:DisplayItemType) => {
                    const selectedCircle = item as CircleListItem;
                    setMemberCircleList((list) => [selectedCircle, ...list.filter((circle) => circle.circleID !== id)]);
                    notify(`Joined Circle ${selectedCircle.name}`, ToastStyle.SUCCESS);
                },
            }),
            [...memberCircleList].map((circle:CircleListItem) => new SearchListValue({displayType: ListItemTypesEnum.CIRCLE, displayItem: circle,
                onClick: (id:number) => redirectToCircle(id),
                alternativeButtonText: 'Leave Circle',
                onAlternativeButtonCallback: (id:number) => {
                    setMemberCircleList((list) => list.filter((item) => item.circleID !== id));
                    notify(`Left Circle ${circle.name}`, ToastStyle.SUCCESS);
                },
            })),
        ],
        [
            new SearchListKey({displayTitle:'New Circles', searchType:  SearchType.NONE,
                onSearchClick: (id:number) => redirectToCircle(id),
                searchPrimaryButtonText: 'Request to Join',
                onSearchPrimaryButtonCallback: (id:number, item:DisplayItemType) => {
                    const selectedCircle = item as CircleListItem;
                    setCircleRequestList((list) => [selectedCircle, ...list.filter((circle) => circle.circleID !== id)]);
                    notify(`Request Sent to Join ${selectedCircle.name}`, ToastStyle.SUCCESS);
                },
            }),
            [...circleInviteList].map((circle:CircleListItem) => new SearchListValue({displayType: ListItemTypesEnum.CIRCLE, displayItem: circle,
                onClick: (id:number) => redirectToCircle(id),
                alternativeButtonText: 'Decline',
                onAlternativeButtonCallback: (id:number) => {
                    setCircleInviteList((list) => list.filter((item) => item.circleID !== id));
                    notify(`Declined Circle ${circle.name}`, ToastStyle.SUCCESS);
                },
            })),
        ],
        [
            new SearchListKey({displayTitle:'Pending Circles', searchType: SearchType.NONE,
                onSearchClick: (id:number) => redirectToCircle(id),
                searchPrimaryButtonText: 'Invite',
                onSearchPrimaryButtonCallback: (id:number, item:DisplayItemType) => {
                    const selectedCircle = item as CircleListItem;
                    setCircleInviteList((list) => [selectedCircle, ...list.filter((circle) => circle.circleID !== id)]);
                    notify('Invite Sent', ToastStyle.SUCCESS);
                },
            }),
            [...circleRequestList].map((circle:CircleListItem) => new SearchListValue({displayType: ListItemTypesEnum.CIRCLE, displayItem: circle,
                onClick: (id:number) => redirectToCircle(id),
                alternativeButtonText: 'Decline',
                onAlternativeButtonCallback: (id:number) => {
                    setCircleRequestList((list) => list.filter((item) => item.circleID !== id));
                    notify(`Declined Circle ${circle.name}`, ToastStyle.SUCCESS);
                },
            })),
        ],
        [
            new SearchListKey({displayTitle:'Prayer Request'}),
            [...prayerRequestList].map((prayerRequest:PrayerRequestListItem) => new SearchListValue({displayType: ListItemTypesEnum.PRAYER_REQUEST, displayItem: prayerRequest,
                onClick: () => redirectToPrayerRequest(prayerRequest),
                primaryButtonText: 'Pray',
                onPrimaryButtonCallback: (id:number) => {
                    setPrayerRequestList((list) => list.map((item) => (item.prayerRequestID === id) ? {...item, prayerCount: item.prayerCount + 1} : item));
                    notify('Prayed', ToastStyle.SUCCESS);
                },
            })),
        ],
    ])}
                />}
        </div>
    );
};

export default UserEditPage;
