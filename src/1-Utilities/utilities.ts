import InputField, { ENVIRONMENT_TYPE, InputType } from '../0-Assets/field-sync/input-config-sync/inputField';

export enum CardDisplay {
    PREVIEW = 'PREVIEW',
    DETAILED = 'DETAILED',
}

export enum SCROLL_DIRECTION {
    HORIZONTAL = 'HORIZONTAL',
    VERTICAL = 'VERTICAL',
    GRID = 'GRID',
}

export const getEnvironment = ():ENVIRONMENT_TYPE => ENVIRONMENT_TYPE[process.env.REACT_APP_ENVIRONMENT as keyof typeof ENVIRONMENT_TYPE] || ENVIRONMENT_TYPE.DEVELOPMENT;

export const assembleRequestBody = (EDIT_FIELDS:InputField[], inputMap:Map<string,any>):Object => {
    const requestBody = {};
    inputMap.forEach((value, field) => {
        const inputField:InputField|undefined = EDIT_FIELDS.find((item) => item.field === field);

        if(inputField && inputField.type === InputType.READ_ONLY) {
            return;
        }

        if(value === '') {
            value = null;
        }

        // @ts-ignore dynamic request body assembly
        requestBody[field] = value;
    });
    return requestBody;
};

export const truncateDescription = (description:string, maxLength = 90):{truncated:string; wasTruncated:boolean} => {
    if(description.length <= maxLength) return {truncated: description, wasTruncated: false};

    const truncated = description.slice(0, maxLength);
    const lastSpace = truncated.lastIndexOf(' ');

    return {truncated: truncated.slice(0, lastSpace > 0 ? lastSpace : maxLength), wasTruncated: true};
};
