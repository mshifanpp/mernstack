import { Avatar, Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div><br /><br />
        <h1>LOGIN</h1><center>
        <Avatar alt="User Avatar" src="https://upload.wikimedia.org/wikipedia/en/thumb/c/c1/Argentina_national_football_team_logo.svg/250px-Argentina_national_football_team_logo.svg.png" sx={{ width: 100, height: 100 }} />
        <br /><br /></center>
        <TextField label="Username" variant="outlined" /><br /><br />
        <TextField label="Password" variant="outlined" type="password" /><br /><br />
        <Button variant="contained" color="primary">Login</Button>
    </div>


  )
}

export default Login