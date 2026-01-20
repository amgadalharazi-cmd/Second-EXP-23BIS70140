import React from 'react';
import {
  Rating as MuiRating,
  Box,
  Typography,
} from '@mui/material';
import { Star } from '@mui/icons-material';

export default function Rating({
  label = '',
  value,
  onChange,
  disabled = false,
  readOnly = false,
  size = 'medium',
  max = 5,
  color = 'primary',
  precision = 1,
  showValue = true,
  sx = {},
  ...props
}) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, ...sx }}>
      {label && (
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          {label}
        </Typography>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <MuiRating
          value={value}
          onChange={onChange}
          disabled={disabled}
          readOnly={readOnly}
          size={size}
          max={max}
          precision={precision}
          icon={<Star sx={{ color: color === 'primary' ? '#1976d2' : color }} />}
          emptyIcon={<Star sx={{ color: '#e0e0e0' }} />}
          {...props}
        />
        {showValue && value !== null && (
          <Typography variant="body2" sx={{ color: 'textSecondary', ml: 1 }}>
            {value.toFixed(1)} / {max}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
