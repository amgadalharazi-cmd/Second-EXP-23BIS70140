import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Container,
} from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';

export default function Header({ theme, onThemeToggle }) {
  const isDark = theme.palette.mode === 'dark';

  return (
    <AppBar position="sticky" elevation={4}>
      <Container maxWidth="lg">
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              MyApp
            </Typography>
          </Box>

          <IconButton
            onClick={onThemeToggle}
            color="inherit"
            sx={{
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'rotate(20deg)',
              },
            }}
          >
            {isDark ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
