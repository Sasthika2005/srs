
import React from 'react';
import { Typography } from '@mui/material';

const ProductInfo = ({ name, description, price }) => {
  return (
    <>
      <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
        {name}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ marginBottom: 1 }}>
        {description}
      </Typography>
      <Typography variant="h6" color="primary">
        ${price}
      </Typography>
    </>
  );
};

export default ProductInfo;