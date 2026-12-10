import { useState, useEffect } from 'react'

import ConnectionStatus from './ConnectionStatus.jsx'
import NativeDropdown from './NativeDropdown.jsx'
import DataGrid from './DataTable.jsx'
import FilterPanel from './FilterPanel.jsx'

import './App.css'

const target_table_values = {
  merged: "merged",
  nyc: "nyc",
  la: "la",
};

const PAGE_LENGTH = 10;

function App() {
  const [count, setCount] = useState(0);
  const [targetTable, setTargetTable] = useState('merged');
  const [currPage, setCurrPage] = useState(0);
  const [filterState, setFilterState] = useState([]);

  const handleTableChoice = (value) => {
    setTargetTable(value);
  };

  // options given to the dataset selector NativeDropdown
  const db_selector_options = [
    { id: 1, label: "Merged", value: "merged" },
    { id: 2, label: "LA", value: "la" },
    { id: 3, label: "NYC", value: "nyc" }
  ]

  // callback function when apply filter is pressed on the UI
  const appliedFilter = (filterState) => {
    setFilterState(filterState);
  }

  return (
    <>
      <ConnectionStatus />
      <NativeDropdown onUpdateChoice={handleTableChoice} 
                      options={db_selector_options} 
                      label="Selected table: " />

      {/* This component contains all the filter logic. Once the user presses the `Apply Filter` button, a callback function is called on this component (appliedFilter()) 
          which updates the filter state variable. This then re-renders the DataGrid
      */}
      <FilterPanel onApplyFilter={appliedFilter}/>

      {/* Buttons for changing the page. Just incremend/decrement a state variable that's then passed aas a prop to the DataGrid */}
      <div className="pageChanger">
        <button
          type="button"
          className="pageChanger"
          onClick={() => {
            setCurrPage(Math.max(currPage - 1, 0)); 
          }}
          >Prev Page</button>
        <button
          type="button"
          className="pageChanger"
          onClick={() => {
            setCurrPage(currPage + 1);
          }}
        >Next Page</button>
      </div>
      
      {/* WHERE THE MAGIC HAPPENS (component that displays all the data in a table format, fetches are done automatically whenever any of these props change) */}
      <DataGrid targetTable={ targetTable } currentPage={ currPage } pageLength = {PAGE_LENGTH} filterState={filterState}/>
        
      

    </>
  )
}

export default App
