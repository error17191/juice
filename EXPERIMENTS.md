# Juice: Game Feel Experiments (Frontend)

This repo is a playground for **isolated “game feel” experiments** inspired by mobile card games (UNO-like).

## How we’ll work

- **One experiment at a time**: each effect is implemented behind a flag so we can toggle it on/off.
- **Judged by feel**: every experiment includes a quick “success criteria” so we keep what’s good and discard what’s not.
- **Stack assumption (recommended)**: Expo (React Native) + TypeScript + Reanimated + Gesture Handler + Skia.
  - If we use a different stack, we’ll keep the same experiment list and map each one to equivalent APIs.

## Global defaults (tweak per experiment)

- **Micro feedback**: 60–180ms
- **Core motion (card move)**: 220–420ms
- **Big moments**: 350–700ms
- **Easing**:
  - **Ease-out** for “coming to rest”
  - **Spring** for “snap” + overshoot
  - **Anticipation → impact → settle** for special actions

## Experiments menu

Each experiment should be runnable on its own.

### 1) Tap micro-pop (press in/out)

- **Goal**: input feels instant (no “did it register?”)
- **Recipe**:
  - On press-in: scale to `0.97–0.985` quickly
  - On release: return to `1.0` with a tiny overshoot (`1.01–1.03`)
- **Defaults**:
  - press-in: `60–90ms` ease-out
  - release: spring (low damping) `140–220ms`
- **Success criteria**: taps feel responsive even if the backend response is delayed.

### 2) Selection lift + rim light

- **Goal**: selected card is readable at a glance
- **Recipe**:
  - Lift selected card upward and add an outline/glow
  - Slight saturation/brightness boost for selected state
- **Defaults**:
  - lift: `y = -10 to -16`
  - transition: `140–220ms` ease-out
- **Success criteria**: you can identify the selected card from peripheral vision.

### 3) Invalid action feedback (shake + pulse)

- **Goal**: communicate “not allowed” without text
- **Recipe**:
  - Quick horizontal shake
  - Red/amber outline pulse + subtle “thud” sound (optional)
- **Defaults**:
  - duration: `220–300ms`
  - shake amplitude: `6–10px`
- **Success criteria**: player immediately understands they must choose a different card/action.

### 4) Card throw arc (hand → pile)

- **Goal**: playing a card feels physical, not like teleporting
- **Recipe**:
  - Move card on a curved path
  - Add slight rotation during travel that stabilizes on landing
- **Defaults**:
  - duration: `260–380ms`
  - arc height: `40–120px` (scale with distance)
  - rotation: `±8–18°` (ease to `0°` on land)
- **Success criteria**: the motion reads as “place/throw onto pile” even at high speed.

### 5) Anticipation → impact → settle (special actions)

- **Goal**: special cards feel punchy and “important”
- **Recipe**:
  - tiny pre-move (anticipation), then fast action (impact), then bounce (settle)
- **Defaults**:
  - anticipation: `40–70ms` (small pull-back)
  - impact: `140–220ms` (fast)
  - settle: `90–160ms` spring
- **Success criteria**: special actions feel exciting without slowing gameplay.

### 6) Pile “accept” animation (landing confirmation)

- **Goal**: card landing feels like a satisfying “click”
- **Recipe**:
  - When a card lands, the pile scales up slightly then returns
  - Shadow/glow blooms very briefly
- **Defaults**:
  - scale: `1.00 → 1.03–1.06 → 1.00`
  - duration: `120–180ms`
- **Success criteria**: landing is readable with audio muted.

### 7) Deck draw: pop-out + elastic snap to hand

- **Goal**: drawing remains fun even when repeated
- **Recipe**:
  - Card pops out of deck, then snaps into the correct hand slot with spring
- **Defaults**:
  - duration: `320–520ms` (shorter when drawing many)
  - final 30–40%: spring snap
- **Success criteria**: repeated draws still feel satisfying and not sluggish.

### 8) Hand fan layout + smooth reflow

- **Goal**: the hand never “jumps” when cards change
- **Recipe**:
  - Arrange hand on an arc; animate neighboring cards into new positions
  - Optional slight stagger for “wave” feel
- **Defaults**:
  - duration: `180–260ms`
  - stagger: `10–20ms` per card (cap overall time)
- **Success criteria**: adding/removing a card keeps the hand stable and readable.

### 9) Drag hover: lift + shadow + velocity tilt

- **Goal**: dragging feels like holding a real card
- **Recipe**:
  - While dragging: scale up slightly, increase shadow, tilt based on velocity
- **Defaults**:
  - scale: `1.03–1.08`
  - tilt: proportional to `dx/dt`, clamp `±6–12°`
- **Success criteria**: drag is enjoyable even without any VFX.

### 10) Screen punch (micro-zoom on impact)

- **Goal**: add “weight” to impactful events
- **Recipe**:
  - quick camera/scene scale up then back
- **Defaults**:
  - scale: `1.00 → 1.01–1.03 → 1.00`
  - duration: `90–140ms`
- **Success criteria**: you feel impact without noticing “camera movement.”

