import { useState, useId } from 'react';
import NativeDropdown from './NativeDropdown.jsx';

function DateSingleField({label, onChange, col}) {
    const [month, setMonth] = useState("01");
    const [day, setDay] = useState("01");
    const [year, setYear] = useState("2026");
    const id = useId();

    const makeDate = (m, d, y) => {
        console.log(`date choice updated, to ${m}${d}${y}`);
        return `${m}/${d}/${y}`;
    }

    // constructing month, day, year options
    let monthSelectorOptions = [
        {id: 1, label: "Jan", value: "01"},
        {id: 2, label: "Feb", value: "02"},
        {id: 3, label: "Mar", value: "03"},
        {id: 4, label: "Apr", value: "04"},
        {id: 5, label: "May", value: "05"},
        {id: 6, label: "Jun", value: "06"},
        {id: 7, label: "Jul", value: "07"},
        {id: 8, label: "Aug", value: "08"},
        {id: 9, label: "Sep", value: "09"},
        {id: 10, label: "Oct", value: "10"},
        {id: 11, label: "Nov", value: "11"},
        {id: 12, label: "Dec", value: "12"},
    ];


    let daySelectorOptions = [];
    for (let i = 1; i <= 31; i++) {
        let day = i.toString();
        if (i <= 9) day = "0" + day;
        daySelectorOptions.push({
            id: i, label: i.toString(), value: day
        });
    }

    let yearSelectorOptions = [
        {id: 1, label: "2026", value: "2026"},
        {id: 2, label: "2025", value: "2025"},
        {id: 3, label: "2024", value: "2024"}
    ];

    return (
        <div style={{ display: "flex", flexDirection: "row", gap: "4px" }}>
            <label>{label}</label>
            <NativeDropdown onUpdateChoice={(m) => {setMonth(m); onChange(makeDate(m, day, year)); }} options={monthSelectorOptions} />
            <NativeDropdown onUpdateChoice={(d) => {setDay(d); onChange(makeDate(month, d, year)); }} options={daySelectorOptions} />
            <NativeDropdown onUpdateChoice={(y) => {setYear(y); onChange(makeDate(month, day, y)); }} options={yearSelectorOptions} />
        </div>
    )
}

export default DateSingleField