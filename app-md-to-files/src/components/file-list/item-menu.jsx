import * as React from "react";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr/Trash";

export function ItemMenu({ anchorEl, onClose, onDelete, open = false }) {
  return (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      onClose={onClose}
      open={open}
      transformOrigin={{ horizontal: "right", vertical: "top" }}
    >
      <MenuItem onClick={onDelete} sx={{ color: "var(--mui-palette-error-main)" }}>
        <ListItemIcon>
          <TrashIcon color="var(--mui-palette-error-main)" />
        </ListItemIcon>
        Delete
      </MenuItem>
    </Menu>
  );
}
