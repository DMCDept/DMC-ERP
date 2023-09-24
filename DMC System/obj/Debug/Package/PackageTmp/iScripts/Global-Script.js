const isTruth = (value) => {
    return String(value).toLocaleLowerCase() === 'true' || value === true;
}


const faltyValue = (value) => {
    return value === null || value === undefined || String(value).toLocaleLowerCase() === 'undefined' || value === '' || String(value).toLocaleLowerCase().includes('undefined') || value.lenght === 0;
};


let currentMonth = String(new Date().toLocaleString('default', { month: 'long' })).toLowerCase();
let currentYear = String(new Date().getFullYear());