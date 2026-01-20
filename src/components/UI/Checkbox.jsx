import React from 'react';
import {
  Checkbox as MuiCheckbox,
  FormControlLabel,
  Box,
  Typography,
} from '@mui/material';

export default function Checkbox({
  label = '',
  checked,
  onChange,
  disabled = false,
  color = 'primary',
  size = 'medium',
  helperText = '',
  sx = {},
  ...props
}) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, ...sx }}>
      <FormControlLabel
        control={
          <MuiCheckbox
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            color={color}
            size={size}
            sx={{
              transition: 'all 0.2s ease',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
            {...props}
          />
        }
        label={label}
        sx={{
          m: 0,
          '& .MuiFormControlLabel-label': {
            userSelect: 'none',
            fontWeight: 500,
          },
        }}
      />
      {helperText && (
        <Typography
          variant="caption"
          sx={{
            color: '#666',
            ml: 4,
          }}
        >
          {helperText}
        </Typography>
      )}
    </Box>
  );
}
