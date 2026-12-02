import { useState } from 'react';

export default function NativeDropdown() {
    const [selected, setSelected] = useState('merged');
    return (
        <label>
            Selected database:
            <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                <option value="merged">Merged</option>
                <option value="la">LA</option>
                <option value="nyc">NYC</option>
            </select>
        </label>
    );
}