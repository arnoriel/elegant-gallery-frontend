import { Box, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#F3F4F6', py: 2, textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        © 2025 Elegan Gallery. All rights reserved.
      </Typography>
    </Box>
  );
}