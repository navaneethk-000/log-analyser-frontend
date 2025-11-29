import { useState } from 'react';
import MultiSelect from './MultiSelect';
import { Button, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { fetchLogs, setFilters } from '../slices/logSlice';
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

function InputFields() {
    const dispatch = useDispatch();

    const [level, setLevel] = useState([]);
    const [component, setComponent] = useState([]);
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [requestid, setRequestId] = useState("");
    const [host, setHost] = useState([]);

    const levels = ["ERROR", "WARN", "INFO", "DEBUG"];
    const components = ["auth", "api-server", "cache", "database", "worker"];
    const hosts = ["web01", "web02", "db01", "cache01", "worker01"];

    const handleSearch = () => {
        const filters = {
            level,
            component,
            host,
            requestid,
            startTime: startTime ? startTime.toISOString() : null,
            endTime: endTime ? endTime.toISOString() : null,
        };

        dispatch(setFilters(filters));
        dispatch(fetchLogs({ filters, page: 0, pageSize: 10 }));
    };

    return (
        <div className='flex gap-2 flex-col items-center mt-2'>
            <div className='flex flex-col gap-5 md:flex-row'>
                <div className="flex gap-4">
                    <div>
                        <h3>Start Time</h3>
                        <DateTimePicker value={startTime} onChange={setStartTime} />
                    </div>
                    <div>
                        <h3>End Time</h3>
                        <DateTimePicker value={endTime} onChange={setEndTime} />
                    </div>
                    <div className='mt-5'>
                        <TextField
                            label="Request Id"
                            variant="filled"
                            value={requestid}
                            onChange={(e) => setRequestId(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className='flex gap-5 my-3 flex-col md:flex-row'>
                <MultiSelect options={levels} label="Level" value={level} onChange={setLevel} />
                <MultiSelect options={components} label="Component" value={component} onChange={setComponent} />
                <MultiSelect options={hosts} label="Host" value={host} onChange={setHost} />
            </div>

            <div className='flex gap-3'>
                <Button variant="outlined" onClick={handleSearch}>Search</Button>
            </div>
        </div>
    );
}

export default InputFields;