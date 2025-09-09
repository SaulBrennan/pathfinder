import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

export default function KnowledgeBases() {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Knowledge Bases
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This page is under construction. Knowledge Bases functionality coming soon.
        </Typography>
      </Paper>
    </Box>
  );
}
