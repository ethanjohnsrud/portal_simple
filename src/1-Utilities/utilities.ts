import InputField, { ENVIRONMENT_TYPE, InputType } from '../0-Assets/field-sync/input-config-sync/inputField';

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
