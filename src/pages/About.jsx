import React from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import ProductReview from '../components/ProductReview';

export default function About() {
  const team = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      avatar: '👨‍💼',
    },
    {
      name: 'Jane Smith',
      role: 'Lead Designer',
      avatar: '👩‍🎨',
    },
    {
      name: 'Mike Johnson',
      role: 'Tech Lead',
      avatar: '👨‍💻',
    },
    {
      name: 'Sarah Williams',
      role: 'Product Manager',
      avatar: '👩‍💼',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* About Hero */}
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            fontSize: { xs: '2rem', sm: '3rem' },
          }}
        >
          About MyApp
        </Typography>
        <Typography
          variant="h5"
          sx={{
            color: 'textSecondary',
            maxWidth: '600px',
            mx: 'auto',
          }}
        >
          We're on a mission to create the most intuitive and powerful platform
          for building amazing web applications.
        </Typography>
      </Box>

      {/* Story Section */}
      <Box sx={{ py: 6 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
              Our Story
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                lineHeight: 1.8,
              }}
            >
              Founded in 2020, MyApp started with a simple vision: to make web
              development accessible to everyone. What began as a small project
              has grown into a thriving platform used by developers worldwide.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                lineHeight: 1.8,
              }}
            >
              Our team of passionate developers and designers work tirelessly to
              bring the best tools and features to our users. We believe in
              innovation, quality, and user satisfaction.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.8,
              }}
            >
              Today, MyApp powers thousands of applications across industries,
              helping businesses of all sizes achieve their digital goals.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: '#e3f2fd',
                borderRadius: 2,
                p: 4,
                textAlign: 'center',
              }}
            >
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                5000+
              </Typography>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Active Users
              </Typography>

              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                50+
              </Typography>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Countries
              </Typography>

              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                99.9%
              </Typography>
              <Typography variant="body1">
                Uptime
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Team Section */}
      <Box sx={{ py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            mb: 6,
          }}
        >
          Our Team
        </Typography>

        <Grid container spacing={3}>
          {team.map((member, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  textAlign: 'center',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                  },
                }}
              >
                <CardContent>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      mx: 'auto',
                      mb: 2,
                      fontSize: '2rem',
                      backgroundColor: '#e3f2fd',
                    }}
                  >
                    {member.avatar}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {member.role}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Values Section */}
      <Box sx={{ py: 6, backgroundColor: '#f5f5f5', borderRadius: 2, px: 3 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            mb: 6,
          }}
        >
          Our Values
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              title: 'Innovation',
              description: 'We constantly push boundaries and embrace new ideas',
            },
            {
              title: 'Quality',
              description: 'Excellence in every line of code and design',
            },
            {
              title: 'Integrity',
              description: 'We build trust through transparency and honesty',
            },
            {
              title: 'Community',
              description: 'Fostering a collaborative and supportive environment',
            },
          ].map((value, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 'bold',
                    mb: 1,
                    color: '#1976d2',
                  }}
                >
                  {value.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {value.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Product Review Section */}
      <Box sx={{ py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            mb: 6,
          }}
        >
          Share Your Feedback
        </Typography>
        <ProductReview />
      </Box>
    </Container>
  );
}
