import TextField from '@mui/material/TextField'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'

const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option) => option.title,
});

export default function SearchInput({ label, options }) {
    return (
        <Autocomplete
            className='border-gray-200 shadow-sm'
            // options={options}
            getOptionLabel={(option) => option.title}
            filterOptions={filterOptions}
            sx={{ width: 200 }}
            renderInput={(params) => <TextField {...params} label={label} />}
        />
    );
}

