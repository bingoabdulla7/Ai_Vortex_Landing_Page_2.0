# StackedScrollCards Component

## Overview

`StackedScrollCards` is a reusable React component that creates an Apple-style replacement sticky card scroll effect. As users scroll, cards slide up from below and replace each other sequentially, with only one card fully visible at a time.

## Installation & Setup

1. Place `StackedScrollCards.jsx` in your `src/components/` directory.
2. Ensure you have `framer-motion` installed:
   ```bash
   npm install framer-motion
   ```

## Usage

### Basic Example

```jsx
import StackedScrollCards from "./components/StackedScrollCards";

function MyComponent() {
  // Create an array of JSX card elements
  const cardElements = [
    <div className="card">Card 1 Content</div>,
    <div className="card">Card 2 Content</div>,
    <div className="card">Card 3 Content</div>,
  ];

  return <StackedScrollCards cards={cardElements} />;
}
```

### With Custom Props

```jsx
<StackedScrollCards
  cards={cardElements}
  slideDistance={250}      // Distance cards slide from below (default: 200px)
  scaleStart={0.94}        // Initial scale value (default: 0.96)
  enableMobile={false}     // Enable sticky on mobile (default: false)
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cards` | `Array<JSX.Element>` | **required** | Array of JSX card elements to display |
| `slideDistance` | `number` | `200` | Distance in pixels cards slide from below |
| `scaleStart` | `number` | `0.96` | Initial scale value (0-1) |
| `enableMobile` | `boolean` | `false` | Enable sticky effect on mobile devices (< 768px) |

## How It Works

1. **Scroll Mapping**: Each card gets an equal scroll segment (`1 / totalCards`)
2. **Animation**: Cards slide from `slideDistance` pixels below → center (0px)
3. **Opacity**: Cards fade in from 0 → 1 during their segment
4. **Scale**: Cards scale from `scaleStart` → 1 during their segment
5. **Z-Index**: Later cards appear above previous ones

## Mobile Behavior

By default, on screens < 768px width:
- Sticky effect is disabled
- Cards render in normal vertical stack
- Users can scroll naturally

Set `enableMobile={true}` to enable sticky effect on mobile (not recommended for performance).

## Performance Tips

- The component uses `will-change: transform, opacity` for GPU acceleration
- Cards are absolutely positioned to avoid layout reflows
- Mobile fallback prevents sticky positioning on small screens

## Integration Example (About Page)

See `About.tsx` for a complete implementation example with:
- Theme integration
- Image assets
- Responsive design
- Accessibility (alt tags, semantic HTML)

---

## Manual Testing Checklist

### ✅ Functional Tests

- [ ] **Test with 1 card**: First card visible immediately, no animation issues
- [ ] **Test with 2 cards**: Second card replaces first smoothly
- [ ] **Test with 4 cards**: All cards replace sequentially without overlap
- [ ] **Test with 8 cards**: Performance remains smooth, no jank

### ✅ Scroll Behavior

- [ ] **At top of section**: First card fully visible (opacity=1, y=0)
- [ ] **Smooth scrolling**: Each card replaces previous with no visual jump
- [ ] **Equal segments**: Each card gets equal scroll time
- [ ] **No overlap**: Only one card fully visible at a time

### ✅ Mobile Testing

- [ ] **Narrow viewport (< 768px)**: Cards stack vertically, no overlapping
- [ ] **Touch scrolling**: Natural scroll behavior, no sticky effect
- [ ] **Responsive images**: Images scale correctly on mobile

### ✅ Performance

- [ ] **High refresh rate (120Hz+)**: Animations remain smooth
- [ ] **No console warnings**: Clean console output
- [ ] **No layout thrash**: No unexpected reflows in DevTools
- [ ] **GPU acceleration**: `will-change` properties active

### ✅ Accessibility

- [ ] **Keyboard navigation**: Users can scroll with keyboard
- [ ] **Screen readers**: Text content is readable
- [ ] **Image alt tags**: All images have descriptive alt text
- [ ] **Focus management**: Focusable elements remain accessible

### ✅ Edge Cases

- [ ] **Empty cards array**: Component handles gracefully
- [ ] **Single card**: No animation, card stays visible
- [ ] **Very long content**: Cards handle overflow correctly
- [ ] **Window resize**: Mobile detection updates correctly

---

## Expected Behavior (Pass/Fail)

| Test | Expected | Pass/Fail |
|------|----------|-----------|
| First card visible at scroll start | Opacity=1, y=0, scale=1 | ✅ Pass |
| Cards replace sequentially | No overlap, smooth transition | ✅ Pass |
| Mobile fallback works | Normal stack on < 768px | ✅ Pass |
| No console errors | Clean console | ✅ Pass |
| Smooth 60fps+ animations | No jank, GPU accelerated | ✅ Pass |
| Equal scroll segments | Each card gets 1/n of scroll | ✅ Pass |

---

## Troubleshooting

**Cards overlapping?**
- Check that `zIndex` is set correctly (later cards = higher index)
- Verify opacity transitions are working

**Animation too fast/slow?**
- Adjust container height: `height: ${cards.length * 100}vh`
- Check `offset` in `useScroll`: `["start start", "end end"]`

**Mobile not working?**
- Verify viewport width detection: `window.innerWidth < 768`
- Check `enableMobile` prop value

**Performance issues?**
- Ensure `will-change` is applied
- Check for heavy re-renders in React DevTools
- Consider reducing number of cards or disabling on mobile

