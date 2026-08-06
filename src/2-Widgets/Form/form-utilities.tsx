import { notify } from '../../1-Utilities/hooks';
import { ToastStyle } from '../../100-App/app-types';

export const testAccountAvailable = async(fields:Map<string, string>):Promise<boolean|undefined> => {
    try {
        const fieldQuery = new URLSearchParams(Array.from(fields.entries())).toString();
        const response = await fetch(`${process.env.REACT_APP_DOMAIN}/resources/available-account?${fieldQuery}`);

        if(response.ok) {
            return true;
        }

        if(response.status === 403) {
            return false;
        }

        throw new Error(`Unexpected response: ${response.status}`);
    } catch (error) {
        notify('Unable to verify account availability.', ToastStyle.ERROR);
        console.error('Bad request; unable to test account availability', fields, error);
        return undefined;
    }
};
