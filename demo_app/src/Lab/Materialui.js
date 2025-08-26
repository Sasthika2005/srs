import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';
import ProductActions from './ProductActions';

const ProductCard = ({ product }) => {
  return (
    <Card sx={{ width: 300, margin: 2, borderRadius: 2, boxShadow: 3 }}>
      <ProductImage />
      <CardContent>
        <ProductInfo name={product.name} description={product.description} price={product.price} />
        <ProductActions />
      </CardContent>
    </Card>
  );
};

export default ProductCard;




