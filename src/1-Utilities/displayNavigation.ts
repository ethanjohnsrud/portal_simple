import type { Location, NavigateFunction } from 'react-router-dom';

export const openProfileDisplay = (
    navigate:NavigateFunction,
    location:Location,
    userID:number,
):void => {
    const params = new URLSearchParams(location.search);
    params.set('display', `profile:${userID}`);
    navigate({ pathname:location.pathname, search:params.toString() });
};
