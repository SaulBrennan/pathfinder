import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import logoUrl from '../logo.png';

export default function SelectContent() {
  return (
         <Box
       sx={{
         display: 'flex',
         alignItems: 'center',
         justifyContent: 'center',
         width: 215,
         height: 56,
       }}
     >
               <img 
          src={logoUrl} 
          alt="Nuveo PathFinder Logo" 
          style={{ 
            width: '200px', 
            height: '40px',
            objectFit: 'contain'
          }} 
        />
     </Box>
  );
}
