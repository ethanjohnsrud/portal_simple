import React, { ReactElement, useEffect, useLayoutEffect, useState } from 'react';
import { SearchListKey, SearchListValue, SHOW_TITLE_OPTIONS, SHOW_TITLE_OPTIONS_ADMIN } from './searchList-types';
import SearchDetail, { SearchType, SearchTypeInfo, DisplayItemType, ListItemTypesEnum, LabelListItem } from '../../0-Assets/field-sync/input-config-sync/search-config';
import { LabelItem } from './Items/LabelItem/LabelItem';
import { ProfileItem } from './Items/ProfileItem/ProfileItem';
import { PartnerItem } from './Items/PartnerItem/PartnerItem';
import { CircleItem } from './Items/CircleItem/CircleItem';
import { CircleAnnouncementItem } from './Items/CircleAnnouncementItem/CircleAnnouncementItem';
import { CircleEventItem } from './Items/CircleEventItem/CircleEventItem';
import { PrayerRequestItem } from './Items/PrayerRequestItem/PrayerRequestItem';
import { PrayerRequestCommentItem } from './Items/PrayerRequestCommentItem/PrayerRequestCommentItem';
import { ContentArchiveItem } from './Items/ContentArchiveItem/ContentArchiveItem';
import { CircleAnnouncementListItem, CircleEventListItem, CircleListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import { ContentListItem } from '../../0-Assets/field-sync/api-type-sync/content-types';
import { PrayerRequestCommentListItem, PrayerRequestListItem } from '../../0-Assets/field-sync/api-type-sync/prayer-request-types';
import { PartnerListItem, ProfileListItem } from '../../0-Assets/field-sync/api-type-sync/profile-types';

import './searchList.scss';
import './SearchItemCard/searchItemCard.scss';


const SearchList = ({...props}:{key:any, displayMap:Map<SearchListKey, SearchListValue[]>, defaultDisplayTitleKeySearch?:string, defaultDisplayTitleList?:string[], headerChildren?:ReactElement[], footerChildren?:ReactElement[]}) => {

    const [displayList, setDisplayList] = useState<SearchListValue[]>([]);
    const [selectedKey, setSelectedKey] = useState<SearchListKey>(new SearchListKey({displayTitle: 'Default'}));
    const [selectedKeyTitle, setSelectedKeyTitle] = useState<string>('Default'); //Sync state for <select><option> component
    const [searchButtonCache, setSearchButtonCache] = useState<Map<string, SearchListValue>|undefined>(undefined); //Quick pairing for accurate button options
    const [searchRefine, setSearchRefine] = useState<string>('ALL');
    const [searchTerm, setSearchTerm] = useState<string>('');
    void searchButtonCache;
    void searchRefine;

    const getKey = (keyTitle:string = selectedKey.displayTitle):SearchListKey => Array.from(props.displayMap.keys()).find((k) => k.displayTitle === keyTitle) || new SearchListKey({displayTitle: 'Default'});
    const getList = (keyTitle:string = selectedKey.displayTitle):SearchListValue[] => props.displayMap.get(getKey(keyTitle)) || [];
    const getSearchDetail = (searchType:SearchType = selectedKey.searchType):SearchTypeInfo<DisplayItemType> => SearchDetail[searchType] || SearchDetail[SearchType.NONE];

    /* Sync state for <select><option> component */
    useEffect(() => {
        setSelectedKeyTitle(selectedKey.displayTitle);
    }, [selectedKey]);

    /*****************
     *  Default List
     * ****************/
    useLayoutEffect(() => {        
        //Assemble defaultList of SearchListValue from all categories referenced in props.defaultDisplayTitleList
        const defaultList:SearchListValue[] = [];       
        Array.from(props.displayMap.entries())
            .filter(([key, itemList]) => (props.defaultDisplayTitleList === undefined || Array.from(props.defaultDisplayTitleList).includes(key.displayTitle)))
            .sort(([keyA], [keyB]) => (props.defaultDisplayTitleList?.indexOf(keyA.displayTitle) || 0) - (props.defaultDisplayTitleList?.indexOf(keyB.displayTitle) || 0))
            .forEach(([key, itemList]) => {
                if(itemList.length > 0) {
                    defaultList.push(new SearchListValue({displayType: ListItemTypesEnum.LABEL, displayItem: key.displayTitle, onClick: (id:number, item:DisplayItemType)=>onOptionSelection(key.displayTitle)}))
                    defaultList.push(...itemList);
                }
            });

        //No matches for defaultDisplayTitleList -> display first list
        const firstEntry:[SearchListKey, SearchListValue[]] | undefined = (defaultList.length === 0) ? Array.from(props.displayMap.entries()).find(([key, itemList]) => itemList.length > 0) : undefined;
        if(firstEntry !== undefined) {
                defaultList.push(...firstEntry[1]);
                setSelectedKey(firstEntry[0] || new SearchListKey({displayTitle: 'Default'}));

        //Default to First display Title (Even for multi display of multiple categories)
        } else if(props.defaultDisplayTitleList !== undefined && props.defaultDisplayTitleList.length > 0) {
            setSelectedKey(getKey(props.defaultDisplayTitleKeySearch || props.defaultDisplayTitleList[0]));
        }
        setDisplayList(defaultList);

    },[props.displayMap, props.defaultDisplayTitleKeySearch, props.defaultDisplayTitleList]);


    /********************
     *  Input Handlers
     * ******************/
    const onOptionSelection = (keyTitle:string) => {
        setSelectedKey(getKey(keyTitle));
        setDisplayList(getList(keyTitle));
        setSearchTerm('');
    }

    const onSearchInput = (event:React.FormEvent<HTMLInputElement>) => {
        const value:string = event.currentTarget.value || '';
        setSearchTerm(value);
        // if(value.length >= SEARCH_MIN_CHARS) searchExecute(value);
    }

    const getSearchTypeTitleList = ():string[] => 
        Array.from(props.displayMap.keys() || [])
            .filter(key => Array.from(props.displayMap.get(key) || []).length > 0 
                    || SHOW_TITLE_OPTIONS.includes(key.displayTitle)
                    || SHOW_TITLE_OPTIONS_ADMIN.includes(key.displayTitle))
            .map(key => key.displayTitle);

    return (
        <div key={props.key} id='search-side-component' >
            {props.headerChildren ?? <></>}

            <div id='search-header'>
                <select id='search-header-menu' className='title' onChange={({ target: { value } }) => onOptionSelection(value)} value={selectedKeyTitle} >
                    {getSearchTypeTitleList().map((displayTitle, index) =>
                        <option key={index} value={displayTitle} >{displayTitle}</option>
                    )}
                </select>
                {(getKey(selectedKeyTitle).searchType !== SearchType.NONE)
                && <div id='search-header-search'>
                        <input id='search-header-field' value={searchTerm} onChange={onSearchInput} onKeyDown={(e)=>{}} type='text' placeholder={SearchDetail[selectedKey.searchType].displayTitle}/>
                        <select id='search-header-refine' className='title' onChange={({ target: { value } }) => setSearchRefine(value)} defaultValue='ALL'>
                            {[...SearchDetail[selectedKey.searchType].searchRefineList].map((value, index) =>
                                <option key={index} value={value} >{value?.charAt(0) || ''}{value?.toLowerCase()?.replaceAll('_', ' & ')?.substring(1,4) || ''}</option>
                            )}             
                        </select>
                    </div>}
            </div>

            <div id='search-list'>
                {displayList.map((item:SearchListValue, index) => 
                    item.displayType === ListItemTypesEnum.LABEL ?
                        <LabelItem key={`${props.key}+${index}`} {...item} label={item.displayItem as LabelListItem} onClick={item.onClick} />

                    : item.displayType === ListItemTypesEnum.USER ? 
                        <ProfileItem key={`${props.key}+${index}`} {...item} user={item.displayItem as ProfileListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : item.displayType === ListItemTypesEnum.PARTNER ? 
                        <PartnerItem key={`${props.key}+${index}`} {...item} partner={item.displayItem as PartnerListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : item.displayType === ListItemTypesEnum.CIRCLE ? 
                        <CircleItem key={`${props.key}+${index}`} {...item} circle={item.displayItem as CircleListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : item.displayType === ListItemTypesEnum.CIRCLE_ANNOUNCEMENT ? 
                        <CircleAnnouncementItem key={`${props.key}+${index}`} {...item} circleAnnouncement={item.displayItem as CircleAnnouncementListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : item.displayType === ListItemTypesEnum.CIRCLE_EVENT ? 
                        <CircleEventItem key={`${props.key}+${index}`} {...item} circleEvent={item.displayItem as CircleEventListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : item.displayType === ListItemTypesEnum.PRAYER_REQUEST ? 
                        <PrayerRequestItem key={`${props.key}+${index}`} {...item} prayerRequest={item.displayItem as PrayerRequestListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />
                        
                    : item.displayType === ListItemTypesEnum.PRAYER_REQUEST_COMMENT ? 
                        <PrayerRequestCommentItem key={`${props.key}+${index}`} {...item} prayerRequestComment={item.displayItem as PrayerRequestCommentListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : item.displayType === ListItemTypesEnum.CONTENT_ARCHIVE ? 
                        <ContentArchiveItem key={`${props.key}+${index}`} {...item} content={item.displayItem as ContentListItem} onClick={item.onClick} onPrimaryButtonClick={item.onPrimaryButtonCallback} onAlternativeButtonClick={item.onAlternativeButtonCallback} />

                    : <div key={`${props.key}+${index}`}>ERROR</div>                    
                )}
            </div>            

            {props.footerChildren ?? <></>}
        </div>
    );
}

export default SearchList;
