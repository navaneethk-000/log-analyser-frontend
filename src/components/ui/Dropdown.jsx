import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

export default function Dropdown({ label, value, options, onChange }) {
    const [level, setLevel] = React.useState('');

    const handleChange = (event) => {
        setLevel(event.target.value);
    };



    return (
        <FormControl sx={{ minWidth: 140 }} size="small">
            <InputLabel>{label}</InputLabel>
            <Select
                value={value}
                label={label}
                onChange={onChange}
            >
                <MenuItem value="">
                    <em>Select {label}</em>
                </MenuItem>

                {options.map((opt) => (
                    <MenuItem key={opt} value={opt}>
                        {opt}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
