import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Animated, Easing, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';

export function Experiment2DraggableHand({ onBack }: { onBack: () => void }) {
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
        <Text style={styles.topBarTitle}>Experiment 2</Text>
        <View style={styles.topBarRightSpacer} />
      </View>

      <Text style={styles.title}>Draggable hand</Text>
      <Text style={styles.subtitle}>Drag any card; release to spring back.</Text>

      <View style={styles.hand}>
        <DraggableCard label="1" color="#E53935" />
        <DraggableCard label="7" color="#FB8C00" />
        <DraggableCard label="SKIP" color="#FDD835" />
        <DraggableCard label="+2" color="#43A047" />
        <DraggableCard label="WILD" color="#1E88E5" />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

function DraggableCard({ label, color }: { label: string; color: string }) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const pan = React.useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

  const resetToOrigin = React.useCallback(() => {
    Animated.parallel([
      Animated.spring(pan, {
        toValue: { x: 0, y: 0 },
        speed: 18,
        bounciness: 7,
        useNativeDriver: false,
      }),
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 1.02,
          speed: 26,
          bounciness: 9,
          useNativeDriver: false,
        }),
        Animated.spring(scale, {
          toValue: 1,
          speed: 22,
          bounciness: 7,
          useNativeDriver: false,
        }),
      ]),
    ]).start();
  }, [pan, scale]);

  const responder = React.useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_evt, gestureState) =>
          Math.abs(gestureState.dx) > 2 || Math.abs(gestureState.dy) > 2,
        onPanResponderGrant: () => {
          Animated.timing(scale, {
            toValue: 0.975,
            duration: 80,
            easing: Easing.out(Easing.quad),
            useNativeDriver: false,
          }).start();
        },
        onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
        onPanResponderRelease: resetToOrigin,
        onPanResponderTerminate: resetToOrigin,
      }),
    [pan.x, pan.y, resetToOrigin, scale]
  );

  return (
    <Animated.View
      {...responder.panHandlers}
      style={[
        styles.handCard,
        { backgroundColor: color },
        {
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
            { scale },
          ],
        },
      ]}
    >
      <Text style={styles.handCardLabel}>{label}</Text>
    </Animated.View>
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
  hand: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 10,
  },
  handCard: {
    width: 120,
    height: 175,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  handCardLabel: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.6,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
});
