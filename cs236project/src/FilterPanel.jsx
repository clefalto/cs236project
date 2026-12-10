import { useState } from 'react'
import TextField from "./TextField.jsx"
import DateSingleField from "./DateSingleField.jsx"
import DateRangeField from "./DateRangeField.jsx"
import "./FilterPanel.css"
import FilterOption from './FilterOption.jsx'

function FilterPanel({columns, onApplyFilter}) {
    const parseDate = (dateString) => {
        const [month, day, year] = dateString.split(/[/-\s]/).map(Number);
        const ucrTS = Date.UTC(year, month - 1, day);
        return new Date(ucrTS);
    }

    const [isOpen, setIsOpen] = useState(false);
    const [filterState, setFilterState] = useState([
        { col: "request_type", enabled: false, value: "" },
        { col: "status", enabled: false, value: ""},
        { col: "opened_date", enabled: false, start: parseDate("01/01/2026"), end: parseDate("01/01/2026")}
    ]);


    const filterEnableChangeHandler = (col, value) => {
        console.log(`${col} enabled status changed to ${value}`)
        const newFilter = filterState.map(obj => {
            if (obj.col == col) {
                return {
                    ...obj,
                    enabled: value
                }
            }
            return obj;
        });
        console.log("new filter: " + JSON.stringify(newFilter));
        setFilterState(newFilter);
    }

    const filterValueChangeHandler = (col, value) => {
        console.log(`${col} filter value changed to ${value}`);
        const newFilter = filterState.map(obj => {
            if (obj.col == col) {
                if (obj.col == "opened_date") {
                    const sdate = parseDate(value.start);
                    const edate = parseDate(value.end);
                    return {
                        ...obj,
                        start: sdate,
                        end: edate
                    }
                }
                return {
                    ...obj,
                    value: value
                }
            }
            return obj;
        });
        console.log("new filter: " + JSON.stringify(newFilter));
        setFilterState(newFilter);
    }

    return (
        <>
        <button 
            type="button"
            onClick={() => setIsOpen(!isOpen)}
        >
            {!isOpen ? "Open filters" : "Close filters"}
        </button>

        <div className={`filterBody ${isOpen ? "opened" : ""}`}>
            <div className="filterBodyInner">
                <FilterOption onChange={filterEnableChangeHandler} col="request_type">
                    <TextField label="RequestType" onChange={filterValueChangeHandler} col="request_type"/>
                </FilterOption>

                {/* <FilterOption onChange={filterEnableChangeHandler} col="status">
                    <TextField label="Status" onChange={filterValueChangeHandler} col="status"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="jjjjjj">
                    <DateSingleField label="SingleDate" onChange={filterValueChangeHandler} col="single_date_bruh"/>
                </FilterOption>
                */}
                <FilterOption onChange={filterEnableChangeHandler} col="opened_date">
                    <DateRangeField label="OpenedDate" onChange={filterValueChangeHandler} col="opened_date"/>
                </FilterOption>

                <button
                    type="button"
                    onClick={() => {onApplyFilter()}}
                >
                    Apply Filter
                </button>

            </div>
            
        </div>
        </>
    );
}

export default FilterPanel