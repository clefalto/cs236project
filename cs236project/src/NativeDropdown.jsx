import { useState, useEffect } from 'react';

export default function NativeDropdown({onUpdateChoice, options, label}) {
    const [selected, setSelected] = useState(options[0].value);
    
    // const updatedChoice = useEffect(() => {
    //     console.log(selected);
    // }, [selected]);

    return (
        <label>
            {label}
            <select value={selected} onChange={(e) => {
                setSelected(e.target.value);
                onUpdateChoice(e.target.value);
                }}>
                    {options.map((option => (
                        <option key={option.id} value={option.value}>
                            {option.label}
                        </option>
                    )))}
                {/* <option value="merged">Merged</option>
                <option value="la">LA</option>
                <option value="nyc">NYC</option> */}
            </select>
        </label>
    );
}