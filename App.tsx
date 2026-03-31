import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Experiment1TapMicroPop,
  Experiment2DraggableHand,
  Experiment3TableLayout,
  Experiment4SkiaTable,
  type Screen,
} from './experiments';

export default function App() {
  const [screen, setScreen] = React.useState<Screen>({ name: 'menu' });

  if (screen.name === 'experiment-1') {
    return <Experiment1TapMicroPop onBack={() => setScreen({ name: 'menu' })} />;
  }
  if (screen.name === 'experiment-2') {
    return <Experiment2DraggableHand onBack={() => setScreen({ name: 'menu' })} />;
  }
  if (screen.name === 'experiment-3') {
    return <Experiment3TableLayout onBack={() => setScreen({ name: 'menu' })} />;
  }
  if (screen.name === 'experiment-4') {
    return <Experiment4SkiaTable onBack={() => setScreen({ name: 'menu' })} />;
  }

  return (
    <View style={styles.container} pointerEvents="box-none">
      <Text style={styles.title}>Examples</Text>
      <Text style={styles.subtitle}>Tap an experiment to open it.</Text>

      <View style={styles.menuList}>
        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => setScreen({ name: 'experiment-1' })}
        >
          <View style={styles.menuItemLeft}>
            <Text style={styles.menuItemTitle}>1) Tap micro-pop</Text>
            <Text style={styles.menuItemDescription}>Press-in scale + release overshoot settle.</Text>
          </View>
          <Text style={styles.menuItemChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => setScreen({ name: 'experiment-2' })}
        >
          <View style={styles.menuItemLeft}>
            <Text style={styles.menuItemTitle}>2) Draggable hand (5 cards)</Text>
            <Text style={styles.menuItemDescription}>Drag anywhere, springs back on release.</Text>
          </View>
          <Text style={styles.menuItemChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => setScreen({ name: 'experiment-3' })}
        >
          <View style={styles.menuItemLeft}>
            <Text style={styles.menuItemTitle}>3) Table layout (RN Views)</Text>
            <Text style={styles.menuItemDescription}>4 players + piles (layout prototype).</Text>
          </View>
          <Text style={styles.menuItemChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => setScreen({ name: 'experiment-4' })}
        >
          <View style={styles.menuItemLeft}>
            <Text style={styles.menuItemTitle}>4) Table layout (Skia)</Text>
            <Text style={styles.menuItemDescription}>Coordinate-based draw + RN overlays.</Text>
          </View>
          <Text style={styles.menuItemChevron}>›</Text>
        </Pressable>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1220',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 18,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: -10,
    marginBottom: 18,
  },
  menuList: {
    width: '100%',
    maxWidth: 520,
    gap: 10,
  },
  menuItem: {
    width: '100%',
    maxWidth: 520,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuItemPressed: {
    transform: [{ scale: 0.99 }],
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  menuItemLeft: {
    flexShrink: 1,
    paddingRight: 12,
  },
  menuItemTitle: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  menuItemDescription: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12,
    fontWeight: '600',
  },
  menuItemChevron: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 28,
    fontWeight: '700',
    marginTop: -2,
  },
});
