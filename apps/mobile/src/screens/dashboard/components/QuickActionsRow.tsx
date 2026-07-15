import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { IconTile } from '../../../components/ui/IconTile';

interface QuickAction {
  label: string;
  icon: LucideIcon;
  color?: string;
  onPress: () => void;
}

export function QuickActionsRow({ actions }: { actions: QuickAction[] }) {
  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <IconTile key={action.label} icon={action.icon} label={action.label} color={action.color} onPress={action.onPress} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
});
