import React from 'react';
import { CardMedia } from '@mui/material';

const ProductImage = () => {
  return (
    <CardMedia
      component="img"
      alt="Product image"
      height="200"
      title="Product image"
      sx={{ objectFit: 'contain' }}
    />
  );
};

export default ProductImage;