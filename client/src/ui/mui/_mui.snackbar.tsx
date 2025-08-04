import { createTheme, Snackbar, ThemeProvider } from "@mui/material";
import { TMessage } from "../../types";
import { constant } from "../../constants/constant";

type Props = {
  state: TMessage;
  setState: () => void;
  color?: string;
  vertical?: "top" | "bottom";
  horizontal?: "left" | "center" | "right";
  hideDuraration?: number;
};

export default function MuiSnackbar({
  state,
  setState,
  color = state.isError ? constant.COLORS.ALERT : constant.COLORS.SUCCESS,
  vertical = "top",
  horizontal = "center",
  hideDuraration = 6000,
}: Props) {
  const theme = createTheme({
    typography: {
      fontSize: 16,
    },
    palette: {
      primary: {
        main: color,
      },
    },
    components: {
      MuiSnackbarContent: {
        styleOverrides: {
          root: {
            color: color ?? constant.COLORS.FONT_POPUP,
            backgroundColor: constant.COLORS.POPUP,
          },
        },
      },
    },
  });
  return (
    <ThemeProvider theme={theme}>
      <Snackbar
        message={state.message}
        open={state.snackbar_trigger}
        autoHideDuration={hideDuraration}
        onClose={setState}
        anchorOrigin={{ vertical, horizontal }}
      />
    </ThemeProvider>
  );
}
