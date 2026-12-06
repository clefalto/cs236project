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

function App() {
  const [count, setCount] = useState(0);
  const [targetTable, setTargetTable] = useState('merged');

  const handleTableChoice = (value) => {
    setTargetTable(value);
  };
  

  return (
    <>
      <ConnectionStatus />
      <NativeDropdown onUpdateChoice={handleTableChoice} />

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
      
      <DataGrid targetTable={ targetTable }/>

    </>
  )
}

export default App
