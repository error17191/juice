import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';

export function Experiment1TapMicroPop({ onBack }: { onBack: () => void }) {
  const scale = React.useRef(new Animated.Value(1)).current;

  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.topBar}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={onBack}
          hitSlop={10}
        >
          <Text style={styles.backButtonText}>‹ Back</Text>
        </Pressable>
        <Text style={styles.topBarTitle}>Experiment 1</Text>
        <View style={styles.topBarRightSpacer} />
      </View>

      <Text style={styles.title}>Tap micro-pop</Text>
      <Text style={styles.subtitle}>Tap and hold, then release.</Text>

      <Pressable
        onPressIn={() => {
          Animated.timing(scale, {
            toValue: 0.975,
            duration: 80,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }).start();
        }}
        onPressOut={() => {
          Animated.sequence([
            Animated.spring(scale, {
              toValue: 1.02,
              speed: 28,
              bounciness: 9,
              useNativeDriver: true,
            }),
            Animated.spring(scale, {
              toValue: 1,
              speed: 22,
              bounciness: 7,
              useNativeDriver: true,
            }),
          ]).start();
        }}
      >
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <Text style={styles.cardTitle}>7</Text>
          <Text style={styles.cardSubtitle}>TAP ME</Text>
        </Animated.View>
      </Pressable>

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
  topBar: {
    position: 'absolute',
    top: 18,
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topBarTitle: {
    color: 'rgba(255,255,255,0.70)',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  topBarRightSpacer: {
    width: 70,
  },
  backButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    width: 70,
  },
  backButtonPressed: {
    backgroundColor: 'rgba(255,255,255,0.09)',
    transform: [{ scale: 0.98 }],
  },
  backButtonText: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 13,
    fontWeight: '800',
  },
  card: {
    width: 170,
    height: 250,
    borderRadius: 22,
    backgroundColor: '#E53935',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 14,
  },
  cardTitle: {
    color: 'white',
    fontSize: 88,
    fontWeight: '900',
    letterSpacing: -2,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 6 },
    textShadowRadius: 10,
  },
  cardSubtitle: {
    marginTop: 8,
    color: 'rgba(255,255,255,0.95)',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
