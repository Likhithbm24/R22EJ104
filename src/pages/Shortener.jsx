import React, { useState } from 'react'
import { Box, Button, Typography, Paper, Divider } from '@mui/material'
import UrlInputRow from '../components/UrlInputRow'
import { loadLinks, saveLinks } from '../utils/storage'
import { Log } from '../logging-middleware/index.js'

function isValidUrl(s) {
  try {
    const u = new URL(s)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch (e) { return false }
}

function genShortcode(len = 6) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let out = ''
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

export default function Shortener() {
  const [rows, setRows] = useState(() => Array.from({length:5}, () => ({ longUrl:'', validity:'30', shortcode:'' })))
  const [created, setCreated] = useState([])
  const [error, setError] = useState('')

  React.useEffect(()=>{
    setCreated(loadLinks())
  },[])

  const onChange = (i, val) => {
    const copy = [...rows]; copy[i] = val; setRows(copy)
  }

  const handleSubmit = async () => {
    setError('')
    const stored = loadLinks()
    const newEntries = []

    for (let i=0;i<rows.length;i++) {
      const r = rows[i]
      if (!r.longUrl) continue
      if (!isValidUrl(r.longUrl)) { setError('One or more URLs are invalid (check format)'); await Log('frontend','error','component','invalid url on create'); return }
      let validity = parseInt(r.validity||'30',10); if (!Number.isFinite(validity) || validity<=0) validity = 30
      let code = (r.shortcode||'').trim()
      if (code) {
        // ensure alphanumeric reasonable length
        if (!/^[A-Za-z0-9_-]{3,30}$/.test(code)) { setError('Custom shortcode must be alphanumeric and 3-30 chars'); await Log('frontend','warn','component','invalid shortcode'); return }
        if (stored.find(s=>s.shortCode===code) || newEntries.find(s=>s.shortCode===code)) { setError('Custom shortcode already in use: '+code); await Log('frontend','warn','component','duplicate shortcode attempted'); return }
      } else {
        // generate unique
        let attempts=0
        do {
          code = genShortcode(6)
          attempts++
        } while ((stored.find(s=>s.shortCode===code) || newEntries.find(s=>s.shortCode===code)) && attempts<10)
      }
      const now = Date.now()
      const entry = {
        id: `${now}-${Math.random().toString(36).slice(2,8)}`,
        longUrl: r.longUrl,
        shortCode: code,
        createdAt: now,
        expiresAt: now + validity*60000,
        accessCount: 0
      }
      newEntries.push(entry)
    }

    if (newEntries.length===0) { setError('No URLs provided'); return }

    const merged = [...stored, ...newEntries]
    saveLinks(merged)
    setCreated(merged)
    setRows(Array.from({length:5}, () => ({ longUrl:'', validity:'30', shortcode:'' })))
    await Log('frontend','info','component',`created ${newEntries.length} short link(s)`)
  }

  return (
    <Paper sx={{ p:3 }}>
      <Typography variant='h5' gutterBottom>URL Shortener</Typography>
      <Typography variant='body2' sx={{ mb:2 }}>You can shorten up to 5 URLs at once. Default validity = 30 minutes.</Typography>
      {rows.map((r,i)=>(<UrlInputRow key={i} index={i} value={r} onChange={onChange} />))}
      {error && <Typography color='error' sx={{ my:1 }}>{error}</Typography>}
      <Box sx={{ mt:2 }}>
        <Button variant='contained' onClick={handleSubmit}>Shorten</Button>
      </Box>

      <Divider sx={{ my:2 }} />

      <Typography variant='h6'>Created Short Links</Typography>
      {created.length===0 && <Typography color='text.secondary'>No links created yet.</Typography>}
      {created.map(item => (
        <Paper key={item.id} sx={{ p:1, my:1 }}>
          <Typography><strong>Short:</strong> <a href={`/r/${item.shortCode}`}>{window.location.origin}/r/{item.shortCode}</a></Typography>
          <Typography><strong>Original:</strong> {item.longUrl}</Typography>
          <Typography variant='caption'>
            Expires: {new Date(item.expiresAt).toLocaleString()} — Accesses: {item.accessCount}
          </Typography>
        </Paper>
      ))}
    </Paper>
  )
}
