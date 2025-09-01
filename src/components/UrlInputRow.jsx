import React from 'react'
import { Grid, TextField } from '@mui/material'

export default function UrlInputRow({ index, value, onChange }) {
  return (
    <Grid container spacing={2} sx={{ mb: 1 }}>
      <Grid item xs={12} md={6}>
        <TextField
          label={`Long URL #${index + 1}`}
          value={value.longUrl}
          onChange={(e) => onChange(index, { ...value, longUrl: e.target.value })}
          fullWidth
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <TextField
          label='Validity (min)'
          type='number'
          value={value.validity}
          onChange={(e) => onChange(index, { ...value, validity: e.target.value })}
          fullWidth
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <TextField
          label='Custom shortcode (optional)'
          value={value.shortcode}
          onChange={(e) => onChange(index, { ...value, shortcode: e.target.value })}
          fullWidth
        />
      </Grid>
    </Grid>
  )
}
