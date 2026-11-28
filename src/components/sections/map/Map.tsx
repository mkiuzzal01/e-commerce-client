'use client';
import { Box } from '@mui/material';

export default function Map() {
  return (
    <Box
      aria-label="Google Map Location"
      sx={{
        width: '100%',
        height: { xs: 300, sm: 400, md: 500 },
        overflow: 'hidden',
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Box
        component="iframe"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116833.83187894154!2d90.33728812288359!3d23.780975728197344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1758082541484!5m2!1sen!2sbd"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        sx={{
          border: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </Box>
  );
}
