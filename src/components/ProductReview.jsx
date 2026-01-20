import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Alert,
} from '@mui/material';
import { Button, Select, Rating, TextField } from './UI';

export default function ProductReview() {
  const [review, setReview] = useState({
    productName: '',
    category: 'electronics',
    rating: 0,
    comment: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const categoryOptions = [
    { value: 'electronics', label: 'Electronics' },
    { value: 'books', label: 'Books' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'sports', label: 'Sports' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReview({ ...review, [name]: value });
  };

  const handleCategoryChange = (e) => {
    setReview({ ...review, category: e.target.value });
  };

  const handleRatingChange = (e, newValue) => {
    setReview({ ...review, rating: newValue });
  };

  const handleSubmit = () => {
    if (!review.productName || !review.rating || !review.comment) {
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReview({
        productName: '',
        category: 'electronics',
        rating: 0,
        comment: '',
      });
    }, 3000);
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
          Product Review
        </Typography>

        {submitted && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Thank you for your review! It has been submitted successfully.
          </Alert>
        )}

        <Stack spacing={3}>
          <TextField
            label="Product Name"
            name="productName"
            value={review.productName}
            onChange={handleInputChange}
            placeholder="Enter product name"
          />

          <Select
            label="Category"
            value={review.category}
            onChange={handleCategoryChange}
            options={categoryOptions}
          />

          <Rating
            label="Rate this product"
            value={review.rating}
            onChange={handleRatingChange}
            size="large"
            showValue
          />

          <TextField
            label="Your Review"
            name="comment"
            value={review.comment}
            onChange={handleInputChange}
            multiline
            rows={4}
            placeholder="Share your experience with this product..."
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleSubmit}
            disabled={!review.productName || !review.rating || !review.comment}
          >
            Submit Review
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
