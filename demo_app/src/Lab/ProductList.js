
import React from 'react';
import ProductCard from './ProductCard';
import { Grid2 } from '@mui/material';

const ProductList = ({ products }) => {
  return (
    <Grid2 container spacing={2} justifyContent="center">
      {products.map((product) => (
        <Grid2 item key={product.id}>
          <ProductCard product={product} />
        </Grid2>
      ))}
    </Grid2>
  );
};

export default ProductList;