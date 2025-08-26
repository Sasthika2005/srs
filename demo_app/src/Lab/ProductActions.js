
import React from 'react';
import { Button, Stack } from '@mui/material';

const ProductActions = () => {
  return (
    <Stack direction="row" spacing={1} justifyContent="space-between">
      <Button variant="outlined" color="primary" size="small">
        Add to Cart
      </Button>
      <Button variant="contained" color="secondary" size="small">
        View Details
      </Button>
    </Stack>
  );
};

export default ProductActions;