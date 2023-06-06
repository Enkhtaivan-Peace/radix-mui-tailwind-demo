import { createTheme, responsiveFontSizes } from "@mui/material";

let lightTheme = createTheme({
    breakpoints: {
        values: {
          xs: 0,
          sm: 600,
          md: 900,
          lg: 1200,
          xl: 1536,
        },
    },
    palette: {
        mode: 'light',
        customRedColor: {
            main: "#dcf2d3",
            superDark: "#a3f084",
            superLight: "#5beb21"
        },
    },
    typography: {
        // htmlFontSize: 10,
        fontSize: 20,
        fontFamily: [
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif',
            '"Apple Color Emoji"',
            '"Segoe UI Emoji"',
            '"Segoe UI Symbol"',
          ].join(','),
        myCustomVariant: {
            fontSize: '5rem'
        }
    },
    spacing: 10,
    transitions: {
        duration: {
          shortest: 150,
          shorter: 200,
          short: 250,
          // most basic recommended timing
          standard: 300,
          // this is to be used in complex animations
          complex: 375,
          // recommended when something is entering screen
          enteringScreen: 225,
          // recommended when something is leaving screen
          leavingScreen: 195,
        },
    },
})
lightTheme = responsiveFontSizes(lightTheme)

lightTheme.root = {

}


lightTheme.typography.myCustomVariant = {
    [lightTheme.breakpoints.down('md')]: {
        fontSize: '1rem',
        color: lightTheme.palette.customRedColor.superDark
    },
    [lightTheme.breakpoints.up('xl')]: {
        fontSize: '3rem',
        color: lightTheme.palette.customRedColor.superLight
    }
}
export default lightTheme