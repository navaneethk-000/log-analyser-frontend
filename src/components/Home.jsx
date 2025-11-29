import InputFields from "./InputFilelds"
import LogTable from "./LogTable"

function Home() {
    return (
        <div className="
      flex flex-col items-center justify-center gap-5
      mt-4 md:mt-8 
      mx-2 md:mx-auto
      p-3 sm:p-5 
      bg-[#F5F7FA] rounded-2xl shadow-xl border border-gray-200
      max-w-full md:max-w-5xl
    ">

            <div className="text-center">
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold text-gray-700">
                    Log Parser
                </h1>
            </div>

            <div className="w-full px-1 sm:px-4 md:px-6">
                <InputFields />
            </div>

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

export default Home