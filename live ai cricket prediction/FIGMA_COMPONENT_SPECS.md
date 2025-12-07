# 🧩 Figma Component Specifications

## Detailed Component Measurements

### Buttons

#### Primary Button
```
Desktop:
- Width: Auto (min 120px)
- Height: 48px
- Padding: 16px 24px
- Border Radius: 8px
- Font: Poppins ExtraBold 16px
- Background: Gradient (Blue to Purple)
- Shadow: None

Mobile:
- Width: Auto (min 100px)
- Height: 44px
- Padding: 12px 20px
- Border Radius: 8px
- Font: Poppins ExtraBold 14px
- Background: Gradient (Blue to Purple)
- Shadow: None

Hover State:
- Transform: scale(1.05)
- Shadow: 0 0 30px rgba(0, 180, 255, 0.6)
- Duration: 0.3s
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

Active State:
- Transform: scale(0.95)
- Duration: 0.1s
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

#### Secondary Button
```
Desktop:
- Width: Auto (min 120px)
- Height: 48px
- Padding: 16px 24px
- Border Radius: 8px
- Font: Poppins SemiBold 16px
- Background: Transparent
- Border: 1px solid rgba(0, 180, 255, 0.3)
- Color: #00B4FF

Mobile:
- Width: Auto (min 100px)
- Height: 44px
- Padding: 12px 20px
- Border Radius: 8px
- Font: Poppins SemiBold 14px
- Background: Transparent
- Border: 1px solid rgba(0, 180, 255, 0.3)
- Color: #00B4FF

Hover State:
- Background: rgba(0, 180, 255, 0.1)
- Border: 1px solid rgba(0, 180, 255, 0.5)
- Duration: 0.3s
```

### Cards

#### Glass Card
```
Desktop:
- Width: 100% (responsive)
- Padding: 24px
- Border Radius: 16px
- Background: rgba(255, 255, 255, 0.05)
- Backdrop Blur: 20px
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Shadow: 0 8px 32px rgba(0, 0, 0, 0.3)

Mobile:
- Width: 100%
- Padding: 16px
- Border Radius: 12px
- Background: rgba(255, 255, 255, 0.05)
- Backdrop Blur: 20px
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Shadow: 0 8px 32px rgba(0, 0, 0, 0.3)

Hover State:
- Transform: translateY(-4px)
- Shadow: 0 12px 40px rgba(0, 0, 0, 0.4)
- Border: 1px solid rgba(0, 180, 255, 0.3)
- Duration: 0.3s
```

#### Match Card
```
Desktop:
- Width: 100% (grid: 1/3 width)
- Min Height: 200px
- Padding: 20px
- Border Radius: 16px
- Background: Glass Card
- Gap between elements: 16px

Mobile:
- Width: 100% (or 320px in carousel)
- Min Height: 180px
- Padding: 16px
- Border Radius: 12px
- Background: Glass Card
- Gap between elements: 12px

Hover State:
- Transform: scale(1.02)
- Border: 1px solid rgba(0, 180, 255, 0.5)
- Duration: 0.3s
```

### Navigation

#### Header
```
Desktop:
- Height: 80px
- Padding: 16px 80px
- Background: Glass effect
- Border: Bottom 1px solid rgba(0, 180, 255, 0.2)
- Position: Sticky top
- Logo: 40px height
- Nav Items: 16px Inter SemiBold, 24px spacing

Mobile:
- Height: 64px
- Padding: 16px
- Background: Glass effect
- Border: Bottom 1px solid rgba(0, 180, 255, 0.2)
- Position: Sticky top
- Logo: 32px height
- Hamburger: 24x24px
```

#### Mobile Bottom Nav
```
Mobile Only:
- Height: 64px + safe area
- Padding: 8px 4px
- Background: Glass Strong
- Border: Top 1px solid rgba(0, 180, 255, 0.2)
- Position: Fixed bottom
- Items: 5 items, equal width
- Icon: 24px
- Label: 10px font, below icon
- Active Indicator: 8px width, 2px height, gradient
```

### Forms

#### Input Field
```
Desktop:
- Height: 48px
- Padding: 12px 16px
- Border Radius: 8px
- Background: Glass effect
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Font: 16px Inter Regular
- Placeholder: #666666

