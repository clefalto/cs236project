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
        { col: "opened_date", enabled: false, start: parseDate("01/01/2026"), end: parseDate("01/01/2026")},
        { col: "source_city", enabled: false, value: ""},
        { col: "police_precinct", enabled: false, value: ""},
        { col: "source", enabled: false, value: ""},
        { col: "zip_code", enabled: false, value: ""}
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
                    <TextField label="Request Type" onChange={filterValueChangeHandler} col="request_type"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="status">
                    <TextField label="Status" onChange={filterValueChangeHandler} col="status"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="opened_date">
                    <DateRangeField label="Opened Date" onChange={filterValueChangeHandler} col="opened_date"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="source_city">
                    <TextField label="Source City" onChange={filterValueChangeHandler} col="source_city"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="police_precinct">
                    <TextField label="Police Precinct" onChange={filterValueChangeHandler} col="police_precinct"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="source">
                    <TextField label="Source" onChange={filterValueChangeHandler} col="source"/>
                </FilterOption>

                <FilterOption onChange={filterEnableChangeHandler} col="zip_code">
                    <TextField label="Zip Code" onChange={filterValueChangeHandler} col="zip_code"/>
                </FilterOption>

                <button
                    type="button"
                    onClick={() => {onApplyFilter(filterState)}}
                >
                    Apply Filter
                </button>

            </div>
            
        </div>
        </>
    );
}

export default FilterPanel