import { useState } from 'react'
import SearchInput from './ui/SearchInput'
import Dropdown from './ui/Dropdown'

function InputFields() {

    const [level, setLevel] = useState('');
    const [component, setComponent] = useState('');
    const [host, setHost] = useState('');

    const levels = ["ERROR", "WARN", "INFO", "DEBUG"];
    const components = ["auth", "api-server", "cache", "database", "worker"];
    const hosts = ["web01", "web02", "db01", "cache01", "worker01"];

    const timestampOptions = [
        "2025-11-16 18:59:33.174",
        "2025-11-16 18:59:33.175",
        "2025-11-16 18:59:33.173",
        "2025-11-16 18:59:33.174",
        "2025-11-16 18:59:33.175",
        "2025-11-16 18:59:33.173",
    ]

    const requestIdOptions = [
        "req-0beix4-2048",
        "req-0beix4-2048",
        "req-0beix4-2048",
        "req-0beix4-2048",
        "req-0beix4-2048",
        "req-0beix4-2048",
    ]

    return (
        <div className='flex gap-2'>

            <SearchInput
                label="Search by Timestamp"
                value={level}
                options={timestampOptions.map(i => ({ title: i }))}
                onChange={(e) => setLevel(e.target.value)}
            />

            <SearchInput
                label="Search by Request ID"
                value={component}
                options={requestIdOptions.map(i => ({ title: i }))}
                onChange={(e) => setComponent(e.target.value)}
            />

            <Dropdown
                label="Level"
                value={level}
                options={levels}
                onChange={(e) => setLevel(e.target.value)}
            />

            <Dropdown
                label="Component"
                value={component}
                options={components}
                onChange={(e) => setComponent(e.target.value)}
            />

            <Dropdown
                label="Host"
                value={host}
                options={hosts}
                onChange={(e) => setHost(e.target.value)}
            />
        </div>
    )
}

export default InputFields
