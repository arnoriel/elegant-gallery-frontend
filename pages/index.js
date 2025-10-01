import { Box, Typography, Button } from '@mui/material';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <Box className="min-h-screen flex flex-col bg-secondary">
      <Header />
      <Box
        className="flex-grow flex flex-col items-center justify-center text-center px-4"
        sx={{ bgcolor: '#F3F4F6' }}
      >
        <Typography
          variant="h2"
          className="font-bold text-primary"
          sx={{ mb: 2 }}
        >
          Welcome to Elegant Gallery
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: '600px' }}>
          Discover a curated collection of stunning images from around the world.
        </Typography>
        <Link href="/pictures" passHref prefetch={true}>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: '#1E3A8A',
              '&:hover': { bgcolor: '#1E40AF' },
              borderRadius: '25px',
              px: 4,
              py: 1.5,
            }}
          >
            Explore Gallery
          </Button>
        </Link>
      </Box>
      <Footer />
    </Box>
  );
}
