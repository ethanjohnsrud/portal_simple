import { toast } from 'react-toastify';
import { AppRequestError, ToastStyle } from '../100-App/app-types';

import LOGO_ICON from '../0-Assets/brand/logo-icon.png';

export const notify = (text:string, type:ToastStyle = ToastStyle.INFO, callback?:Function) => {
    if(text != undefined && text.length) {
        toast(text, {
            toastId: text,
            type: type,
            icon: () => <img src={LOGO_ICON} style={{marginLeft: '-10px'}} alt='' />,
        });

        if(callback) {
            toast.onChange((value) => {
                if(value.id === text && value.status === 'removed'){
                    console.error('Executing Toast callback for', text);
                    callback();
                }
            });
        }
        console.warn(`TOAST: ${text}`);
    }
};

export const processAJAXError = (error:AppRequestError, callback?:Function) => {
    const status:number = error?.response?.status || 500;
    if(error?.response?.data && 'action' in error?.response?.data)
        console.error(error.message, error?.response?.data.action);
    else
        console.error(error.message, error?.response?.data.notification);

    notify(error?.response?.data.notification || 'Server is Offline',
        (status < 300) ? ToastStyle.SUCCESS
        : (status < 400) ? ToastStyle.INFO
        : (status < 500) ? ToastStyle.WARN
        : ToastStyle.ERROR,
        (status === 401 && callback === undefined && !window.location.pathname.includes('redirect'))
            ? () => window.location.assign('/portal/dashboard')
            : callback);
};
