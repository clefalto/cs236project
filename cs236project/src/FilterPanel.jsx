import { useState } from 'react'
import TextField from "./TextField.jsx"
import DateSingleField from "./DateSingleField.jsx"
import DateRangeField from "./DateRangeField.jsx"
import "./FilterPanel.css"
import FilterOption from './FilterOption.jsx'

// All filter selection logic is done here. The most important object in this component is the filterState object, which
// is updated whenever a value in the filter list changes. When the user presses the apply filter button, this
// filterState object is sent in callback function to this component's parent. 

function FilterPanel({columns, onApplyFilter}) {
    // Function to parse a date in the format 12/05/2024 as a JS Date object
    const parseDate = (dateString) => {
        const [month, day, year] = dateString.split(/[/-\s]/).map(Number);
        const utcTS = Date.UTC(year, month - 1, day); 
        return new Date(utcTS);
    }

    const [isOpen, setIsOpen] = useState(false); // state variable to control whether this component is visible (collapsed) or not. changed on the press of the open/close button

    // The all knowing, all seeing, all encompassing filterState. List of objects that correspond to each column we can filter.
    // For non-date columns, the format is {col (string), enabled (bool), value (string)}. enabled is updated when the checkbox next to the filter is toggled.
    // For date columns (only opened_date), the format is instead {col (string), enabled (bool), start (Date), end (Date)}
    // the filterState is updated whenever a filter's value changes, using the filterValueChangeHandler and the filterEnableChangeHandler. 
    const [filterState, setFilterState] = useState([
        { col: "request_type", enabled: false, value: "" },
        { col: "status", enabled: false, value: ""},
        { col: "opened_date", enabled: false, start: parseDate("01/01/2026"), end: parseDate("01/01/2026")},
        { col: "source_city", enabled: false, value: ""},
        { col: "police_precinct", enabled: false, value: ""},
        { col: "source", enabled: false, value: ""},
        { col: "zip_code", enabled: false, value: ""}
    ]);

    // callback func for handling when a filter's checkbox is toggled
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

    // callback func for handling when a filter's value is changed. E.g. from typing in the text box or selecting a different dropdown value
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
        console.log("new filter: " + JSON.stringify(newFilter)); // i love logging
        setFilterState(newFilter);
    }

    return (
        <>
        {/* Button on the very top of the filter panel, that controls whether its collapsed or not. */}
        <button 
            type="button"
            onClick={() => setIsOpen(!isOpen)}
        >
            {!isOpen ? "Open filters" : "Close filters"}
        </button>

        <div className={`filterBody ${isOpen ? "opened" : ""}`}> {/* Only display the children of filterBody if the isOpen value is true. CSS property, in FilterPanel.css :) */}
            <div className="filterBodyInner">

                {/* Each filter field is wrapped in a filterOption component, which controls the check mark next to each one. 
                    Fields are TextFields and DateRangeFields
                */}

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