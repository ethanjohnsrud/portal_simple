import type { ReactNode } from 'react';
import { CircleAnnouncementListItem, CircleEventListItem, CircleListItem } from '../../0-Assets/field-sync/api-type-sync/circle-types';
import { ContentListItem } from '../../0-Assets/field-sync/api-type-sync/content-types';
import { PrayerRequestCommentListItem, PrayerRequestListItem } from '../../0-Assets/field-sync/api-type-sync/prayer-request-types';
import { NewPartnerListItem, PartnerListItem, ProfileListItem } from '../../0-Assets/field-sync/api-type-sync/profile-types';
import { LabelListItem } from '../../0-Assets/field-sync/input-config-sync/search-config';
import { CardDisplay } from '../../1-Utilities/utilities';
import { ImageDefaultEnum } from '../ImageWidgets';

export type SearchItemVariant = 'list' | 'card';

export interface SearchItemActionProps<T> {
    onClick?:(id:number, item:T) => void;
    primaryButtonText?:string;
    onPrimaryButtonClick?:(id:number, item:T) => void;
    alternativeButtonText?:string;
    onAlternativeButtonClick?:(id:number, item:T) => void;
}

export interface SearchItemBaseProps<T> extends SearchItemActionProps<T> {
    variant?:SearchItemVariant;
    display?:CardDisplay;
    className?:string;
}

export interface SearchItemCardProps {
    variant:SearchItemVariant;
    className?:string;
    onClick?:() => void;
    // Bare renders no box of its own (display:contents) so a wrapped
    // dashboard card keeps its exact original frame and flex behavior.
    bare?:boolean;
    children:ReactNode;
}

export interface SearchItemButtonRowProps<T> {
    id:number;
    item:T;
    primaryButtonText?:string;
    onPrimaryButtonClick?:(id:number, item:T) => void;
    alternativeButtonText?:string;
    onAlternativeButtonClick?:(id:number, item:T) => void;
}

export interface SearchItemImageProps {
    src?:string;
    defaultImage:ImageDefaultEnum;
    className?:string;
}

export interface SearchItemTagListProps {
    tags:string[];
    getTagClassName:(tag:string, index:number) => string;
}

export interface LabelItemProps {
    label:LabelListItem;
    onClick?:(id:number, item:LabelListItem) => void;
    variant?:SearchItemVariant;
    display?:CardDisplay;
    className?:string;
}

export interface ProfileItemProps extends SearchItemBaseProps<ProfileListItem> {
    user:ProfileListItem;
}

export interface PartnerItemProps extends SearchItemBaseProps<PartnerListItem> {
    partner:PartnerListItem;
}

export interface CircleItemProps extends SearchItemBaseProps<CircleListItem> {
    circle:CircleListItem;
}

export interface CircleAnnouncementItemProps extends SearchItemBaseProps<CircleAnnouncementListItem> {
    circleAnnouncement:CircleAnnouncementListItem;
}

export interface CircleEventItemProps extends SearchItemBaseProps<CircleEventListItem> {
    circleEvent:CircleEventListItem;
}

export interface PrayerRequestItemProps extends SearchItemBaseProps<PrayerRequestListItem> {
    prayerRequest:PrayerRequestListItem;
}

export interface PrayerRequestCommentItemProps extends SearchItemBaseProps<PrayerRequestCommentListItem> {
    prayerRequestComment:PrayerRequestCommentListItem;
}

export interface ContentArchiveItemProps extends SearchItemBaseProps<ContentListItem> {
    content:ContentListItem;
}
