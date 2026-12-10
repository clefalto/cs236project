import { useState, useId } from 'react';
import DateSingleField from "./DateSingleField.jsx"

function DateRangeField({label, onChange, col}) {
    const [startValue, setStartValue] = useState("01/01/2026");
    const [endValue, setEndValue] = useState("01/01/2026");
    const id = useId();

    const onUpdate = (newStart, newEnd) => {
        onChange(col, {start: newStart, end: newEnd})
    }

    return (
        <div style={{ display: "flex", flexDirection: "row", gap: "4px" }}>
            <label htmlFor={id}>{label}</label>
            <label htmlFor={id}>From</label>
            <DateSingleField onChange={(s) => { setStartValue(s); onUpdate(s, endValue); }}/>
            <label htmlFor={id}>To</label>
            <DateSingleField onChange={(e) => { setEndValue(e); onUpdate(startValue, e); }}/>
        </div>
    )
}

export default DateRangeField