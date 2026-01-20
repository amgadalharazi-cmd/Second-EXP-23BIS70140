import React from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
} from '@mui/material';
import {
  Code,
  Palette,
  Speed,
  Security,
  TrendingUp,
  Lightbulb,
} from '@mui/icons-material';
import { Button } from '../components/UI';
import SignupForm from '../components/SignupForm';

export default function Home() {
  const features = [
    {
      icon: <Code sx={{ fontSize: 40, color: '#1976d2' }} />,
      title: 'Clean Code',
      description: 'Well-structured and maintainable codebase',
    },
    {
      icon: <Palette sx={{ fontSize: 40, color: '#dc004e' }} />,
      title: 'Modern Design',
      description: 'Beautiful UI with Material Design principles',
    },
    {
      icon: <Speed sx={{ fontSize: 40, color: '#4caf50' }} />,
      title: 'High Performance',
      description: 'Optimized for speed and efficiency',
    },
    {
      icon: <Security sx={{ fontSize: 40, color: '#ff9800' }} />,
      title: 'Secure',
      description: 'Built with security best practices',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40, color: '#9c27b0' }} />,
      title: 'Scalable',
      description: 'Grows with your business needs',
    },
    {
      icon: <Lightbulb sx={{ fontSize: 40, color: '#00bcd4' }} />,
      title: 'Innovative',
      description: 'Latest technologies and approaches',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          py: 8,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 2,
          color: 'white',
          mb: 6,
          mt: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            fontSize: { xs: '2rem', sm: '3rem', md: '3.5rem' },
          }}
        >
          Welcome to MyApp
        </Typography>
        <Typography
          variant="h5"
          sx={{
            mb: 4,
            opacity: 0.9,
            fontSize: { xs: '1rem', sm: '1.25rem' },
          }}
        >
          Building exceptional digital experiences
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: 'white',
              color: '#667eea',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: '#f0f0f0',
              },
            }}
          >
            Get Started
          </Button>
          <Button
            variant="outlined"
            size="large"
            sx={{
              borderColor: 'white',
              color: 'white',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            Learn More
          </Button>
        </Stack>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            mb: 6,
            fontWeight: 'bold',
          }}
        >
          Our Features
        </Typography>

        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                  },
                  borderRadius: 2,
                }}
              >
                <CardContent
                  sx={{
                    textAlign: 'center',
                    pt: 4,
                  }}
                >
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 6,
          textAlign: 'center',
          backgroundColor: '#f5f5f5',
          borderRadius: 2,
          mb: 6,
        }}
      >
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
          Ready to get started?
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: 'textSecondary' }}>
          Join thousands of users who are already using MyApp to build amazing applications.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            px: 4,
            py: 1.5,
            fontSize: '1rem',
          }}
        >
          Start Your Free Trial
        </Button>
      </Box>

      {/* Signup Form Section */}
      <Box sx={{ py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            mb: 4,
            fontWeight: 'bold',
          }}
        >
          Join Our Community
        </Typography>
        <SignupForm />
      </Box>
    </Container>
  );
}
