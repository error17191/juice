import { Canvas, Fill, Group, Paint, RoundedRect } from '@shopify/react-native-skia';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Animated,
  Easing,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

type Rect = { x: number; y: number; w: number; h: number; r: number };

function computeLayout(screenW: number, screenH: number) {
  const padX = 18;
  const padT = 10;
  const padB = 12;

  const topZoneH = Math.max(96, Math.min(132, Math.round(screenH * 0.23)));
  const bottomZoneH = Math.max(120, Math.min(168, Math.round(screenH * 0.3)));
  /** Partition content so top + middle + bottom exactly fits between paddings (same idea as RN table). */
  const innerH = screenH - padT - padB;
  const middleH = Math.max(120, innerH - topZoneH - bottomZoneH);

  const yTop = padT;
  const yMid = yTop + topZoneH;
  const yBot = yMid + middleH;
  const contentBottom = yBot + bottomZoneH;

  const oppBackW = 44;
  const oppBackH = 62;
  const oppOverlapH = 36;
  const oppOverlapW = 16;
  const nameGap = 8;

  /** Same outer size for discard + draw so they read as one pair. */
  const pileW = 68;
  const pileH = 96;
  const pileR = 14;
  const pileGap = 14;

  /** Slightly smaller hand leaves more vertical space before center piles. */
  const smallW = 50;
  const smallH = 74;
  const handGap = 8;

  const cx = screenW / 2;

  const handTopW = oppBackW + (5 - 1) * (oppBackW - oppOverlapW);
  const p2StartX = cx - handTopW / 2;
  const p2CardY = yTop + 8;
  const p2Cards: Rect[] = Array.from({ length: 5 }, (_, i) => ({
    x: p2StartX + i * (oppBackW - oppOverlapW),
    y: p2CardY,
    w: oppBackW,
    h: oppBackH,
    r: 12,
  }));

  const p2Name = { x: cx, y: p2CardY + oppBackH + 8 };

  const midCy = yMid + middleH / 2;

  const pilesTotalW = 2 * pileW + pileGap;
  const discardX = cx - pilesTotalW / 2;
  const drawX = discardX + pileW + pileGap;
  const pileY = midCy - pileH / 2;

  const discard: Rect = { x: discardX, y: pileY, w: pileW, h: pileH, r: pileR };
  const draw: Rect = { x: drawX, y: pileY, w: pileW, h: pileH, r: pileR };

  const stackH = 5 * oppBackH - (5 - 1) * oppOverlapH;
  const leftStartY = yMid + (middleH - stackH) / 2;
  const leftCardsX = padX;
  const p3Cards: Rect[] = Array.from({ length: 5 }, (_, i) => ({
    x: leftCardsX,
    y: leftStartY + i * (oppBackH - oppOverlapH),
    w: oppBackW,
    h: oppBackH,
    r: 12,
  }));
  /** Inner edge of rotated stack toward table center (symmetric geometry for P3 / P4 names). */
  const p3InnerRight = leftCardsX + oppBackW / 2 + oppBackH / 2;
  const p3LabelLeft = p3InnerRight + nameGap;
  const p3LabelTop = midCy - 7;

  const rightCardsX = screenW - padX - oppBackW;
  const rightStartY = leftStartY;
  const p4Cards: Rect[] = Array.from({ length: 5 }, (_, i) => ({
    x: rightCardsX,
    y: rightStartY + i * (oppBackH - oppOverlapH),
    w: oppBackW,
    h: oppBackH,
    r: 12,
  }));
  const p4InnerLeft = rightCardsX + oppBackW / 2 - oppBackH / 2;
  const p4LabelRightEdge = p4InnerLeft - nameGap;
  const p4LabelTop = midCy - 7;

  /** Anchor hand to bottom of bottom zone (matches tableBottomZone padding). */
  const bottomZonePadBottom = 18;
  const handMarginBottom = 6;
  const youLabelGap = 10;
  const cardTopY = contentBottom - bottomZonePadBottom - handMarginBottom - smallH;
  const handTotalW = 5 * smallW + 4 * handGap;
  const handStartX = cx - handTotalW / 2;
  const youNameY = cardTopY - youLabelGap - 14;
  const youName = { x: cx, y: youNameY };

  const bottomCards: Rect[] = Array.from({ length: 5 }, (_, i) => ({
    x: handStartX + i * (smallW + handGap),
    y: cardTopY,
    w: smallW,
    h: smallH,
    r: 12,
  }));

  return {
    discard,
    draw,
    p2Cards,
    p3Cards,
    p4Cards,
    bottomCards,
    p2Name,
    p3LabelLeft,
    p3LabelTop,
    p4LabelRightEdge,
    p4LabelTop,
    youName,
  };
}

