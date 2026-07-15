import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useTheme } from '../../theme/useTheme';
import { useCategoriesQuery } from '../../api/categories/useCategories';
import { getCategoryVisual } from '../../services/categoryIcons';

interface CategoryPickerProps {
  selectedCategoryId: string | null;
  onSelect: (categoryId: string) => void;
}

export function CategoryPicker({ selectedCategoryId, onSelect }: CategoryPickerProps) {
  const theme = useTheme();
  const { data: categories } = useCategoriesQuery();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
      {(categories ?? []).map((category) => {
        const selected = category.id === selectedCategoryId;
        const { icon: Icon, color } = getCategoryVisual(category.name);
        return (
          <Pressable
            key={category.id}
            onPress={() => onSelect(category.id)}
            style={[
              styles.chip,
              {
                backgroundColor: selected ? color : `${color}1A`,
                borderRadius: theme.radii.pill,
              },
            ]}
          >
            <Icon size={15} color={selected ? '#FFFFFF' : color} strokeWidth={2.4} />
            <Text style={{ color: selected ? '#FFFFFF' : theme.colors.textPrimary, fontWeight: '700', fontSize: 13 }}>
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: 16,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginRight: 8,
  },
});
