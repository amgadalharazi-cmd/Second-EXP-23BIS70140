import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Alert,
  Divider,
} from '@mui/material';
import { Button, TextField, Select, Checkbox } from './UI';

export default function PreferencesForm() {
  const [preferences, setPreferences] = useState({
    displayName: '',
    theme: 'light',
    language: 'en',
    email: '',
  });
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    darkMode: false,
    privacy: true,
  });
  const [saved, setSaved] = useState(false);

  const themeOptions = [
    { value: 'light', label: 'Light Mode' },
    { value: 'dark', label: 'Dark Mode' },
    { value: 'auto', label: 'Auto (System)' },
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'ar', label: 'Arabic' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPreferences({ ...preferences, [name]: value });
  };

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setPreferences({ ...preferences, [name]: value });
  };

  const handleSettingChange = (e) => {
    const { name, checked } = e.target;
    setSettings({ ...settings, [name]: checked });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setPreferences({
      displayName: '',
      theme: 'light',
      language: 'en',
      email: '',
    });
    setSettings({
      notifications: true,
      emailUpdates: false,
      darkMode: false,
      privacy: true,
    });
  };

  return (
    <Card sx={{ maxWidth: 700, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
          User Preferences
        </Typography>

        {saved && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Your preferences have been saved successfully!
          </Alert>
        )}

        <Stack spacing={3}>
          {/* Personal Info Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Personal Information
            </Typography>
            <Stack spacing={2}>
              <TextField
                label="Display Name"
                name="displayName"
                value={preferences.displayName}
                onChange={handleInputChange}
                placeholder="Enter your display name"
              />
              <TextField
                label="Email Address"
                name="email"
                type="email"
                value={preferences.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
              />
            </Stack>
          </Box>

          <Divider />

          {/* Display Settings Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Display Settings
            </Typography>
            <Stack spacing={2}>
              <Select
                label="Theme"
                name="theme"
                value={preferences.theme}
                onChange={handleSelectChange}
                options={themeOptions}
              />
              <Select
                label="Language"
                name="language"
                value={preferences.language}
                onChange={handleSelectChange}
                options={languageOptions}
              />
            </Stack>
          </Box>

          <Divider />

          {/* Notification Settings Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Notification Preferences
            </Typography>
            <Stack spacing={2}>
              <Checkbox
                label="Enable Push Notifications"
                name="notifications"
                checked={settings.notifications}
                onChange={handleSettingChange}
                helperText="Receive push notifications on your device"
              />
              <Checkbox
                label="Receive Email Updates"
                name="emailUpdates"
                checked={settings.emailUpdates}
                onChange={handleSettingChange}
                helperText="Get email notifications about new features and updates"
              />
            </Stack>
          </Box>

          <Divider />

          {/* Privacy Settings Section */}
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Privacy & Security
            </Typography>
            <Stack spacing={2}>
              <Checkbox
                label="Enable Dark Mode"
                name="darkMode"
                checked={settings.darkMode}
                onChange={handleSettingChange}
                helperText="Use dark theme throughout the application"
              />
              <Checkbox
                label="Privacy Mode"
                name="privacy"
                checked={settings.privacy}
                onChange={handleSettingChange}
                helperText="Keep your activity private"
              />
            </Stack>
          </Box>

          <Divider />

          {/* Action Buttons */}
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSave}
              sx={{ flex: 1 }}
            >
              Save Preferences
            </Button>
            <Button
              variant="outlined"
              color="primary"
              onClick={handleReset}
              sx={{ flex: 1 }}
            >
              Reset
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
