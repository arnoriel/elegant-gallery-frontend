'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Typography, CircularProgress, Box } from '@mui/material';
import Masonry from 'react-masonry-css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ImageCard from '../components/ImageCard';
import { getImages } from '../slices/imageSlice';

export default function Pictures() {
  const dispatch = useDispatch();
  const { images, loading, error } = useSelector((state) => state.images);

  useEffect(() => {
    dispatch(getImages());
  }, [dispatch]);

  const breakpointCols = {
    default: 5,
    1100: 4,
    700: 3,
    500: 2,
  };

  return (
    <Box className="min-h-screen flex flex-col bg-secondary">
      <Header />
      <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
        <Typography variant="h4" className="font-bold text-primary" sx={{ mb: 4, textAlign: 'center' }}>
          Picture Gallery
        </Typography>
        {loading ? (
          <Box className="flex justify-center items-center" sx={{ minHeight: '400px' }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography variant="body1" color="error" align="center">
            {error}
          </Typography>
        ) : images && images.length > 0 ? (
          <Masonry
            breakpointCols={breakpointCols}
            className="my-masonry-grid"
            columnClassName="my-masonry-grid_column"
            style={{ display: 'flex', marginLeft: '-8px', width: 'auto' }}
          >
            {images.map((image) => (
              <div key={image.id} style={{ paddingLeft: '8px', marginBottom: '8px' }}>
                <ImageCard image={image} />
              </div>
            ))}
          </Masonry>
        ) : (
          <Typography variant="body1" align="center">
            No images available.
          </Typography>
        )}
      </Container>
      <Footer />
    </Box>
  );
}