function CardBackSkia({ rect, rotationRad = 0 }: { rect: Rect; rotationRad?: number }) {
  const ox = rect.x + rect.w / 2;
  const oy = rect.y + rect.h / 2;
  const body = (
    <Group>
      <RoundedRect x={rect.x} y={rect.y} width={rect.w} height={rect.h} r={rect.r} color="#0F2B5B" />
      <RoundedRect x={rect.x} y={rect.y} width={rect.w} height={rect.h} r={rect.r} color="transparent">
        <Paint style="stroke" strokeWidth={2.5} color="rgba(255,255,255,0.78)" />
      </RoundedRect>
      <RoundedRect
        x={rect.x + 6}
        y={rect.y + 6}
        width={rect.w - 12}
        height={rect.h - 12}
        r={9}
        color="transparent"
      >
        <Paint style="stroke" strokeWidth={1} color="rgba(255,255,255,0.22)" />
      </RoundedRect>
    </Group>
  );
  if (!rotationRad) {
    return body;
  }
  return (
    <Group origin={{ x: ox, y: oy }} transform={[{ rotate: rotationRad }]}>
      {body}
    </Group>
  );
}

function FacePileSkia({ rect, fill }: { rect: Rect; fill: string }) {
  return (
    <Group>
      <RoundedRect x={rect.x} y={rect.y} width={rect.w} height={rect.h} r={rect.r} color={fill} />
      <RoundedRect x={rect.x} y={rect.y} width={rect.w} height={rect.h} r={rect.r} color="transparent">
        <Paint style="stroke" strokeWidth={2.5} color="rgba(255,255,255,0.82)" />
      </RoundedRect>
    </Group>
  );
}

const BOTTOM_COLORS = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5'];
const BOTTOM_LABELS = ['1', '7', 'SKIP', '+2', 'WILD'];

export function Experiment4SkiaTable({ onBack }: { onBack: () => void }) {
  const { width, height } = useWindowDimensions();
  const L = React.useMemo(() => computeLayout(width, height), [width, height]);

  return (
    <View style={styles.root}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Fill color="#07101E" />
        {L.p2Cards.map((r, i) => (
          <CardBackSkia key={`p2-${i}`} rect={r} />
        ))}
        <FacePileSkia rect={L.discard} fill="#E53935" />
        <CardBackSkia rect={L.draw} />
        {L.p3Cards.map((r, i) => (
          <CardBackSkia key={`p3-${i}`} rect={r} rotationRad={-Math.PI / 2} />
        ))}
        {L.p4Cards.map((r, i) => (
          <CardBackSkia key={`p4-${i}`} rect={r} rotationRad={Math.PI / 2} />
        ))}
      </Canvas>

      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <View style={styles.topBar}>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            onPress={onBack}
            hitSlop={10}
          >
            <Text style={styles.backButtonText}>‹ Back</Text>
          </Pressable>
        </View>

        <Text style={[styles.nameTop, { top: L.p2Name.y }]}>P2</Text>
        <View
          pointerEvents="none"
          style={[
            styles.sideNameBox,
            { left: L.p3LabelLeft, top: L.p3LabelTop - 20, width: 32, height: 44 },
          ]}
        >
          <Text style={styles.nameSideLeftInner}>P3</Text>
        </View>
        <View
          pointerEvents="none"
          style={[
            styles.sideNameBox,
            {
              width: 32,
              height: 44,
              left: L.p4LabelRightEdge - 32,
              top: L.p4LabelTop - 20,
            },
          ]}
        >
          <Text style={styles.nameSideRightInner}>P4</Text>
        </View>
        <Text style={[styles.nameBottom, { top: L.youName.y }]}>YOU</Text>
        <View
          pointerEvents="none"
          style={[
            styles.discardFaceHit,
            {
              left: L.discard.x,
              top: L.discard.y,
              width: L.discard.w,
              height: L.discard.h,
            },
          ]}
        >
          <Text style={styles.discardFace}>7</Text>
        </View>

        {BOTTOM_LABELS.map((label, i) => (
          <View
            key={label}
            style={[
              styles.draggableSlot,
              {
                left: L.bottomCards[i]!.x,
                top: L.bottomCards[i]!.y,
                width: L.bottomCards[i]!.w,
                height: L.bottomCards[i]!.h,
              },
            ]}
          >
            <DraggableSmallCard label={label} color={BOTTOM_COLORS[i]!} />
          </View>
        ))}
      </View>

      <StatusBar style="light" />
    </View>
  );
}

