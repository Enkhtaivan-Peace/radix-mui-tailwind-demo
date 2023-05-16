import { createTheme, responsiveFontSizes } from "@mui/material";

let darkTheme = createTheme({
    palette: {
        mode: 'dark',
        text: {
            primary: '#0cedcb'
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
        }
    }    
})
darkTheme = responsiveFontSizes(darkTheme)
export default darkTheme