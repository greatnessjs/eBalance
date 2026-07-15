import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface BrandIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

/** Apple's bitten-apple mark rendered in `currentColor` so it adapts to
 * light/dark theme, matching the surrounding button's text color. */
export function AppleIcon({ size = 18, color = '#000000' }: BrandIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={color}
        d="M17.05 12.536c-.03-2.99 2.437-4.428 2.55-4.5-1.39-2.03-3.55-2.31-4.32-2.34-1.83-.19-3.58 1.08-4.51 1.08-.94 0-2.36-1.05-3.88-1.02-1.99.03-3.83 1.16-4.85 2.95-2.07 3.59-.53 8.87 1.47 11.78.98 1.42 2.14 3.01 3.66 2.95 1.46-.06 2.02-.95 3.79-.95 1.77 0 2.27.95 3.82.92 1.58-.02 2.58-1.43 3.55-2.86.93-1.37 1.51-2.71 1.53-2.78-.03-.01-2.93-1.13-2.96-4.46z"
      />
      <Path
        fill={color}
        d="M13.31 4.945c.83-1.01 1.39-2.4 1.24-3.79-1.19.05-2.66.82-3.52 1.82-.77.88-1.44 2.3-1.26 3.65 1.31.1 2.65-.67 3.54-1.68z"
      />
    </Svg>
  );
}
