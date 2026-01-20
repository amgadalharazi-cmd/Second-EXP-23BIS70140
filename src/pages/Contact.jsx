import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Alert,
  Stack,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material';
import { TextField, Button } from '../components/UI';
import PreferencesForm from '../components/PreferencesForm';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactMethods = [
    {
      icon: <Email sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Email',
      content: 'info@myapp.com',
      link: 'mailto:info@myapp.com',
    },
    {
      icon: <Phone sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: <LocationOn sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Address',
      content: '123 Main St, City, State 12345',
      link: '#',
    },
  ];

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            fontSize: { xs: '2rem', sm: '3rem' },
          }}
        >
          Get In Touch
        </Typography>
        <Typography
          variant="h5"
          sx={{
            color: 'textSecondary',
            maxWidth: '600px',
            mx: 'auto',
          }}
        >
          Have a question or want to work together? We'd love to hear from you.
        </Typography>
      </Box>

      {/* Contact Methods */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {contactMethods.map((method, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                },
              }}
            >
              <CardContent sx={{ pt: 4 }}>
                <Box sx={{ mb: 2 }}>{method.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {method.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'textSecondary',
                    textDecoration: 'none',
                  }}
                  component="a"
                  href={method.link}
                >
                  {method.content}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Contact Form */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Send us a Message
              </Typography>

              {submitted && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  Thank you for your message! We'll get back to you soon.
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                />
                <TextField
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
                <TextField
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Message subject"
                  required
                />
                <TextField
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  multiline
                  rows={5}
                  placeholder="Your message..."
                  required
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  sx={{
                    mt: 2,
                  }}
                >
                  Send Message
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Additional Info */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Response Time
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, color: 'textSecondary' }}>
                We typically respond within 24 hours during business days.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, mt: 3 }}>
                Business Hours
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">
                  <strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM
                </Typography>
                <Typography variant="body2">
                  <strong>Saturday:</strong> 10:00 AM - 4:00 PM
                </Typography>
                <Typography variant="body2">
                  <strong>Sunday:</strong> Closed
                </Typography>
              </Stack>

              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, mt: 3 }}>
                Follow Us
              </Typography>
              <Typography variant="body2" sx={{ color: 'textSecondary' }}>
                Connect with us on social media for updates and news.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* User Preferences Section */}
      <Box sx={{ py: 6 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            mb: 6,
          }}
        >
          Customize Your Settings
        </Typography>
        <PreferencesForm />
      </Box>
    </Container>
  );
}
