import React, { useState, useRef, DragEvent, useEffect } from 'react';

/* Default Images */
import LOGO from '../0-Assets/brand/logo.png';
import PROFILE_DEFAULT from '../0-Assets/default-images/profile-default.png';
import CIRCLE_DEFAULT from '../0-Assets/default-images/circle-default.png';
import MEDIA_DEFAULT from '../0-Assets/default-images/media-blue.png';
import NOT_FOUND from '../0-Assets/icons/404-icon-black.png';
import EMPTY_TOMB from '../0-Assets/images/404-empty-tomb.png';

export enum ImageDefaultEnum {
    NONE = 'NONE',
    LOGO = 'LOGO',
    PROFILE = 'PROFILE',
    CIRCLE = 'CIRCLE',
    MEDIA = 'MEDIA',
    NOT_FOUND = 'NOT_FOUND',
    EMPTY_TOMB = 'EMPTY_TOMB',
}

export const getDefaultImage = (type?:ImageDefaultEnum):string|undefined => {
    switch (type) {
        case ImageDefaultEnum.NONE:
            return undefined;
        case ImageDefaultEnum.LOGO:
            return LOGO;
        case ImageDefaultEnum.PROFILE:
            return PROFILE_DEFAULT;
        case ImageDefaultEnum.CIRCLE:
            return CIRCLE_DEFAULT;
        case ImageDefaultEnum.MEDIA:
            return MEDIA_DEFAULT;
        case ImageDefaultEnum.EMPTY_TOMB:
            return EMPTY_TOMB;
        default:
            return NOT_FOUND;
    }
}


/***********************************************************
 * General Image Render | Handles Defaults                 *
 * src can be either: URL, Base64, imported (not raw path) *
 ***********************************************************/
export const ImageWidget = (props:{defaultImage?:ImageDefaultEnum, src?:string, defaultSrc?:string, className?:string, style?:React.CSSProperties}):JSX.Element => {
    const defaultImage = props.defaultSrc || getDefaultImage(props.defaultImage);
    const [currentSource, setCurrentSource] = useState<string|undefined>(props.src || defaultImage);
  
    useEffect(() => setCurrentSource(props.src || defaultImage), [props.src]);  

    const handleError = () => setCurrentSource(defaultImage);
  
    return ( <img className={`${props.className || ''}`} style={props.style} src={currentSource} onError={handleError} alt='Image' />);
  };


/***********************************************************
 * Profile Image Render | Handles Defaults                 *
 * src can be either: URL, Base64, imported (not raw path) *
 ***********************************************************/
export const ProfileImage = (props:{defaultUser?:boolean, src?:string, defaultSrc?:string, className?:string, style?:React.CSSProperties}):JSX.Element => {
    const defaultProfile = props.defaultSrc || PROFILE_DEFAULT;
    const profileImageURL = '';  
    const [currentSource, setCurrentSource] = useState<string|undefined>(props.src || (props.defaultUser && profileImageURL) || defaultProfile);

    useEffect(() => {
        setCurrentSource(props.src || (props.defaultUser && profileImageURL) || defaultProfile);
    }, [props.src, props.defaultUser, profileImageURL, props.defaultSrc]);

    //Priority Fallback Sequence
    const handleError = () => {
        if (currentSource === props.src) {
            setCurrentSource(props.defaultUser && profileImageURL ? profileImageURL : defaultProfile);
        } else if (currentSource === profileImageURL) {
            setCurrentSource(defaultProfile);
        } else {
            setCurrentSource(defaultProfile);
        }
    };
  
    return ( <img className={`profile-image ${props.className || ''}`} style={props.style} src={currentSource} onError={handleError} alt='Profile Image' />);
  };


/***********************************************************
 * Circle Image Render | Handles Defaults                  *
 * src can be either: URL, Base64, imported (not raw path) *
 ***********************************************************/
export const CircleImage = (props:{src?:string, defaultSrc?:string, className?:string, style?:React.CSSProperties}):JSX.Element => {
    const defaultCircle = props.defaultSrc || CIRCLE_DEFAULT;
    const [currentSource, setCurrentSource] = useState<string|undefined>(props.src || defaultCircle);

    useEffect(() => setCurrentSource(props.src || defaultCircle), [props.src]);

    const handleError = () => setCurrentSource(defaultCircle);
  
    return ( <img className={`circle-image ${props.className || ''}`} style={props.style} src={currentSource} onError={handleError} alt='Circle Image' />);
  };


/***********************************************************
 * Content Thumbnail Image Render | Handles Defaults                  *
 * src can be either: URL, Base64, imported (not raw path) *
 ***********************************************************/
export const ContentThumbnailImage = (props:{src?:string, defaultSrc:string, className?:string, style?:React.CSSProperties}):JSX.Element => {
    const defaultThumbnail = props.defaultSrc;
    const [currentSource, setCurrentSource] = useState<string|undefined>(props.src || defaultThumbnail);

    useEffect(() => setCurrentSource(props.src || defaultThumbnail), [props.src]);

    const handleError = () => setCurrentSource(defaultThumbnail);
  
    return ( <img className={`thumbnail-image ${props.className || ''}`} style={props.style} src={currentSource} onError={handleError} alt='Thumbnail Image' />);
  };

