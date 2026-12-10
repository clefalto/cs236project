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

  const db_selector_options = [
    { id: 1, label: "Merged", value: "merged" },
    { id: 2, label: "LA", value: "la" },
    { id: 3, label: "NYC", value: "nyc" }
  ]

  const appliedFilter = (filterState) => {
    setFilterState(filterState);
  }

  return (
    <>
      <ConnectionStatus />
      <NativeDropdown onUpdateChoice={handleTableChoice} 
                      options={db_selector_options} 
                      label="Selected table: " />

      <FilterPanel onApplyFilter={appliedFilter}/>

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
      
      <DataGrid targetTable={ targetTable } currentPage={ currPage } pageLength = {PAGE_LENGTH} filterState={filterState}/>
        
      

    </>
  )
}

export default App
