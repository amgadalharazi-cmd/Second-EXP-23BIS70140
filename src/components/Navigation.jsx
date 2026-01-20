import React from 'react';
import { Container, Tabs, Tab, Paper } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();

  const tabs = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const currentTab = tabs.findIndex((tab) => tab.path === location.pathname);

  return (
    <Paper elevation={2} sx={{ mb: 3 }}>
      <Container maxWidth="lg">
        <Tabs
          value={currentTab >= 0 ? currentTab : 0}
          aria-label="navigation tabs"
          sx={{
            '& .MuiTab-root': {
              fontSize: '1rem',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
              },
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.path}
              label={tab.label}
              component={Link}
              to={tab.path}
              sx={{ textDecoration: 'none' }}
            />
          ))}
        </Tabs>
      </Container>
    </Paper>
  );
}
