import { useState } from 'react';

export default function NativeDropdown({onUpdateChoice}) {
    const [selected, setSelected] = useState('merged');
    onUpdateChoice(selected);
    return (

        <label>
            Selected table:
            <select value={selected} onChange={(e) => {
                setSelected(e.target.value);
                onUpdateChoice(e.target.value);
                }}>
                <option value="merged">Merged</option>
                <option value="la">LA</option>
                <option value="nyc">NYC</option>
            </select>
        </label>
    );
}