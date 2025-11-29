import OutlinedInput from "@mui/material/OutlinedInput";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import PropTypes from "prop-types";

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

    const arrValue = Array.isArray(value) ? value : [];

    return (
        <div className="border border-gray-200 shadow-sm w-[220px] md:w-[200px]">
            <Select
                className="w-full"
                multiple
                value={arrValue}
                onChange={(e) => {
                    const next = Array.isArray(e.target.value)
                        ? e.target.value
                        : [e.target.value];
                    onChange(next);
                }}
                displayEmpty
                MenuProps={MenuProps}
                input={<OutlinedInput />}
                renderValue={(selected) => {
                    const sel = Array.isArray(selected) ? selected : [];
                    if (sel.length === 0) {
                        return <span className="text-gray-400">{label}</span>; // placeholder
                    }
                    return sel.join(", ");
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

MultiSelect.propTypes = {
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
    onChange: PropTypes.func.isRequired,
    value: PropTypes.array,
    label: PropTypes.string,
};

MultiSelect.defaultProps = {
    value: [],
    label: "Select",
};
