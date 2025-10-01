import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchImages } from '../services/api';

export const getImages = createAsyncThunk(
  'images/getImages',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchImages();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const imageSlice = createSlice({
  name: 'images',
  initialState: {
    images: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getImages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getImages.fulfilled, (state, action) => {
        state.loading = false;
        state.images = action.payload;
      })
      .addCase(getImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Gagal memuat gambar';
      });
  },
});

export default imageSlice.reducer;
