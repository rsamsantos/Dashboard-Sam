// src/components/UserTable.jsx
import React from "react";
import {
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, TableSortLabel, Box
} from "@mui/material";

const initialRows = [
  { id: 1, name: "Phil Ernest Marquez", role: "Elementary", email: "phil@example.com" },
  { id: 2, name: "Samuel Kurt Queliza", role: "High School", email: "samuel@example.com" },
  { id: 3, name: "Eathan Gianan", role: "Senior High School", email: "eathan@example.com" },
  { id: 4, name: "Angelo Presentacion Lee", role: "College", email: "angelo@example.com" },
  { id: 5, name: "Sean Travis Balleras", role: "Senior High School", email: "sean.balleras@example.com" },
  { id: 6, name: "Arnold Miano Dulay", role: "High School", email: "arnold.dulay@example.com" },
  { id: 7, name: "Brian Abadilla", role: "High School", email: "brian.abadilla@example.com" },
  { id: 8, name: "Lucky Española", role: "High School", email: "lucky.espanola@example.com" },
];

export default function UserTable({ compact = false }) {
  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("name");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(compact ? 3 : 4);

  const handleSort = (prop) => {
    const isAsc = orderBy === prop && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(prop);
  };

  const sortedRows = React.useMemo(() => {
    return [...initialRows].sort((a, b) => {
      const aVal = a[orderBy].toLowerCase();
      const bVal = b[orderBy].toLowerCase();
      if (aVal < bVal) return order === "asc" ? -1 : 1;
      if (aVal > bVal) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [order, orderBy]);

  return (
    <Paper sx={{ display: "flex", flexDirection: "column", width: "100%" }}>
      <TableContainer sx={{ maxHeight: compact ? 260 : 360, overflow: "auto" }}>
        <Table stickyHeader size={compact ? "small" : "small"}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ py: 0.5 }} sortDirection={orderBy === "name" ? order : false}>
                <TableSortLabel active={orderBy === "name"} direction={order} onClick={() => handleSort("name")}>
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ py: 0.5 }} sortDirection={orderBy === "role" ? order : false}>
                <TableSortLabel active={orderBy === "role"} direction={order} onClick={() => handleSort("role")}>
                  Role
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ py: 0.5 }}>Email</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {sortedRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow key={row.id} hover>
                <TableCell sx={{ py: 0.5 }}>{row.name}</TableCell>
                <TableCell sx={{ py: 0.5 }}>{row.role}</TableCell>
                <TableCell sx={{ py: 0.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{row.email}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <TablePagination
          component="div"
          count={initialRows.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[3, 4, 6]}
          sx={{
            "& .MuiTablePagination-toolbar": { minHeight: 36, py: 0.5 },
            "& .MuiTablePagination-actions": { ml: 1 }
          }}
        />
      </Box>
    </Paper>
  );
}
