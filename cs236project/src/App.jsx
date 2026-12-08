import { useState, useEffect } from 'react'

import ConnectionStatus from './ConnectionStatus.jsx'
import NativeDropdown from './NativeDropdown.jsx'
import DataGrid from './DataTable.jsx'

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

  const handleTableChoice = (value) => {
    setTargetTable(value);
  };

  const db_selector_options = [
    { id: 1, label: "Merged", value: "merged" },
    { id: 2, label: "LA", value: "la" },
    { id: 3, label: "NYC", value: "nyc" }
  ]
  
  const sortby_selector_options = [
    { id: 1, label: "ID", value: "id" },
    { id: 2, label: "Opened Date", value: "opened_date" }
  ]

  return (
    <>
      <ConnectionStatus />
      <NativeDropdown onUpdateChoice={handleTableChoice} 
                      options={db_selector_options} 
                      label="Selected table: " />
      <section id="center">
        {/* <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div> */}
        {/* <div>
          <h1>Hello World!</h1>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button> */}



      </section>

      <div className="pageChanger">
        <button
          type="button"
          className="pageChanger"
          onClick={() => {
            console.log("previous pAGE please");
            setCurrPage(Math.max(currPage - 1, 0));
          }}
          >Prev Page</button>
        <button
          type="button"
          className="pageChanger"
          onClick={() => {
            console.log("next PAGE please");
            setCurrPage(currPage + 1);
          }}
        >Next Page</button>
      </div>
      
      <DataGrid targetTable={ targetTable } currentPage={currPage} pageLength = {PAGE_LENGTH}/>
        
      

    </>
  )
}

export default App
