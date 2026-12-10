import { useEffect, useState } from "react";
import "./DataTable.css"

export default function DataTable({targetTable, currentPage, pageLength, filterState}) {
    const [loading, setLoading] = useState(true); // START LOADING AS TRUE so we dont EXPLODE
    const [error, setError] = useState(null);
    const [columns, setColumns] = useState([]);
    const [rows, setRows] = useState([]);
    const [matchCount, setMatchCount] = useState(0);
    
    const [idStart, setIdStart] = useState(0);
    const [lastId, setLastId] = useState(null);

    const [pageStartsArr, setPageStartsArr] = useState([]);

    const computeFirstId = (rows) => {
        let arr = [];
        if (targetTable == "merged") {
            arr = rows.map((row) => row["id"]);
        }
        else if (targetTable == "nyc") {
            arr = rows.map((row) => parseInt(row["original_key"]));
        }
        else { // if targetTable == "la" (LA has weird original keys)
            arr = rows.map((row) => parseInt(row["original_key"].slice(2)));
        } 
        let min = Math.min(...arr);
        if (min < 0) min = 0;
        return min;
    }

    const computeLastId = (rows) => {
        if (targetTable == "merged") {
            let arr = rows.map((row) => row["id"]);
            return Math.max(...arr);
        }
        else if (targetTable == "nyc") {
            let arr = rows.map((row) => parseInt(row["original_key"]));
            return Math.max(...arr);
        }
        else { // if targetTable == "la" (LA has weird original keys)
            let arr = rows.map((row) => parseInt(row["original_key"].slice(2)));
            return Math.max(...arr);
        }
    }

    const getDateRangeFromFilter = (filterState) => {
        // return object that has {"begin_date": DATE, "end_date": DATE}
        for (let i = 0; i < filterState.length; i++) {
            if (filterState.at(i).col == "opened_date") {
                return {"begin_date": filterState.at(i).start.toISOString(), 
                        "end_date": filterState.at(i).end.toISOString()};
            }
        }
        return {};
    }

    const transformFilterState = (filterState) => {
        let parsedState = [];
        for (let i = 0; i < filterState.length; i++) {
            if (filterState.at(i).enabled && filterState.at(i).value != "") {
                parsedState.push(filterState.at(i));
            }
        }
        const ret = Object.fromEntries(
            parsedState.map(elem => elem.col != "opened_date" ? [elem.col, elem.value]: [])
        );
        return {...ret, ...getDateRangeFromFilter(parsedState)}
    }
    
    // effect called when the targetTable is updated. When this happens we 
    // want to reset the current ID and Page # to be the first ones. 
    // This is so that the lastId field doesn't conflict when switching databases,
    // LA has much higher numbers than NYC so it can get messed up when switching.
    useEffect(() => {
        setLastId(0); // zero out the last id
        setPageStartsArr([]) // zero out the pageStarts array

        const fetchData = async () => {
        try {
            console.log(`${targetTable} changed, rerendering datatable`);

            // console.log(`filter state. ${JSON.stringify(filterState)}`)
            console.log(`filter state changed, new value: ${JSON.stringify(transformFilterState(filterState))}`);
            
            let filterStateObj = transformFilterState(filterState);

            let response;
            if (targetTable == "merged") {
                const params = new URLSearchParams({from: 0, ...filterStateObj});
                response = await fetch(`/api/table/merged?${params}`);
            }
            else {
                const params = new URLSearchParams({table: `${targetTable}`, from: "0", ...filterStateObj})
                response = await fetch(`/api/table/city?${params}`)
            }
            
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            
            const result = await response.json();
            setColumns(result.columns); 
            setRows(result.rows);
            let matches = result.matches["count"];
            setMatchCount(matches);
            
            // compute the lastID on this current batch of rows, so we know
            // where to continue from when the next page is requested. 
            let maxId = computeLastId(result.rows);
            console.log(`Max id in current page: ${maxId}`)
            setLastId(maxId);

            // must remember the currentPage here too, as well as below
            let firstId = computeFirstId(result.rows);
            console.log(`firstID: ${firstId}`);
            let newPageStartsArr = [firstId];
            setPageStartsArr(newPageStartsArr);
            console.log(`Page starts array: ${newPageStartsArr}`);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

        fetchData(); 
    }, [targetTable, filterState]);
    
    useEffect(() => {
        const fetchData = async () => {
        try {
            console.log(`page updated, rerendering datatable`);
            
            let filterStateObj = transformFilterState(filterState);
            
            let startId = lastId + 1;
            // check if this is a page we've visited already, meaning we're paging backwards 
            if (currentPage < pageStartsArr.length) {
                // get the starting ID of that page from the array
                startId = pageStartsArr[currentPage];
            }
            
            let response;
            if (targetTable == "merged") {
                const params = new URLSearchParams({from: startId, ...filterStateObj});
                response = await fetch(`/api/table/merged?${params}`);
            }
            else {
                const params = new URLSearchParams({table: `${targetTable}`, from: startId, ...filterStateObj})
                response = await fetch(`/api/table/city?${params}`)
            }
            
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            
            const result = await response.json();
            setColumns(result.columns); 
            setRows(result.rows);
            let maxId = computeLastId(result.rows);
            setLastId(maxId);

            // when the currentPage changes, remember the start of the page if it doesn't exist
            if (currentPage >= pageStartsArr.length) { // only if we're visiting new pages
                let firstId = computeFirstId(result.rows);
                setPageStartsArr(pageStartsArr => [...pageStartsArr, firstId]);
                console.log(`Page starts array: ${pageStartsArr}`);
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

        fetchData(); 
    }, [currentPage]); 

    useEffect(() => {
        console.log(`filter state in datagrid updated to ${JSON.stringify(filterState)}`);
    }, [filterState]);


    if (loading) return <div>Loading data...</div>;
    if (error) return <div>Error connecting to database: {error}</div>;
    // null check, display feedback instead of erroring
    if (!Array.isArray(rows)) return <div>No data available.</div>;

    return (
        <div className="table-wrapper">
            <div>{matchCount} matches</div>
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