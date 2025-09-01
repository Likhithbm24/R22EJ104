import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loadLinks, saveLinks } from '../utils/storage'
import { Typography, Paper, Button } from '@mui/material'
import { Log } from '../logging-middleware/index.js'

export default function RedirectPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const [info, setInfo] = React.useState(null)

  React.useEffect(()=>{
    const list = loadLinks()
    const item = list.find(x=>x.shortCode===code)
    if (!item) { setInfo({ status:'notfound' }); Log('frontend','warn','component',`redirect notfound ${code}`); return }
    if (Date.now() > item.expiresAt) { setInfo({ status:'expired' }); Log('frontend','info','component',`redirect expired ${code}`); return }
    // increment access count and save
    item.accessCount = (item.accessCount||0) + 1
    saveLinks(list.map(x=> x.id===item.id ? item : x))
    Log('frontend','info','component',`redirect ${code} -> ${item.longUrl}`)
    // perform the redirect after short delay
    setInfo({ status:'redirecting', url: item.longUrl })
    setTimeout(()=> { window.location.href = item.longUrl }, 800)
  },[code])

  if (!info) return <Typography>Checking...</Typography>
  if (info.status==='notfound') return <Paper sx={{p:2}}><Typography>Short URL not found.</Typography><Button onClick={()=>navigate('/')}>Go Home</Button></Paper>
  if (info.status==='expired') return <Paper sx={{p:2}}><Typography>Short URL expired.</Typography><Button onClick={()=>navigate('/')}>Go Home</Button></Paper>
  return <Paper sx={{p:2}}><Typography>Redirecting you to: {info.url}</Typography></Paper>
}
