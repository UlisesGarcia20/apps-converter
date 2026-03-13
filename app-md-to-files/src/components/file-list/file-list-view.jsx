import * as React from "react";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import { ItemRow } from "./item-row";

export function FileListView({ files, onRemoveFile }) {
  return (
    <Box sx={{ mx: -3, my: -2 }}>
      <Box sx={{ overflowX: "auto", px: 3 }}>
        <Table sx={{ borderCollapse: "separate", borderSpacing: "0 12px" }}>
          <TableHead sx={{ visibility: "collapse" }}>
            <TableRow>
              <TableCell />
              <TableCell sx={{ width: "60px", minWidth: "60px" }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {files.map((file, index) => (
              <ItemRow
                key={`${file.name}-${index}`}
                file={file}
                onDelete={() => onRemoveFile(index)}
              />
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}
