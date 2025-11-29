import * as React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import { Skeleton } from '@mui/material';
import { fetchLogs } from '../slices/logSlice';

const columns = [
    { id: "id", label: "No", minWidth: 50 },
    { id: "timestamp", label: "Timestamps", minWidth: 170 },
    { id: "level", label: "Level", minWidth: 100, align: "right" },
    { id: "component", label: "Component", minWidth: 100, align: "right" },
    { id: "host", label: "Host", minWidth: 100, align: "right" },
    { id: "requestid", label: "Request ID", minWidth: 150, align: "right" },
    { id: "message", label: "Message", minWidth: 200, align: "right" },
];

export default function LogTable() {
    const dispatch = useDispatch();
    const { logs, loading, total, filters } = useSelector(state => state.logs);

    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);

    React.useEffect(() => {
        dispatch(fetchLogs({ filters, page, pageSize: rowsPerPage }));
    }, [dispatch, page, rowsPerPage, filters]);

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            {columns.map(column => (
                                <TableCell key={column.id} align={column.align} style={{ minWidth: column.minWidth }}>
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading
                            ? Array.from({ length: rowsPerPage }).map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell colSpan={columns.length}>
                                        <Skeleton variant="rectangular" width="100%" height={30} />
                                    </TableCell>
                                </TableRow>
                            ))
                            : logs.map((row, idx) => (
                                <TableRow hover tabIndex={-1} key={idx}>
                                    {columns.map(col => <TableCell key={col.id} align={col.align}>{row[col.id]}</TableCell>)}
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[10, 25, 100]}
                component="div"
                count={total}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={(e, newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
            />
        </Paper>
    );
}
