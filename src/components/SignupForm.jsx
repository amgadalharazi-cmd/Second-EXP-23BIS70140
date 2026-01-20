import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Alert,
} from '@mui/material';
import { Button, TextField, Checkbox } from './UI';

export default function SignupForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [checkboxes, setCheckboxes] = useState({
    terms: false,
    newsletter: false,
  });
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setCheckboxes({ ...checkboxes, [name]: checked });
  };

  const handleSubmit = () => {
    if (!formData.username || !formData.email || !formData.password) {
      setMessage('Please fill in all fields');
      return;
    }
    if (!checkboxes.terms) {
      setMessage('You must agree to the terms');
      return;
    }
    setMessage('Account created successfully!');
    setFormData({ username: '', email: '', password: '', confirmPassword: '' });
    setCheckboxes({ terms: false, newsletter: false });
  };

  return (
    <Card sx={{ maxWidth: 500, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
          Create Account
        </Typography>

        {message && (
          <Alert
            severity={message.includes('successfully') ? 'success' : 'warning'}
            sx={{ mb: 2 }}
          >
            {message}
          </Alert>
        )}

        <Stack spacing={2}>
          <TextField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Enter your username"
          />

          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Enter your password"
          />

          <TextField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            placeholder="Confirm your password"
          />

          <Checkbox
            label="I agree to the Terms and Conditions"
            name="terms"
            checked={checkboxes.terms}
            onChange={handleCheckboxChange}
            helperText="Required to create an account"
          />

          <Checkbox
            label="Subscribe to our newsletter"
            name="newsletter"
            checked={checkboxes.newsletter}
            onChange={handleCheckboxChange}
            helperText="Receive updates and offers"
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleSubmit}
          >
            Create Account
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
