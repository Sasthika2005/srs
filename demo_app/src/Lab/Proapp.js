
import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import ProductList from './components/ProductList';

// Example product data
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: 120,
    imageUrl: 'https://via.placeholder.com/200',
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'A smart watch that tracks your fitness and health.',
    price: 250,
    imageUrl: 'https://via.placeholder.com/200',
  },
  {
    id: 3,
    name: 'Laptop Sleeve',
    description: 'A stylish and protective sleeve for your laptop.',
    price: 30,
    imageUrl: 'https://via.placeholder.com/200',
  },
];

const Proapp = () => {
  return (
    <Container maxWidth="lg" sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
        E-Commerce Store
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <ProductList products={products} />
      </Box>
    </Container>
  );
};

export default Proapp;