import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import axios from 'axios';
import { Skeleton } from '@mui/material';

// const columns = [
//     { id: 'TimeStamp', label: 'Timestamps', minWidth: 170 },
//     { id: 'Level.LevelID', label: 'Level', minWidth: 100, align: 'right' },
//     { id: 'Component.ComponentID', label: 'Component', minWidth: 100, align: 'right' },
//     { id: 'Host.HostID', label: 'Host', minWidth: 100, align: 'right' },
//     { id: 'RequestID', label: 'Request ID', minWidth: 150, align: 'right' },
//     { id: 'Message', label: 'Message', minWidth: 200, align: 'right' }
// ];
const columns = [
    { id: "timestamp", label: "Timestamps", minWidth: 170 },
    { id: "level", label: "Level", minWidth: 100, align: "right" },
    { id: "component", label: "Component", minWidth: 100, align: "right" },
    { id: "host", label: "Host", minWidth: 100, align: "right" },
    { id: "requestid", label: "Request ID", minWidth: 150, align: "right" },
    { id: "message", label: "Message", minWidth: 200, align: "right" },
];

function createData(timestamps, level, component, host, request_id, message) {
    return { timestamps, level, component, host, request_id, message };
}

export default function StickyHeadTable() {
    const [logData, setLogData] = React.useState(null);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [pageSize, setPageSize] = React.useState(100);
    const [total, setTotal] = React.useState(0)

    console.log("logData : ", logData);


    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    // const fetchLogData = () => {
    //     axios.get('http://localhost:8080/', {
    //         // headers: { 'Content-Type': 'application/json' }
    //         params: { page, pageSize }
    //     })
    //         .then(response => {
    //             if (Array.isArray(response.data.entries)) {
    //                 setLogData(response.data.entries);   // <-- FIX
    //             } else {
    //                 setLogData([]);   // safe fallback
    //             }

    //         })
    //         .catch(error => {
    //             console.log(error);
    //         });
    // }

    const fetchLogData = () => {
        axios
            .get("http://localhost:8080/", {
                // headers: {
                //     "Content-Type": "application/json",
                // },
                params: { page, pageSize }
            })
            .then(function (response) {
                console.log(response);
                const rows = response.data.entries.map((e) => ({
                    id: e.ID ?? e.id,
                    timestamp: e.TimeStamp ?? e.timestamp,
                    level: e.Level?.Level ?? "",
                    component: e.Component?.Component ?? "",
                    host: e.Host?.Host ?? "",
                    requestid: e.RequestID ?? e.requestid,
                    message: e.Message ?? e.message,
                }));
                setLogData(rows);
                setTotal(response.data.total)
            })
            .catch(function (error) {
                console.log(error);
            })
            .finally(function () { });
    };
    React.useEffect(() => {
        fetchLogData();
    }, [page, pageSize])

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <TableContainer sx={{
                maxHeight: 440,
            }}>
                <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth }}
                                >
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    {/* <TableBody>
                        {logData ? logData
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((row, index) => (
                                <TableRow hover tabIndex={-1} key={index}>
                                    {columns.map((column) => (
                                        <TableCell key={column.id} align={column.align}>
                                            {row[column.id]}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                            :
                            <TableRow hover tabIndex={-1}>
                                <TableCell colSpan={columns.length}>
                                    <Skeleton variant="rectangular" width={210} height={118} className='' />
                                </TableCell>
                            </TableRow>
                        }

                    </TableBody> */}

                    <TableBody>
                        {logData
                            ? logData
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((row, index) => (
                                    <TableRow hover tabIndex={-1} key={index}>
                                        {columns.map((column) => (
                                            <TableCell key={column.id} align={column.align}>
                                                {row[column.id]}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            : Array.from({ length: rowsPerPage }).map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell colSpan={columns.length}>
                                        <Skeleton
                                            variant="rectangular"
                                            width="100%"
                                            height={30}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[10, 25, 100]}
                component="div"
                count={logData?.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}

            />
        </Paper >
    );
}





// import * as React from "react";
// import Paper from "@mui/material/Paper";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import axios from "axios";
// import { Skeleton } from "@mui/material";
// const columns = [
//     { id: "timestamp", label: "Timestamps", minWidth: 170 },
//     { id: "level", label: "Level", minWidth: 100, align: "right" },
//     { id: "component", label: "Component", minWidth: 100, align: "right" },
//     { id: "host", label: "Host", minWidth: 100, align: "right" },
//     { id: "requestid", label: "Request ID", minWidth: 150, align: "right" },
//     { id: "message", label: "Message", minWidth: 200, align: "right" },
// ];
// export default function StickyHeadTable({ params }) {
//     const [logData, setLogData] = React.useState(null);
//     const [page, setPage] = React.useState(0);
//     const [rowsPerPage, setRowsPerPage] = React.useState(10);
//     console.log("logData : ", logData);
//     const handleChangePage = (event, newPage) => {
//         setPage(newPage);
//     };
//     const handleChangeRowsPerPage = (event) => {
//         setRowsPerPage(+event.target.value);
//         console.log("rowsPerPageOptions : ", +event.target.value);
//         setPage(0);
//     };
//     const fetchLogData = () => {
//         axios
//             .get("http://192.168.0.108:8080/", {
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//             })
//             .then(function (response) {
//                 console.log(response);
//                 const rows = response.data.entries.map((e) => ({
//                     id: e.ID ?? e.id,
//                     timestamp: e.TimeStamp ?? e.timestamp,
//                     level: e.Level?.Level ?? "",
//                     component: e.Component?.Component ?? "",
//                     host: e.Host?.Host ?? "",
//                     requestid: e.RequestID ?? e.requestid,
//                     message: e.Message ?? e.message,
//                 }));
//                 setLogData(rows);
//             })
//             .catch(function (error) {
//                 console.log(error);
//             })
//             .finally(function () { });
//     };
//     React.useEffect(() => {
//         fetchLogData();
//     }, [params]);
//     return (
//         <Paper sx={{ width: "100%", overflow: "hidden" }}>
//             <TableContainer
//                 sx={{
//                     maxHeight: 440,
//                 }}
//             >
//                 <Table stickyHeader aria-label="sticky table">
//                     <TableHead>
//                         <TableRow>
//                             {columns.map((column) => (
//                                 <TableCell
//                                     key={column.id}
//                                     align={column.align}
//                                     style={{ minWidth: column.minWidth }}
//                                 >
//                                     {column.label}
//                                 </TableCell>
//                             ))}
//                         </TableRow>
//                     </TableHead>
//                     <TableBody>
//                         {logData
//                             ? logData
//                                 .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                                 .map((row, index) => (
//                                     <TableRow hover tabIndex={-1} key={index}>
//                                         {columns.map((column) => (
//                                             <TableCell key={column.id} align={column.align}>
//                                                 {row[column.id]}
//                                             </TableCell>
//                                         ))}
//                                     </TableRow>
//                                 ))
//                             : Array.from({ length: rowsPerPage }).map((_, i) => (
//                                 <TableRow key={i}>
//                                     <TableCell colSpan={columns.length}>
//                                         <Skeleton
//                                             variant="rectangular"
//                                             width="100%"
//                                             height={30}
//                                         />
//                                     </TableCell>
//                                 </TableRow>
//                             ))}
//                     </TableBody>
//                 </Table>
//             </TableContainer>
//             <TablePagination
//                 rowsPerPageOptions={[10, 25, 100]}
//                 component="div"
//                 count={logData?.length}
//                 rowsPerPage={rowsPerPage}
//                 page={page}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//             />
//         </Paper>
//     );
// }