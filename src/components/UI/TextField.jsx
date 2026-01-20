import React from 'react';
import { TextField as MuiTextField } from '@mui/material';

export default function TextField({
  label,
  value,
  onChange,
  type = 'text',
  variant = 'outlined',
  size = 'medium',
  disabled = false,
  error = false,
  helperText = '',
  fullWidth = true,
  required = false,
  placeholder = '',
  multiline = false,
  rows = 1,
  sx = {},
  ...props
}) {
  return (
    <MuiTextField
      label={label}
      value={value}
      onChange={onChange}
      type={type}
      variant={variant}
      size={size}
      disabled={disabled}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
      required={required}
      placeholder={placeholder}
      multiline={multiline}
      rows={rows}
      sx={{
        '& .MuiOutlinedInput-root': {
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          },
        },
        ...sx,
      }}
      {...props}
    />
  );
}
