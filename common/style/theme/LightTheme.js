import { createTheme, responsiveFontSizes } from "@mui/material";

let lightTheme = createTheme({
    palette: {
        mode: 'light',
        customRedColor: {
            main: "#dcf2d3",
            superDark: "#a3f084",
            superLight: "#5beb21"
        },
        typography: {
            myCustomVariant: {
                fontSize: '5rem'
            }
        }
    }    
})
lightTheme = responsiveFontSizes(lightTheme)
export default lightTheme