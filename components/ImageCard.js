'use client';

import { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';

export default function ImageCard({ image }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      sx={{ borderRadius: 2, boxShadow: 3, position: 'relative' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardMedia
        component="img"
        height="200"
        image={image.url || 'https://via.placeholder.com/400x600'}
        alt={image.name}
        onError={(e) => { e.target.src = 'https://via.placeholder.com/400x600'; }}
      />
      {isHovered && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: 1,
            transition: 'opacity 0.3s',
          }}
        >
          <Typography variant="body2" align="center" sx={{ p: 1 }}>
            Name: {image.name}
          </Typography>
          <Typography variant="caption" align="center" sx={{ p: 1 }}>
            URL: {image.url}
          </Typography>
        </Box>
      )}
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {image.name}
        </Typography>
      </CardContent>
    </Card>
  );
}
