import { useState } from "react"
import './FilterOption.css'

function FilterOption({children, onChange, col}) {
    const [isChecked, setIsChecked] = useState(false);

    return (
        <>
        <div style={{display: "flex", flexDirection: "row"}}>
            <input  
                type="checkbox"
                onChange={(value) => {onChange(col, value.target.checked); setIsChecked(value.target.checked);}}
            />
            <div className={`children ${isChecked ? "checked" : ""}`}>
                {children}
            </div>
        </div>
        </>
    )
}

export default FilterOption