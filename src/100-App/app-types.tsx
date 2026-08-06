export enum ToastStyle {
    INFO = 'info',
    WARN = 'warning',
    ERROR = 'error',
    SUCCESS = 'success'
}

export enum PageState {
    VIEW = 'VIEW',
    LOADING = 'LOADING',
    NOT_FOUND = 'NOT_FOUND',
}

export enum ModelPopUpAction {
    NONE = '',
    DELETE = 'delete',
    IMAGE = 'image',
}

export type AppRequestError = {
    message: string,
    response?: {
        data: {
            notification?: string,
            action?: string,
            message?: string,
        },
        status: number,
    }
};
