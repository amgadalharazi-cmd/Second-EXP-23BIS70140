import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  Grid,
  Divider,
  Stack,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  LinkedIn,
  GitHub,
  Mail,
  Phone,
  LocationOn,
} from '@mui/icons-material';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      sx={{
        backgroundColor: '#1a1a1a',
        color: 'white',
        py: 6,
        mt: 6,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* Company Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              MyApp
            </Typography>
            <Typography variant="body2" sx={{ color: '#b0b0b0', mb: 2 }}>
              Building amazing web experiences with modern technologies.
            </Typography>
            <Stack direction="row" spacing={1}>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                <Facebook fontSize="small" />
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                <Twitter fontSize="small" />
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                <LinkedIn fontSize="small" />
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                <GitHub fontSize="small" />
              </Link>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Link
                href="/"
                sx={{
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                Home
              </Link>
              <Link
                href="/about"
                sx={{
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                About
              </Link>
              <Link
                href="/contact"
                sx={{
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                Contact
              </Link>
            </Stack>
          </Grid>

          {/* Support */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Support
            </Typography>
            <Stack spacing={1}>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                Help Center
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                Documentation
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  '&:hover': { color: '#fff' },
                  transition: 'color 0.3s',
                }}
              >
                FAQ
              </Link>
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Contact
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Mail fontSize="small" sx={{ color: '#b0b0b0' }} />
                <Typography variant="body2" sx={{ color: '#b0b0b0' }}>
                  info@myapp.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone fontSize="small" sx={{ color: '#b0b0b0' }} />
                <Typography variant="body2" sx={{ color: '#b0b0b0' }}>
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <LocationOn fontSize="small" sx={{ color: '#b0b0b0', mt: 0.5 }} />
                <Typography variant="body2" sx={{ color: '#b0b0b0' }}>
                  123 Main St, City, State 12345
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ backgroundColor: '#333', my: 3 }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: '#b0b0b0' }}>
            &copy; {currentYear} MyApp. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Link
              href="#"
              sx={{
                color: '#b0b0b0',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': { color: '#fff' },
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              sx={{
                color: '#b0b0b0',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': { color: '#fff' },
              }}
            >
              Terms of Service
            </Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
