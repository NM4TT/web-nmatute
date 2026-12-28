import type { ContentType } from '#lib/types';

const isPresentValue = (val: string | number | undefined): boolean => {
    return !val || val === "Currently" || val === "Present" || val === "Presente";
}

export const getExperienceDateBounds = (item: {
    start?: string | number;
    end?: string | number;
    roles?: Array<{ start: string | number; end?: string | number }>;
}): { start: number; end?: number } => {
    if (Array.isArray(item.roles) && item.roles.length > 0) {
        const start = Math.min(...item.roles.map(r => Number(r.start)));
        const hasPresent = item.roles.some(r => isPresentValue(r.end));
        const end = hasPresent ? undefined : Math.max(...item.roles.map(r => Number(r.end)));
        return { start, end };
    }

    return {
        start: Number(item.start),
        end: isPresentValue(item.end) ? undefined : Number(item.end),
    };
}

const sortByStartDate = (collection: ContentType[]): ContentType[] => {
    // Return a new sorted array without modifying the original collection
    return [...collection].sort((a, b) => getExperienceDateBounds(b).start - getExperienceDateBounds(a).start);
}

const calculateDuration = (startDate: Date, endDate?: Date, lang: 'en' | 'es' = 'en'): string => {
    const end = endDate || new Date();

    let totalMonths = (end.getUTCFullYear() - startDate.getUTCFullYear()) * 12;
    totalMonths += end.getUTCMonth() - startDate.getUTCMonth();

    let duration = "";

    if (totalMonths < 1) {
        duration = lang === 'es' ? "Menos De Un Mes" : "Less Than A Month";
    } else {
        const years = Math.floor(totalMonths / 12);
        const months = totalMonths % 12;

        if (years > 0) {
            if (lang === 'es') {
                duration += `${years} año${years > 1 ? "s" : ""}`;
            } else {
                duration += `${years} year${years > 1 ? "s" : ""}`;
            }
        }
        if (months > 0) {
            if (duration.length > 0) duration += " ";
            if (lang === 'es') {
                duration += `${months} mes${months > 1 ? "es" : ""}`;
            } else {
                duration += `${months} month${months > 1 ? "s" : ""}`;
            }
        }
    }

    return duration;
}

const formatDateRange = (
    start: string | number,
    end: string | number | undefined,
    lang: 'en' | 'es' = 'en'
): { start: string; end: string; difference: string } => {
    const monthNames = lang === 'es' ? [
        "Ene", "Feb", "Mar", "Abr", "May", "Jun", 
        "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"
    ] : [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const startUnixTime = Number(start);
    const startDate = new Date(startUnixTime * 1000);
    const formattedStart = `${monthNames[startDate.getUTCMonth()]} ${startDate.getUTCFullYear()}`;
    
    if (isPresentValue(end)) {
        return {
            start: formattedStart,
            end: lang === 'es' ? "Presente" : "Present",
            difference: calculateDuration(startDate, undefined, lang)
        };
    }

    const endUnixTime = Number(end);
    const endDate = new Date(endUnixTime * 1000);
    const formattedEnd = `${monthNames[endDate.getUTCMonth()]} ${endDate.getUTCFullYear()}`;

    return {
        start: formattedStart,
        end: formattedEnd,
        difference: calculateDuration(startDate, endDate, lang),
    };
}

const formatDates = (item: ContentType, lang: 'en' | 'es' = 'en'): ContentType | undefined => {
    if (Array.isArray(item.roles) && item.roles.length > 0) {
        const bounds = getExperienceDateBounds(item);
        const companyDates = formatDateRange(bounds.start, bounds.end, lang);
        const formattedRoles = [...item.roles]
            .sort((a, b) => Number(b.start) - Number(a.start))
            .map(r => ({
                ...r,
                ...formatDateRange(r.start, r.end, lang),
            }));

        return {
            ...item,
            ...companyDates,
            roles: formattedRoles,
        };
    }

    return {
        ...item,
        ...formatDateRange(item.start ?? 0, item.end, lang),
    };
}

export const formatItemDates  = (collection: ContentType[], lang: 'en' | 'es' = 'en'): ContentType[] => {
    const sortedData = sortByStartDate(collection);
    const formattedData = sortedData.map(item => {
        let formatedItem = formatDates(item, lang);
        if (!formatedItem) {
            return item
        }
        return formatedItem;
    })
    return formattedData;
}

export const formatEarnedDate = (timestamp: number, lang: 'en' | 'es' = 'en'): string => {
    const monthNames = lang === 'es' ? [
        "Ene", "Feb", "Mar", "Abr", "May", "Jun", 
        "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"
    ] : [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const date = new Date(timestamp * 1000);
    return `${monthNames[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export const formatNumericDate = (val: number | string | undefined, lang: string = 'en'): string => {
    if (!val || val === 'Currently' || val === 'Present' || val === 'Presente') {
        return lang === 'es' ? 'Presente' : 'Present';
    }
    const num = Number(val);
    if (isNaN(num)) return String(val);

    const date = new Date(num * 1000);
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    return `${month}/${year}`;
}