### 11) Spotlight focus (staging)

- **Goal**: guide attention during prompts (wild color pick, special chain)
- **Recipe**:
  - dim background and highlight a focal region (radial gradient)
- **Defaults**:
  - fade: `120–200ms`
  - dim alpha: `0.25–0.55` depending on UI clutter
- **Success criteria**: users understand what to do next without extra text.

### 12) Parallax depth (subtle background drift)

- **Goal**: make scene feel layered/premium
- **Recipe**:
  - shift background slightly based on drag/touch position
- **Defaults**:
  - max shift: `4–12px`
  - smoothing: `120–200ms`
- **Success criteria**: feels “nice” but never distracting.

### 13) Speed-based trail streak (only when fast)

- **Goal**: make fast plays look exciting without noise
- **Recipe**:
  - show a trail only above a velocity threshold
- **Defaults**:
  - threshold: tune so normal moves show none
  - trail length: `80–180px`
  - fade: `90–160ms`
- **Success criteria**: trails appear rarely, but look great when they do.

### 14) Impact burst particles (color-matched)

- **Goal**: emphasize landings/specials with a short burst
- **Recipe**:
  - emit particles from landing point; fade quickly
- **Defaults**:
  - count: `12–24`
  - lifetime: `200–450ms`
  - spread: `60–120°`
- **Success criteria**: adds delight without obscuring cards.

### 15) Glow pulse for special cards

- **Goal**: specialness is obvious from peripheral vision
- **Recipe**:
  - expanding outer glow synced with impact timing
- **Defaults**:
  - duration: `250–400ms`
  - max glow: subtle-to-medium (avoid “neon fog”)
- **Success criteria**: players instantly notice a special card was played.

### 16) Ambient sparkles (premium “polish” layer)

- **Goal**: add life to the table with minimal distraction
- **Recipe**:
  - occasional tiny sparkles near the top card or UI frame
- **Defaults**:
  - rate: `1–2/sec` max
  - very low alpha
- **Success criteria**: you miss it when it’s off, but you don’t notice it when it’s on.

### 17) Micro chromatic aberration hit (use sparingly)

- **Goal**: subconscious “snap” on impact
- **Recipe**:
  - 1–2 frames of tiny RGB split on impact moments
- **Defaults**:
  - offset: `0.5–1.5px`
  - duration: `16–33ms`
- **Success criteria**: adds crispness; if you clearly see it, it’s too strong.

### 18) Overlay transitions with shared-element feel (color picker, prompts)

- **Goal**: overlays feel connected to the game world
- **Recipe**:
  - animate prompt from the pile/trigger point; backdrop fades in
- **Defaults**:
  - duration: `220–360ms`
  - overshoot: `1.02–1.04`
- **Success criteria**: overlays never feel like a “hard cut.”

### 19) Callout choreography (“UNO!”, “Nice!”, streaks)

- **Goal**: celebrate without blocking gameplay
- **Recipe**:
  - badge pops in, subtle wobble, then fades/moves out
- **Defaults**:
  - total: `400–800ms`
  - wobble: very small
- **Success criteria**: you feel rewarded, but your next action is never delayed.

### 20) Haptics palette (cheap, high-impact polish)

- **Goal**: distinct tactile signatures per event
- **Recipe**:
  - map events to haptics: tap / land / special / win
- **Defaults**:
  - keep haptics short and consistent; avoid spamming during rapid sequences
- **Success criteria**: players can “feel” the game while looking away.

### 21) Sound layering rules (avoid chaos)

- **Goal**: audio adds clarity without clutter
- **Recipe**:
  - quiet tick for UI, whoosh for travel, click for land, stinger for special
  - cap simultaneous SFX and prioritize the latest/most important
- **Success criteria**: no clipping, no “sound soup” during fast turns.

### 22) Optimistic animation + authoritative correction (latency-friendly)

- **Goal**: backend-driven game still feels instant
- **Recipe**:
  - animate immediately on input
  - if backend rejects/corrects: slide back + shake + small error cue
- **Defaults**:
  - correction duration: `180–260ms`
- **Success criteria**: corrections look intentional, not buggy.

### 23) Event queue + compression (burst handling)

- **Goal**: server bursts don’t create long unskippable animation trains
- **Recipe**:
  - compress repeated events (e.g., 5 draws) into fewer visual beats + counter
- **Defaults**:
  - cap sequence playback time (e.g. `<= 900ms` for multi-draw)
- **Success criteria**: game stays readable and fast under bursts.

## Suggested first sequence (fastest to “feels like a game”)

1. Tap micro-pop
2. Selection lift + rim light
3. Card throw arc
4. Pile accept animation
5. Impact burst particles
6. Screen punch

## Notes

- We can implement these without committing to game rules on-device; we only need a stream of UI events like `PLAY_CARD`, `DRAW_CARD`, `INVALID_ACTION`, etc.
- Once we have a few experiments working, we’ll standardize:
  - a small **effects vocabulary** (names + parameters)
  - a **timeline system** (queue, interrupt, compress)
  - a **performance budget** (frame time + max particles + max blur)