Mobile:
- Height: 44px
- Padding: 12px 16px
- Border Radius: 8px
- Background: Glass effect
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Font: 16px Inter Regular
- Placeholder: #666666

Focus State:
- Border: 1px solid rgba(0, 180, 255, 0.5)
- Shadow: 0 0 20px rgba(0, 180, 255, 0.3)
- Duration: 0.3s
```

#### Search Bar
```
Desktop:
- Height: 48px
- Padding: 12px 20px
- Border Radius: 24px (pill)
- Background: Glass effect
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Icon: 20px, left side, 12px from edge
- Font: 16px Inter Regular

Mobile:
- Height: 44px
- Padding: 12px 16px
- Border Radius: 22px (pill)
- Background: Glass effect
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Icon: 18px, left side, 12px from edge
- Font: 16px Inter Regular
```

### Charts

#### Chart Container
```
Desktop:
- Width: 100%
- Height: 400px
- Padding: 16px
- Background: Transparent
- Border Radius: 12px

Mobile:
- Width: 100%
- Height: 200px
- Padding: 12px
- Background: Transparent
- Border Radius: 8px
```

#### Chart Elements
```
Grid Lines:
- Color: rgba(255, 255, 255, 0.1)
- Stroke: 1px
- Style: Dashed

Axis Text:
- Color: #666666
- Font: 12px Roboto Mono Regular
- Spacing: 8px from axis

Data Points:
- Primary: #00B4FF
- Secondary: #9B5CFF
- Success: #00FF8A
- Danger: #FF4242
- Size: 4px (desktop), 3px (mobile)

Tooltip:
- Background: #111726
- Border: 1px solid rgba(0, 180, 255, 0.3)
- Border Radius: 8px
- Padding: 8px 12px
- Font: 12px Inter Regular
- Shadow: 0 4px 16px rgba(0, 0, 0, 0.3)
```

### Badges

#### Status Badge
```
Desktop:
- Height: 24px
- Padding: 4px 12px
- Border Radius: 12px (pill)
- Font: 12px Inter SemiBold
- Live: #FF4242 bg, white text
- Upcoming: #00B4FF bg, white text
- Completed: #666666 bg, white text

Mobile:
- Height: 20px
- Padding: 4px 8px
- Border Radius: 10px (pill)
- Font: 11px Inter SemiBold
- Same colors as desktop
```

### Tabs

#### Tab Container
```
Desktop:
- Height: 48px
- Background: Transparent
- Border: Bottom 1px solid rgba(255, 255, 255, 0.1)
- Padding: 0

Mobile:
- Height: 44px
- Background: Transparent
- Border: Bottom 1px solid rgba(255, 255, 255, 0.1)
- Padding: 0
```

#### Tab Item
```
Desktop:
- Height: 48px
- Padding: 12px 24px
- Font: 16px Inter SemiBold
- Color: #B0B0B0 (default), #00B4FF (active)
- Border: Bottom 2px (active only, gradient)

Mobile:
- Height: 44px
- Padding: 12px 16px
- Font: 14px Inter SemiBold
- Color: #B0B0B0 (default), #00B4FF (active)
- Border: Bottom 2px (active only, gradient)

Hover State:
- Background: rgba(0, 180, 255, 0.1)
- Duration: 0.2s
```

## Animation Timing

### Standard Durations
```
Fast: 0.1s (active states)
Medium: 0.3s (hover states, transitions)
Slow: 0.5s (page transitions, complex animations)
Very Slow: 0.6s (slide up animations)
```

### Easing Functions
```
Ease In: cubic-bezier(0.4, 0, 1, 1)
Ease Out: cubic-bezier(0, 0, 0.2, 1)
Ease In Out: cubic-bezier(0.4, 0, 0.2, 1)
Bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

## Responsive Breakpoints

```
Mobile: < 768px
Tablet: 768px - 1024px
Desktop: > 1024px
Large Desktop: > 1440px
```

## Export Specifications

### Icons
- Format: SVG
- Size: 24x24px (desktop), 20x20px (mobile)
- Stroke: 2px
- Color: Current color (use for theming)

### Images
- Format: WebP (with PNG fallback)
- Sizes: 1x, 2x, 3x for retina
- Compression: 80% quality

### Logos
- Format: SVG (preferred) or PNG
- Size: Variable (maintain aspect ratio)
- Background: Transparent

---

**All specifications ready for Figma implementation!** 🎨

