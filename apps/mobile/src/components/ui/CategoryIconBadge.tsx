import React from 'react';
import { StyleSheet, View } from 'react-native';
import { getCategoryVisual } from '../../services/categoryIcons';

interface CategoryIconBadgeProps {
  categoryName: string | null | undefined;
  size?: number;
}

export function CategoryIconBadge({ categoryName, size = 44 }: CategoryIconBadgeProps) {
  const { icon: Icon, color } = getCategoryVisual(categoryName);

  return (
    <View
      style={[
        styles.badge,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${color}1F`,
        },
      ]}
    >
      <Icon size={size * 0.5} color={color} strokeWidth={2.2} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
