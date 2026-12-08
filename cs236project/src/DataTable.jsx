import { useEffect, useState } from "react";
import "./DataTable.css"

export default function DataTable({targetTable, currentPage, pageLength}) {
    const [loading, setLoading] = useState(true); // START LOADING AS TRUE so we dont EXPLODE
    const [error, setError] = useState(null);
    const [columns, setColumns] = useState([]);
    const [rows, setRows] = useState([]);
    
    const [idStart, setIdStart] = useState(0);
    const [lastId, setLastId] = useState(null);
    
    useEffect(() => {
        const computeLastId = (rows) => {
            let arr = rows.map((row) => row["id"]);
            return Math.max(...arr);
        }

        // same function used in ConnectionStatus.jsx they call me the most original of all time
        const fetchData = async () => {
        try {
            console.log(`${targetTable} changed, rerendering datatable`);
            const params = new URLSearchParams({t: targetTable, from: currentPage * pageLength});
            const response = await fetch(`/api/table?${params}`);
            
            if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
            }
            
            const result = await response.json();
            setColumns(result.columns); 
            setRows(result.rows);
            let maxId = computeLastId(result.rows);
            console.log(`Max id in current page: ${maxId}`)
            setLastId(maxId);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

        fetchData(); 
    }, [targetTable, currentPage]); // [] ensures this effect runs exactly once when the component loads


    if (loading) return <div>Loading data...</div>;
    if (error) return <div>Error connecting to database: {error}</div>;
    // null check, display feedback instead of erroring
    if (!Array.isArray(rows)) return <div>No data available.</div>;

    return (
        <div className="table-wrapper">
            <table className="data-table">
                <thead>
                    <tr>
                        {/* put the column names on the top of each column */}
                        {columns.map((col) => (
                            <th key={col}>{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.id}>
                            {columns.map((col) => (
                                <td key={col}>
                                    {/* INDEX INTO THE ROW DICTIONARY USING THE COLUMN so they are in the right order!!!! */}
                                    <div className="cell" title={String(row[col] ?? "")}>{String(row[col] ?? "")}</div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}