import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Container, Button } from '@mui/material'

export default function App() {
  return (
    <div>
      <AppBar position='static'>
        <Toolbar>
          <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          <Button color='inherit' component={Link} to='/'>Shorten</Button>
          <Button color='inherit' component={Link} to='/stats'>Statistics</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 3 }}>
        <Outlet />
      </Container>
    </div>
  )
}
