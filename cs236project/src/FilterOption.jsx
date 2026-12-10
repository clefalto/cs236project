import { useState } from "react"

function FilterOption({children, onChange, col}) {
    return (
        <>
        <div style={{display: "flex", flexDirection: "row"}}>
            <input  
                type="checkbox"
                onChange={(value) => onChange(col, value.target.checked)}
            />
            {children}
        </div>
        </>
    )
}

export default FilterOption