function handLabelTextProps(label: string): {
  style: object;
  adjustsFontSizeToFit?: boolean;
  minimumFontScale?: number;
} {
  if (label === '1' || label === '7') {
    return { style: styles.smallCardLabelDigit };
  }
  if (label === '+2') {
    return { style: styles.smallCardLabelPlus };
  }
  return {
    style: styles.smallCardLabelWord,
    adjustsFontSizeToFit: true,
    minimumFontScale: 0.32,
  };
}

function DraggableSmallCard({ label, color }: { label: string; color: string }) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const pan = React.useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const labelProps = handLabelTextProps(label);

  const resetToOrigin = React.useCallback(() => {
    Animated.parallel([
      Animated.spring(pan, { toValue: { x: 0, y: 0 }, speed: 18, bounciness: 7, useNativeDriver: false }),
      Animated.sequence([
        Animated.spring(scale, { toValue: 1.02, speed: 26, bounciness: 9, useNativeDriver: false }),
        Animated.spring(scale, { toValue: 1, speed: 22, bounciness: 7, useNativeDriver: false }),
      ]),
    ]).start();
  }, [pan, scale]);

  const responder = React.useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 2 || Math.abs(g.dy) > 2,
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
    [pan, resetToOrigin, scale]
  );

  return (
    <Animated.View
      {...responder.panHandlers}
      style={[
        styles.smallCard,
        { backgroundColor: color },
        { transform: [{ translateX: pan.x }, { translateY: pan.y }, { scale }] },
      ]}
    >
      <Text
        style={[styles.smallCardLabelBase, labelProps.style]}
        numberOfLines={1}
        adjustsFontSizeToFit={labelProps.adjustsFontSizeToFit ?? false}
        minimumFontScale={labelProps.minimumFontScale}
      >
        {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#07101E',
  },
  topBar: {
    position: 'absolute',
    top: 18,
    left: 18,
    right: 18,
    zIndex: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  backButtonPressed: {
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  backButtonText: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 13,
    fontWeight: '800',
  },
  nameTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
  },
  nameBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
  },
  sideNameBox: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameSideLeftInner: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
    transform: [{ rotate: '90deg' }],
    textAlign: 'center',
  },
  nameSideRightInner: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '900',
    transform: [{ rotate: '-90deg' }],
    textAlign: 'center',
  },
  discardFaceHit: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  discardFace: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 52,
    fontWeight: '900',
    includeFontPadding: false,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  draggableSlot: {
    position: 'absolute',
  },
  smallCard: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 7 },
    elevation: 7,
  },
  smallCardLabelBase: {
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '900',
    textAlign: 'center',
    width: '100%',
    paddingHorizontal: 1,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  smallCardLabelDigit: {
    fontSize: 30,
    lineHeight: 32,
  },
  smallCardLabelPlus: {
    fontSize: 22,
    lineHeight: 24,
  },
  /** Single line: scales down to fit card width (SKIP / WILD). */
  smallCardLabelWord: {
    fontSize: 15,
    lineHeight: 16,
  },
});
