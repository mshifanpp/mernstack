import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar position="static">
            <Toolbar>
                <h1>FIFA</h1>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    ARGENTINA FOOTBALL ASSOSIATION
                </Typography>
                <Link to="/login" >
                <Button color="inherit">Login</Button></Link> 
                 <Link to="/signup" >
                <Button color="inherit">Signup</Button>
                </Link>
                <Link to="/data" >
                <Button color="inherit">Players</Button>
                </Link> 
            </Toolbar>        
            
        </AppBar>

    </div>
  )
}

export default Navbar