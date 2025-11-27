import { useState } from 'react'
import MultiSelect from './MultiSelect';
import { Button, TextField } from '@mui/material';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setLogs } from '../slices/logSlice';
import SearchInput from './ui/SearchInput';
function InputFields() {

    const dispatch = useDispatch();

    const [level, setLevel] = useState([]);
    console.log("Level", level);

    const [component, setComponent] = useState([]);
    console.log("Component: ", component);

    const [timestamp, setTimestamp] = useState("");
    const [requestid, setRequestId] = useState("");
    const [host, setHost] = useState([]);
    // const [timestamp, setTimestamp] = useState([])
    // const [requestid, setRequestId] = useState([])

    const levels = ["ERROR", "WARN", "INFO", "DEBUG"];
    const components = ["auth", "api-server", "cache", "database", "worker"];
    const hosts = ["web01", "web02", "db01", "cache01", "worker01"];

    // const timestampOptions = [
    //     "2025-11-16 18:59:33.174",
    //     "2025-11-16 18:59:33.175",
    //     "2025-11-16 18:59:33.173",
    //     "2025-11-16 18:59:33.174",
    //     "2025-11-16 18:59:33.175",
    //     "2025-11-16 18:59:33.173",
    // ]

    // const requestIdOptions = [
    //     "req-0beix4-2048",
    //     "req-0beix4-2048",
    //     "req-0beix4-2048",
    //     "req-0beix4-2048",
    //     "req-0beix4-2048",
    //     "req-0beix4-2048",
    // ]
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
            timestamp: makeArrayFromInput(timestamp),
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
            console.log("Filter response =>>>> ", response)

            const result = response?.data?.entries?.map((item) => ({
                id: item?.ID,
                timestamp: item?.TimeStamp,
                level: item?.Level?.Level,
                host: item?.Host?.Host,
                component: item?.Component?.Component,
                message: item?.Message,
                requestid: item?.RequestID,
            }));
            console.log("filtered data: ", result);

            dispatch(setLogs(result));
        }).catch((err) => {
            console.log(err, "err")
        })
    }

    return (
        <div className='flex gap-2 flex-col items-center mt-2'>

            {/* <div className='flex gap-5'>
                <SearchInput
                    label="Timestamp"
                    value={timestamp}
                    options={timestampOptions.map(i => ({ title: i }))}
                    onChange={(e) => setTimestamp(e.target.value)}
                />

                <SearchInput
                    label="Request ID"
                    value={requestid}
                    options={requestIdOptions.map(i => ({ title: i }))}
                    onChange={(e) => setRequestId(e.target.value)}

                />
            </div> */}

            {/* <MultiSelect
                options={timestampOptions.map(i => ({ title: i }))}
                label="Timestamp"
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
            /> */}
            <div className='flex flex-col gap-5 md:flex-row'>

                <TextField
                    id="filled-search"
                    label="Timestamp"
                    type="search"
                    variant="filled"
                    className='bg-white'
                    value={timestamp}
                    onChange={(e) => setTimestamp(e.target.value)}

                />
                <TextField
                    id="filled-search"
                    label="Request Id"
                    type="search"
                    variant="filled"
                    className='bg-white'
                    value={requestid}
                    onChange={(e) => setRequestId(e.target.value)}
                />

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