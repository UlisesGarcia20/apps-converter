import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { DotsThreeIcon } from "@phosphor-icons/react/dist/ssr/DotsThree";

import { usePopover } from "@/hooks/use-popover";
import { FileIcon } from "@/components/core/file-icon";
import { ItemMenu } from "./item-menu";

function getFileExt(name) {
  return name.split(".").pop()?.toLowerCase() ?? "";
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ItemRow({ file, onDelete }) {
  const popover = usePopover();

  const handleDelete = React.useCallback(() => {
    popover.handleClose();
    onDelete?.(file);
  }, [file, popover, onDelete]);

  const ext = getFileExt(file.name);

  return (
    <React.Fragment>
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
              <FileIcon extension={ext} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography noWrap variant="subtitle2">
                {file.name}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                {formatSize(file.size)}
              </Typography>
            </Box>
          </Stack>
        </TableCell>
        <TableCell align="right">
          <IconButton onClick={popover.handleOpen} ref={popover.anchorRef}>
            <DotsThreeIcon weight="bold" />
          </IconButton>
        </TableCell>
      </TableRow>
      <ItemMenu
        anchorEl={popover.anchorRef.current || undefined}
        onClose={popover.handleClose}
        onDelete={handleDelete}
        open={popover.open}
      />
    </React.Fragment>
  );
}
