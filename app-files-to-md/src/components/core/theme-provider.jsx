import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";

import { createTheme } from "@/styles/theme/create-theme";

const theme = createTheme({ direction: "ltr", primaryColor: "neonBlue" });

export function ThemeProvider({ children }) {
	return (
		<MuiThemeProvider theme={theme} defaultMode="light">
			<CssBaseline />
			{children}
		</MuiThemeProvider>
	);
}
