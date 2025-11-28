import { useState } from 'react'
import MultiSelect from './MultiSelect';
import { Button, TextField } from '@mui/material';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setLogs } from '../slices/logSlice';
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

function InputFields() {

    const dispatch = useDispatch();

    const [level, setLevel] = useState([]);
    console.log("Level", level);

    const [component, setComponent] = useState([]);
    console.log("Component: ", component);

    const [startTime, setStartTime] = useState(null)
    const [endTime, setEndTime] = useState(null)

    const [requestid, setRequestId] = useState("");
    const [host, setHost] = useState([]);

    const levels = ["ERROR", "WARN", "INFO", "DEBUG"];
    const components = ["auth", "api-server", "cache", "database", "worker"];
    const hosts = ["web01", "web02", "db01", "cache01", "worker01"];

    const makeArrayFromInput = (str) => {
        if (!str) return [];
        return str.split(',').map(s => s.trim()).filter(Boolean);
    };

    const fetchLogs = () => {

        axios.post(`http://localhost:8080/filter`, {
            level: level,
            component: component,
            host: host,
            request_id: makeArrayFromInput(requestid),
            startTime: startTime ? startTime.toISOString() : "",
            endTime: endTime ? endTime.toISOString() : ""
        }, {
            params: {
                page: 0,
                pageSize: 100,
            },
            headers: {
                "Content-Type": "application/json"
            }
        }
        ).then((response) => {

            const result = response?.data?.entries?.map((item) => ({
                id: item?.ID,
                timestamp: item?.TimeStamp,
                level: item?.Level?.Level,
                host: item?.Host?.Host,
                component: item?.Component?.Component,
                message: item?.Message,
                requestid: item?.RequestID,
            }));

            dispatch(setLogs(result));
        }).catch((err) => {
            console.log(err, "err")
        })
    }

    return (
        <div className='flex gap-2 flex-col items-center mt-2'>
            <div className='flex flex-col gap-5 md:flex-row'>

                <div className="flex gap-4">
                    {/* Start Time */}
                    <div>
                        <h3 >Start Time</h3>
                        <DateTimePicker
                            format="YYYY-MM-DD HH:mm:ss"
                            value={startTime}
                            onChange={(val) => setStartTime(val)}
                        />
                    </div>

                    {/* End Time */}
                    <div    >
                        <h3>End Time</h3>
                        <DateTimePicker
                            format="YYYY-MM-DD HH:mm:ss"
                            value={endTime}
                            onChange={(val) => setEndTime(val)}
                        />
                    </div>

                    <div className='mt-5'>
                        <TextField
                            id="filled-search"
                            label="Request Id"
                            type="search"
                            variant="filled"
                            className='bg-white h-fit'
                            value={requestid}
                            onChange={(e) => setRequestId(e.target.value)}
                        />
                    </div>

                </div>

            </div>

            <div className='flex gap-5 my-3 flex-col md:flex-row'>
                <MultiSelect
                    options={levels}
                    label="Level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                />

                <MultiSelect
                    options={components}
                    label="Component"
                    value={component}
                    onChange={(e) => setComponent(e.target.value)}
                />

                <MultiSelect
                    options={hosts}
                    label="Host"
                    value={host}
                    onChange={(e) => setHost(e.target.value)}
                />
            </div>
            <div className='flex gap-3'>
                <Button variant="outlined" onClick={fetchLogs}>Search</Button>
            </div>

        </div>
    )
}

export default InputFields