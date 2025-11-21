import React from 'react'
import SearchInput from './ui/SearchInput'
import Dropdown from './ui/Dropdown'

function InputFilelds() {

    const [level, setLevel] = React.useState('');
    const [component, setComponent] = React.useState('');
    const [host, setHost] = React.useState('');

    const levels = ["ERROR", "WARN", "INFO", "DEBUG"];
    const components = ["auth", "api-server", "cache", "database", "worker"];
    const hosts = ["web01", "web02", "db01", "cache01", "worker01"];

    return (
        <div className='flex gap-2'>
            <SearchInput label="Level"
                value={level}
                options={levels}
                onChange={(e) => setLevel(e.target.value)} />
            <SearchInput label="Level"
                value={component}
                options={components}
                onChange={(e) => set(e.target.value)} />
            <Dropdown label="Level"
                value={level}
                options={levels}
                onChange={(e) => setLevel(e.target.value)} />
            <Dropdown label="Component"
                value={component}
                options={components}
                onChange={(e) => setComponent(e.target.value)} />
            <Dropdown label="Host"
                value={host}
                options={hosts}
                onChange={(e) => setHost(e.target.value)} />
        </div>
    )
}

export default InputFilelds