

/*******************
 * DATE FORMATTING
 *******************/
const DAY_OF_WEEK_SHORT:string[] = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
const DAY_OF_WEEK_LONG:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH_SHORT:string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
const MONTH_LONG:string[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const getFutureDate = (date:Date = new Date(), days:number = 0, hours:number = 0):Date => {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + days);
    newDate.setHours(date.getHours() + hours, 0, 0, 0);
    return newDate;
}

export const formatNumberOrdinal = (n:number):string =>
    (n % 10 == 1 && n % 100 != 11) ? n + 'st'
    : (n % 10 == 2 && n % 100 != 12) ? n + 'nd'
    : (n % 10 == 3 && n % 100 != 13) ? n + 'rd'
    : n + 'th';

//Relative Date Rules
const formatRelativeDate = (startDate?:Date|string, endDate?:Date|string, options?:{shortForm?:boolean, includeHours?:boolean, alwaysIncludeMonth?:boolean, markPassed?:boolean}):string => {
    options = {shortForm:true, includeHours:true, alwaysIncludeMonth:false, markPassed:false, ...options}; //Apply defaults & inputted overrides
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let text = '';

    //Handle Date type validations
    if(startDate === undefined || !((startDate instanceof Date) || (typeof startDate === 'string' && (startDate as string).length > 0))
            || (endDate !== undefined && !((endDate instanceof Date) || (typeof endDate === 'string' && (endDate as string).length > 0))))
        return '';

    if(typeof startDate === 'string') startDate = new Date(startDate);
    if(endDate !== undefined && typeof endDate === 'string') endDate = new Date(endDate);
    if(startDate === endDate) endDate = undefined;

    const isPassed:boolean = (options.markPassed === true) && (endDate !== undefined) && (endDate > today);

    //Date is currently onGoing
    let currentlyOnGoing = false;
    if(today > startDate && endDate != undefined && today < endDate) {
        currentlyOnGoing = true;
        text += 'Now';
    }

    //Day of the week
    else if(startDate > getFutureDate(today, -1) && startDate < getFutureDate(today, 1) && (!isPassed || !options.includeHours)) text += 'Today';

    else if(startDate > getFutureDate(today, -2) && startDate < getFutureDate(today, -1)) text += options.shortForm ? 'Ytd' : 'Yesterday';

    else if(startDate > getFutureDate(today, 1) && startDate < getFutureDate(today, 2)) text += options.shortForm ? 'Tom' : 'Tomorrow';

    else if(startDate > getFutureDate(today, -7) && startDate < getFutureDate(today, 7)) text += options.shortForm ? DAY_OF_WEEK_SHORT[startDate.getDay()] : DAY_OF_WEEK_LONG[startDate.getDay()];

    else if(!options.alwaysIncludeMonth && startDate.getMonth() === today.getMonth()) text += formatNumberOrdinal(startDate.getDate());

    else text += options.shortForm ? MONTH_SHORT[startDate.getMonth()] : MONTH_LONG[startDate.getMonth()] + ' ' + formatNumberOrdinal(startDate.getDate());

    text += ' ';

    //Hours
    if(options.includeHours && !currentlyOnGoing && !isPassed) {
        if(startDate.getHours() === 0) text += options.shortForm ? 'Mid' : 'Midnight';
        else if(startDate.getHours() === 12) text += 'Noon';
        else text += `${startDate.getHours() % 12} ${(startDate.getHours() < 12) ? 'AM' : 'PM'}`;
    }


    //End Date Range
    if(endDate !== undefined && !isPassed) {
        const endText:string = formatRelativeDate(endDate, undefined, options);
        const matchingPrefix:string = Array.from(endText).reduce((result, char, index) => (new RegExp(`^${result+char}`).test(text) ? (result + char) : result), '');
        text += ' - ' + endText.substring(matchingPrefix.length);
    }
    else if(isPassed) text += ' - Past';

    return text;
}

const MONTH_SHORT_UPPER = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const formatAbsoluteCardDate = (date:Date | string):string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(d.getTime())) return '';
    return `${MONTH_SHORT_UPPER[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')} ${d.getFullYear()}`;
};

export const formatCommentTimestamp = (date:Date | string):string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(d.getTime())) return '';

    const now = new Date();
    const isToday = d.getDate() === now.getDate()
        && d.getMonth() === now.getMonth()
        && d.getFullYear() === now.getFullYear();

    const hour = d.getHours() % 12 || 12;
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const meridiem = d.getHours() < 12 ? ' AM' : ' PM';
    const time = `${hour}:${minutes}${meridiem}`;

    if (isToday) return `Today At ${time}`;
    return `${MONTH_SHORT_UPPER[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')} At ${time}`;
};

export const formatShortDateTime = (date:Date|string|undefined):string => {
    if (!date) return '';
    const parsed = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(parsed.getTime())) return '';

    const day = parsed.getDate();
    const month = MONTH_SHORT[parsed.getMonth()];
    const hours = String(parsed.getHours()).padStart(2, '0');
    const minutes = String(parsed.getMinutes()).padStart(2, '0');

    return `${day} ${month} ${hours}:${minutes}`;
};

export const formatLongDate = (date:Date | string):string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(d.getTime())) return '';
    return `${d.getDate()} ${MONTH_LONG[d.getMonth()]}, ${d.getFullYear()}`;
};

export const formatDuration = (milliseconds:number):string => {
    if (!milliseconds || milliseconds <= 0) return '0:00.000';

    //Less than 1 hour: minutes:seconds.milliseconds
    if (milliseconds < 3600000) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const ms = Math.floor(milliseconds % 1000);
        return `${minutes}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
    }

    //1 hour or more: X Days X Hours (zero units omitted, singular/plural aware)
    const days = Math.floor(milliseconds / 86400000);
    const hours = Math.floor((milliseconds % 86400000) / 3600000);
    const unit = (value:number, label:string):string => (value === 0 ? '' : `${value} ${label}${value === 1 ? '' : 's'}`);
    return [unit(days, 'Day'), unit(hours, 'Hour')].filter(Boolean).join(' ');
};

export default formatRelativeDate;


export const calculateAge = (date:Date|string):number => {
    if(date === undefined || date === '') date = new Date();
    else if(typeof date === 'string') date = new Date(date);

    return new Date().getFullYear() - date.getFullYear();
};
