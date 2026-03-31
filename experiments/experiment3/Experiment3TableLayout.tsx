import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Animated, Easing, PanResponder, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export function Experiment3TableLayout({ onBack }: { onBack: () => void }) {
  const { height } = useWindowDimensions();

  const topZoneH = Math.max(96, Math.min(132, Math.round(height * 0.23)));
  const bottomZoneH = Math.max(120, Math.min(168, Math.round(height * 0.3)));
  const middleZoneMinH = 140;
  const middleZoneH = Math.max(middleZoneMinH, height - topZoneH - bottomZoneH);

  return (
    <View style={styles.tableRoot} pointerEvents="box-none">
      <View style={styles.topBar}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={onBack}
          hitSlop={10}
        >
          <Text style={styles.backButtonText}>‹ Back</Text>
        </Pressable>
        <View />
        <View style={styles.topBarRightSpacer} />
      </View>

      <View style={[styles.tableTopZone, { height: topZoneH }]}>
        <OpponentHand orientation="top" count={5} />
        <Text style={styles.playerNameTop}>P2</Text>
      </View>

      <View style={[styles.tableMiddleZone, { height: middleZoneH }]}>
        <View style={styles.opponentLeft}>
          <View style={styles.sideStackRowLeft} pointerEvents="none">
            <OpponentHand orientation="left" count={5} />
            <Text style={[styles.playerNameSide, styles.playerNameSideLeft]}>P3</Text>
          </View>
        </View>
        <View style={styles.opponentRight}>
          <View style={styles.sideStackRowRight} pointerEvents="none">
            <Text style={[styles.playerNameSide, styles.playerNameSideRight]}>P4</Text>
            <OpponentHand orientation="right" count={5} />
          </View>
        </View>

        <View style={styles.centerArea}>
          <View style={styles.pilesRow}>
            <Pile topCard="7" />
            <View style={styles.pileGap} />
            <Pile />
          </View>
        </View>
      </View>

      <View style={[styles.tableBottomZone, { height: bottomZoneH }]}>
        <View style={styles.playerYouRow}>
          <Text style={styles.playerNameBottom}>YOU</Text>
        </View>
        <View style={styles.bottomHand}>
          <DraggableSmallCard label="1" color="#E53935" />
          <DraggableSmallCard label="7" color="#FB8C00" />
          <DraggableSmallCard label="SKIP" color="#FDD835" />
          <DraggableSmallCard label="+2" color="#43A047" />
          <DraggableSmallCard label="WILD" color="#1E88E5" />
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

function OpponentHand({
  orientation,
  count,
}: {
  orientation: 'top' | 'left' | 'right';
  count: number;
}) {
  const cards = Array.from({ length: count }, (_, i) => i);
  const isVertical = orientation === 'left' || orientation === 'right';
  const rotate =
    orientation === 'left' ? '-90deg' : orientation === 'right' ? '90deg' : '0deg';

  return (
    <View
      style={[
        styles.opponentHand,
        isVertical ? styles.opponentHandSideOffset : styles.opponentHandTopOffset,
        isVertical ? styles.opponentHandVertical : styles.opponentHandHorizontal,
      ]}
      pointerEvents="none"
    >
      {cards.map((i) => (
        <View
          key={i}
          style={[
            styles.cardBack,
            isVertical ? styles.cardBackVertical : styles.cardBackHorizontal,
            i === 0 ? null : isVertical ? styles.cardBackStackVertical : styles.cardBackStackHorizontal,
            rotate !== '0deg' ? { transform: [{ rotate }] } : null,
          ]}
        >
          <View style={styles.cardBackInner} />
        </View>
      ))}
    </View>
  );
}

function Pile({ topCard }: { topCard?: string }) {
  return (
    <View style={styles.pileWrap}>
      <View style={[styles.pileCard, topCard ? styles.pileDiscard : styles.pileDraw]}>
        {topCard ? (
          <Text style={styles.pileTopCardText}>{topCard}</Text>
        ) : (
          <View style={styles.pileBack}>
            <View style={styles.pileBackInner} />
          </View>
        )}
      </View>
    </View>
  );
}

function DraggableSmallCard({ label, color }: { label: string; color: string }) {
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
        styles.smallCard,
        { backgroundColor: color },
        {
          transform: [{ translateX: pan.x }, { translateY: pan.y }, { scale }],
        },
      ]}
    >
      <Text style={styles.smallCardLabel}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tableRoot: {
    flex: 1,
    backgroundColor: '#07101E',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
  },
  tableTopZone: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  tableMiddleZone: {
    justifyContent: 'center',
  },
  tableBottomZone: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 18,
  },
  opponentLeft: {
    position: 'absolute',
    left: 0,
    top: 10,
    bottom: 10,
    justifyContent: 'center',
    width: 96,
    alignItems: 'center',
  },
  opponentRight: {
    position: 'absolute',
    right: 0,
    top: 10,
    bottom: 10,
    justifyContent: 'center',
    width: 96,
    alignItems: 'center',
  },
  playerNameTop: {
    marginTop: 8,
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  playerNameSide: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.6,
    alignSelf: 'center',
  },
  playerNameSideLeft: {
    transform: [{ rotate: '90deg' }],
  },
  playerNameSideRight: {
    transform: [{ rotate: '-90deg' }],
  },
  sideStackRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sideStackRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  playerNameBottom: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  centerArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pilesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pileGap: {
    width: 14,
  },
  pileWrap: {
    alignItems: 'center',
  },
  pileCard: {
    width: 72,
    height: 102,
    borderRadius: 14,
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  pileDraw: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  pileDiscard: {
    backgroundColor: '#E53935',
  },
  pileBack: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.55)',
    backgroundColor: '#0F2B5B',
    overflow: 'hidden',
  },
  pileBackInner: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: 6,
    bottom: 6,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  pileTopCardText: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 34,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  playerYouRow: {
    marginBottom: 8,
  },
  bottomHand: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 6,
  },
  smallCard: {
    width: 58,
    height: 86,
    borderRadius: 14,
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 7 },
    elevation: 7,
  },
  smallCardLabel: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
  },
  opponentHand: {},
  opponentHandTopOffset: {
    marginTop: 6,
  },
  opponentHandSideOffset: {
    marginTop: 0,
  },
  opponentHandHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  opponentHandVertical: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  cardBack: {
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.55)',
    backgroundColor: '#0F2B5B',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 7 },
    elevation: 6,
    overflow: 'hidden',
  },
  cardBackInner: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: 6,
    bottom: 6,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  cardBackHorizontal: {
    width: 42,
    height: 64,
  },
  cardBackVertical: {
    width: 44,
    height: 62,
  },
  cardBackStackHorizontal: {
    marginLeft: -16,
  },
  cardBackStackVertical: {
    marginTop: -36,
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
});
