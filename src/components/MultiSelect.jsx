// import * as React from 'react';
// import OutlinedInput from '@mui/material/OutlinedInput';
// import InputLabel from '@mui/material/InputLabel';
// import MenuItem from '@mui/material/MenuItem';
// import Select from '@mui/material/Select';

// const ITEM_HEIGHT = 48;
// const ITEM_PADDING_TOP = 8;
// const MenuProps = {
//     PaperProps: {
//         style: {
//             maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
//             width: 250,
//         },
//     },
// };


// export default function MultiSelect({ options, onChange, value, label }) {
//     return (
//         <div className='border border-gray-200 shadow-sm'>
//             <InputLabel id="demo-multiple-name-label">{label}</InputLabel>
//             <Select
//                 labelId="demo-multiple-name-label"
//                 id="demo-multiple-name"
//                 className='w-[200px]'
//                 multiple
//                 value={value}
//                 placeholder={label}
//                 onChange={onChange}
//                 input={<OutlinedInput label="Name" />}
//                 MenuProps={MenuProps}
//             >
//                 {options.map((name) => (
//                     <MenuItem
//                         key={name}
//                         value={name}
//                     //   style={getStyles(name, personName, theme)}
//                     >
//                         {name}
//                     </MenuItem>
//                 ))}
//             </Select>
//         </div>
//     );
// }




import * as React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

export default function MultiSelect({ options, onChange, value, label }) {
    return (
        <div className='border border-gray-200 shadow-sm w-[220px] md:w-[200px]'>
            <Select
                className='w-full'
                multiple
                value={value}
                onChange={onChange}
                displayEmpty
                MenuProps={MenuProps}
                input={<OutlinedInput />}
                renderValue={(selected) => {
                    if (selected.length === 0) {
                        return <span className="text-gray-400">{label}</span>; // placeholder here
                    }
                    return selected.join(', ');
                }}
            >
                {options.map((name) => (
                    <MenuItem key={name} value={name}>
                        {name}
                    </MenuItem>
                ))}
            </Select>
        </div>
    );
}
