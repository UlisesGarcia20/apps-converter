import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";

import { FileIcon } from "@/components/core/file-icon";

function FormatRow({ label, ext, description }) {
  return (
    <TableRow
      sx={{
        bgcolor: "var(--mui-palette-background-paper)",
        borderRadius: 1.5,
        boxShadow: 0,
        transition: "box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
        "&:hover": { boxShadow: "var(--mui-shadows-16)" },
        "& .MuiTableCell-root": {
          borderBottom: "1px solid var(--mui-palette-divider)",
          borderTop: "1px solid var(--mui-palette-divider)",
          "&:first-of-type": {
            borderTopLeftRadius: "12px",
            borderBottomLeftRadius: "12px",
            borderLeft: "1px solid var(--mui-palette-divider)",
          },
          "&:last-of-type": {
            borderTopRightRadius: "12px",
            borderBottomRightRadius: "12px",
            borderRight: "1px solid var(--mui-palette-divider)",
          },
        },
      }}
    >
      <TableCell>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Box sx={{ flex: "0 0 auto" }}>
            <FileIcon extension={ext.replace(".", "")} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap variant="subtitle2">
              {label}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {description}
            </Typography>
          </Box>
        </Stack>
      </TableCell>
    </TableRow>
  );
}

export function FormatListView({ formats }) {
  return (
    <Box sx={{ mx: -3, my: -2 }}>
      <Box sx={{ overflowX: "auto", px: 3 }}>
        <Table sx={{ borderCollapse: "separate", borderSpacing: "0 12px" }}>
          <TableHead sx={{ visibility: "collapse" }}>
            <TableRow>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {formats.map((fmt) => (
              <FormatRow
                key={fmt.id}
                label={`${fmt.label} (${fmt.ext})`}
                ext={fmt.ext}
                description={fmt.description}
              />
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}
