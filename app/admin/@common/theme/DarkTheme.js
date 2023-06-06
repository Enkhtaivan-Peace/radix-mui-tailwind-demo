import { createTheme, responsiveFontSizes } from "@mui/material";
import darkScrollbar from '@mui/material/darkScrollbar';
let darkTheme = createTheme({
    palette: {
        mode: 'dark',
        text: {
            primary: '#0cedcb'
        },
    },
    customRedColor: {
        main: "#e6bdba",
        superDark: "#e3756d",
        superLight: "#e01a0b"
    },
    typography: {
        myCustomVariant: {
            fontSize: '4rem'
        }
    },
    components: {
        MuiCssBaseline: {
          styleOverrides: (themeParam) => ({
            body: themeParam.palette.mode === 'dark' ? darkScrollbar() : null,
          }),
        },
    },    
})
darkTheme = responsiveFontSizes(darkTheme)
export default darkTheme