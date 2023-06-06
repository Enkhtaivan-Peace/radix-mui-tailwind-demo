import { FormControlLabel, FormGroup } from '@mui/material'
import { Switch } from '@mui/material'
import { useState } from 'react'
function MuiSwitch({ onChange }) {
  const [ checked, setChecked ] = useState(false)

  function handleOnChange() {
    setChecked(prev => !prev)
    onChange()
  }
  return (
    <FormGroup>
        <FormControlLabel 
            control={<Switch onChange={handleOnChange} checked={checked} />} 
            label="Dark mode" 
        /> 
    </FormGroup>
  )
}

export default MuiSwitch