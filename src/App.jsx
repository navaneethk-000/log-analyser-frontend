// import { Button } from '@mui/material'
// import './App.css'
// import InputFilelds from './components/InputFilelds'
// import LogTable from './components/LogTable'
// function App() {


//   return (

//     <div className='flex border border-gray-200 shadow-xl   flex-col items-center justify-center gap-5 mt-8 bg-[#F5F7FA] rounded-2xl p-5 m-2'>
//       <div>
//         <h1 className='text-6xl text-gray-700'>Log Parser</h1>
//       </div>
//       <InputFilelds />
//       <div className='flex items-center justify-center rounded-2xl bg-gray-200 p-0.5'>
//         <LogTable />
//       </div>
//     </div>

//   )
// }

// export default App

import { Button } from '@mui/material'
import './App.css'
import InputFilelds from './components/InputFilelds'
import LogTable from './components/LogTable'

function App() {
  return (
    <div className="
      flex flex-col items-center justify-center gap-5
      mt-4 md:mt-8 
      mx-2 md:mx-auto
      p-3 sm:p-5 
      bg-[#F5F7FA] rounded-2xl shadow-xl border border-gray-200
      max-w-full md:max-w-5xl
    ">

      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-gray-700">
          Log Parser
        </h1>
      </div>

      {/* Filters */}
      <div className="w-full px-1 sm:px-4 md:px-6">
        <InputFilelds />
      </div>

      {/* Table Container */}
      <div className="
        w-full 
        rounded-2xl bg-gray-200 
        p-1 sm:p-2
        overflow-x-auto
      ">
        <LogTable />
      </div>

    </div>
  )
}

export default App
