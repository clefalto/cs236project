import { useState, useId } from 'react';

function TextField({label, onChange, col}) {
    const id = useId();

    return (
        <div style={{ display: "flex", flexDirection: "row", gap: "4px" }}>
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                type="text"
                onChange={(value) => onChange(col, value.target.value)}
            />
        </div>
    )
}

export default TextField