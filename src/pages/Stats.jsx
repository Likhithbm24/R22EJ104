import React from 'react'
import { Paper, Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material'
import { loadLinks, saveLinks } from '../utils/storage'
import { Log } from '../logging-middleware/index.js'

export default function Stats() {
  const [list, setList] = React.useState([])
  React.useEffect(()=>{
    const l = loadLinks(); setList(l)
    Log('frontend','info','page','viewed stats page')
  },[])

  const remove = (id) => {
    const filtered = list.filter(x=>x.id!==id)
    saveLinks(filtered); setList(filtered)
    Log('frontend','info','component',`deleted ${id}`)
  }

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant='h5' gutterBottom>Shortened URLs - Statistics</Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Shortcode</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Expires</TableCell>
              <TableCell>Access Count</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {list.map(row => (
              <TableRow key={row.id}>
                <TableCell><a href={`/r/${row.shortCode}`}>{row.shortCode}</a></TableCell>
                <TableCell style={{ maxWidth: 400, overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.longUrl}</TableCell>
                <TableCell>{new Date(row.expiresAt).toLocaleString()}</TableCell>
                <TableCell>{row.accessCount}</TableCell>
                <TableCell><Button color='error' onClick={()=>remove(row.id)}>Delete</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}
