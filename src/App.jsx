import { Button } from '@mui/material'
import './App.css'
import InputFilelds from './components/InputFilelds'
import LogTable from './components/LogTable'

function App() {
  return (
    <>
      <div className='flex border border-gray-200 shadow-xl   flex-col items-center justify-center gap-5 mt-8 bg-[#F5F7FA] rounded-2xl p-5 m-2'>
        <div>
          <h1 className='text-6xl text-gray-700'>Log Parser</h1>
        </div>
        <InputFilelds />
        <div className='flex gap-3'>
          <Button variant="outlined">Search</Button>
          {/* <Button variant="outlined">Clear</Button> */}
        </div>

        <div className='flex items-center justify-center rounded-2xl bg-gray-200 p-0.5'>
          <LogTable />
        </div>
      </div>
    </>
  )
}

export default App