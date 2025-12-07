# 🎨 Figma Developer Instructions - Complete Guide

## 📐 Artboard Specifications

### Desktop Artboards
- **Width**: 1440px
- **Height**: Variable (based on content)
- **Grid**: 8px base grid
- **Columns**: 12 columns with 24px gutters
- **Margins**: 80px left/right, 40px top/bottom

### Mobile Artboards
- **Width**: 375px (iPhone standard)
- **Height**: Variable (based on content)
- **Grid**: 4px base grid
- **Columns**: 1 column with 16px padding
- **Margins**: 16px all sides

## 🎨 Color System

### Primary Colors
```
Dark Background: #0A0F1F
Card Background: #111726
Elevated Surface: #1A2332
```

### Neon Colors
```
Neon Blue: #00B4FF
Neon Purple: #9B5CFF
Accent Green: #00FF8A
Accent Red: #FF4242
```

### Text Colors
```
Primary Text: #FFFFFF
Secondary Text: #B0B0B0
Tertiary Text: #666666
Disabled Text: #404040
```

### Gradients
```
Primary Gradient: linear-gradient(135deg, #00B4FF 0%, #9B5CFF 100%)
Success Gradient: linear-gradient(135deg, #00FF8A 0%, #00B4FF 100%)
Danger Gradient: linear-gradient(135deg, #FF4242 0%, #9B5CFF 100%)
Background Gradient: linear-gradient(180deg, #0A0F1F 0%, #111726 50%, #0A0F1F 100%)
```

## 📝 Typography System

### Font Families
```
Headings: Poppins (ExtraBold 800)
Subheadings: Poppins (SemiBold 600)
Body: Inter (Regular 400, Medium 500, SemiBold 600)
Monospace: Roboto Mono (Bold 700)
```

### Desktop Typography Scale
```
Hero: 72px / 80px (line-height) / -2px (letter-spacing)
H1: 48px / 56px / -1px
H2: 36px / 44px / -0.5px
H3: 24px / 32px / 0px
Body Large: 18px / 28px / 0px
Body: 16px / 24px / 0px
Body Small: 14px / 20px / 0px
Caption: 12px / 16px / 0px
```

### Mobile Typography Scale
```
Hero: 48px / 56px / -1px
H1: 36px / 44px / -0.5px
H2: 28px / 36px / 0px
H3: 20px / 28px / 0px
Body Large: 16px / 24px / 0px
Body: 14px / 20px / 0px
Body Small: 12px / 16px / 0px
Caption: 11px / 14px / 0px
```

## 🧩 Component Library

### 1. Buttons

#### Primary Button
- **Desktop**: 48px height, 16px horizontal padding
- **Mobile**: 44px height, 12px horizontal padding
- **Border Radius**: 8px
- **Background**: Primary Gradient
- **Text**: White, Poppins ExtraBold
- **States**:
  - Default: Gradient background, no shadow
  - Hover: Scale 105%, glow shadow (0 0 30px rgba(0, 180, 255, 0.6))
  - Active: Scale 95%
  - Disabled: 50% opacity

#### Secondary Button
- **Desktop**: 48px height, 16px horizontal padding
- **Mobile**: 44px height, 12px horizontal padding
- **Border Radius**: 8px
- **Background**: Transparent
- **Border**: 1px solid rgba(0, 180, 255, 0.3)
- **Text**: Neon Blue
- **States**:
  - Default: Transparent background
  - Hover: Background rgba(0, 180, 255, 0.1), border rgba(0, 180, 255, 0.5)
  - Active: Scale 95%

#### Ghost Button
- **Desktop**: 48px height, 16px horizontal padding
- **Mobile**: 44px height, 12px horizontal padding
- **Border Radius**: 8px
- **Background**: Transparent
- **Border**: None
- **Text**: Gray-300
- **States**:
  - Default: Transparent
  - Hover: Background rgba(255, 255, 255, 0.05)
  - Active: Scale 95%

#### Icon Button
- **Size**: 40x40px (desktop), 36x36px (mobile)
- **Border Radius**: 8px
- **Background**: Glass effect
- **Icon**: 20px (desktop), 18px (mobile)
- **States**: Same as Secondary Button

### 2. Cards

#### Glass Card (Base)
- **Background**: rgba(255, 255, 255, 0.05)
- **Backdrop Blur**: 20px
- **Border**: 1px solid rgba(255, 255, 255, 0.1)
- **Border Radius**: 16px
- **Shadow**: 0 8px 32px rgba(0, 0, 0, 0.3)
- **Padding**: 24px (desktop), 16px (mobile)
- **States**:
  - Default: As above
  - Hover: TranslateY(-4px), shadow 0 12px 40px rgba(0, 0, 0, 0.4)
  - Active: Scale 98%

#### Glass Card Strong
- **Background**: rgba(255, 255, 255, 0.08)
- **Backdrop Blur**: 30px
- **Border**: 1px solid rgba(255, 255, 255, 0.15)
- **Border Radius**: 16px
- **Shadow**: 0 8px 32px rgba(0, 0, 0, 0.3)
- **Padding**: 24px (desktop), 16px (mobile)

#### Match Card
- **Width**: 100% (responsive)
- **Min Height**: 200px (desktop), 180px (mobile)
- **Border Radius**: 16px
- **Padding**: 20px (desktop), 16px (mobile)
- **States**:
  - Default: Glass Card
  - Hover: Scale 102%, border rgba(0, 180, 255, 0.5)
  - Active: Scale 98%

#### News Card
- **Width**: 100% (responsive)
- **Border Radius**: 16px
- **Padding**: 20px (desktop), 16px (mobile)
- **Image**: 16:9 aspect ratio
- **States**: Same as Match Card

### 3. Charts

#### Chart Container
- **Height**: 400px (desktop), 200px (mobile)
- **Width**: 100%
- **Background**: Transparent
- **Padding**: 16px (desktop), 12px (mobile)
- **Border Radius**: 12px

#### Chart Colors
```
Primary: #00B4FF
Secondary: #9B5CFF
Success: #00FF8A
Danger: #FF4242
Grid Lines: rgba(255, 255, 255, 0.1)
Axis Text: #666666
```

### 4. Navigation

#### Header
- **Height**: 80px (desktop), 64px (mobile)
- **Background**: Glass effect
- **Border**: Bottom 1px solid rgba(0, 180, 255, 0.2)
- **Padding**: 16px 80px (desktop), 16px (mobile)
- **Sticky**: Yes

#### Mobile Bottom Nav
- **Height**: 64px + safe area
- **Background**: Glass Strong
- **Border**: Top 1px solid rgba(0, 180, 255, 0.2)
- **Padding**: 8px 4px
- **Position**: Fixed bottom
- **Items**: 5 items, equal width

#### Hamburger Menu
- **Size**: 24x24px
- **Icon**: 3 lines, 2px stroke
- **Spacing**: 4px between lines
- **States**:
  - Default: 3 horizontal lines
  - Open: X icon (rotated lines)
  - Animation: 0.3s ease

### 5. Forms

#### Input Field
- **Height**: 48px (desktop), 44px (mobile)
- **Border Radius**: 8px
- **Background**: Glass effect
- **Border**: 1px solid rgba(255, 255, 255, 0.1)
- **Padding**: 12px 16px
- **Text**: 16px Inter Regular
- **Placeholder**: #666666
- **States**:
  - Default: As above
  - Focus: Border rgba(0, 180, 255, 0.5), glow shadow
  - Error: Border #FF4242

#### Search Bar
- **Height**: 48px (desktop), 44px (mobile)
- **Border Radius**: 24px (pill shape)
- **Background**: Glass effect
- **Border**: 1px solid rgba(255, 255, 255, 0.1)
- **Padding**: 12px 20px
- **Icon**: 20px, left side
- **States**: Same as Input Field

#### Dropdown
- **Height**: 48px (desktop), 44px (mobile)
- **Border Radius**: 8px
- **Background**: Glass effect
- **Border**: 1px solid rgba(255, 255, 255, 0.1)
- **Padding**: 12px 16px
- **Icon**: 16px chevron, right side
- **States**: Same as Input Field

### 6. Tabs

#### Tab Container
- **Height**: 48px (desktop), 44px (mobile)
- **Background**: Transparent
- **Border**: Bottom 1px solid rgba(255, 255, 255, 0.1)

#### Tab Item
- **Height**: 48px (desktop), 44px (mobile)
- **Padding**: 12px 24px (desktop), 12px 16px (mobile)
- **Text**: 16px Inter SemiBold
- **Border**: Bottom 2px (active only)
- **States**:
  - Default: Gray-300 text
  - Active: Neon Blue text, bottom border gradient
  - Hover: Background rgba(0, 180, 255, 0.1)

### 7. Badges

#### Status Badge
- **Height**: 24px (desktop), 20px (mobile)
- **Padding**: 4px 12px (desktop), 4px 8px (mobile)
- **Border Radius**: 12px (pill)
- **Text**: 12px Inter SemiBold
- **Colors**:
  - Live: #FF4242 background, white text
  - Upcoming: #00B4FF background, white text
  - Completed: #666666 background, white text

#### Category Badge
- **Height**: 28px (desktop), 24px (mobile)
- **Padding**: 6px 16px (desktop), 4px 12px (mobile)
- **Border Radius**: 14px (pill)
- **Background**: Glass effect
- **Border**: 1px solid rgba(0, 180, 255, 0.3)
- **Text**: 12px Inter SemiBold, Neon Blue

## 🎭 Master Symbols

### 1. Glass Card Symbol
- Base component for all cards
- Variants: Default, Strong, Hover
- Properties: Padding, Border Radius, Blur

### 2. Button Symbol
- Variants: Primary, Secondary, Ghost, Icon
- States: Default, Hover, Active, Disabled
- Sizes: Small, Medium, Large

### 3. Chart Symbol
- Base container for all charts
- Variants: Line, Bar, Area, Pie
- Properties: Colors, Grid, Labels

### 4. Navigation Item Symbol
- Variants: Header, Bottom Nav, Sidebar
- States: Default, Active, Hover
- Properties: Icon, Label, Badge

### 5. Form Input Symbol
- Variants: Text, Search, Dropdown, Textarea
- States: Default, Focus, Error, Disabled
- Properties: Label, Placeholder, Helper Text

### 6. Badge Symbol
- Variants: Status, Category, Count
- Colors: Live, Upcoming, Completed, Custom
- Sizes: Small, Medium, Large

## ✨ Animation & Interaction Specifications

### Hover Effects

#### Cards
```
Property: Transform
Value: translateY(-4px)
Duration: 0.3s
Easing: cubic-bezier(0.4, 0, 0.2, 1)

Property: Box Shadow
Value: 0 12px 40px rgba(0, 0, 0, 0.4)
Duration: 0.3s
Easing: cubic-bezier(0.4, 0, 0.2, 1)

Property: Border Color
Value: rgba(0, 180, 255, 0.5)
Duration: 0.3s
Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

#### Buttons
```
Property: Transform
Value: scale(1.05)
Duration: 0.3s
Easing: cubic-bezier(0.4, 0, 0.2, 1)

Property: Box Shadow
Value: 0 0 30px rgba(0, 180, 255, 0.6)
Duration: 0.3s
Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

#### Links
```
Property: Color
Value: #00B4FF
Duration: 0.2s
Easing: ease-in-out

Property: Text Shadow
Value: 0 0 10px rgba(0, 180, 255, 0.8)
Duration: 0.2s
Easing: ease-in-out
```

### Active States

#### Buttons
```
Property: Transform
Value: scale(0.95)
Duration: 0.1s
Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

#### Cards
```
Property: Transform
Value: scale(0.98)
Duration: 0.1s
Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

### Micro-Interactions

#### Loading States
```
Property: Opacity
Value: 0.5
Duration: 0.3s
Easing: ease-in-out

Property: Transform
Value: scale(0.95)
Duration: 0.3s
Easing: ease-in-out
```

#### Success States
```
Property: Background Color
Value: #00FF8A
Duration: 0.3s
Easing: ease-in-out

Property: Scale
Value: scale(1.1) then scale(1)
Duration: 0.5s
Easing: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

#### Error States
```
Property: Background Color
Value: #FF4242
Duration: 0.3s
Easing: ease-in-out

Property: Shake
Value: translateX(-10px) then translateX(10px) (3 times)
Duration: 0.5s
Easing: ease-in-out
```

### Page Transitions

#### Slide Up
```
Property: Transform
Value: translateY(20px) to translateY(0)
Duration: 0.6s
Easing: ease-out

Property: Opacity
Value: 0 to 1
Duration: 0.6s
Easing: ease-out
```

#### Fade In
```
Property: Opacity
Value: 0 to 1
Duration: 0.5s
Easing: ease-in
```

#### Slide Down
```
Property: Transform
Value: translateY(-100%) to translateY(0)
Duration: 0.3s
Easing: ease-out

Property: Opacity
Value: 0 to 1
Duration: 0.3s
Easing: ease-out
```

## 📋 Annotation Guidelines

### Hover Effects Annotations
```
Format: "Hover: [Property] → [Value]"
Example: "Hover: translateY(-4px) + shadow glow"
Color: Neon Blue (#00B4FF)
```

### Micro-Interaction Annotations
```
Format: "Interaction: [Action] → [Effect]"
Example: "Interaction: Click → Scale 95%"
Color: Neon Purple (#9B5CFF)
```

### Animation Cues Annotations
```
Format: "Animation: [Type] ([Duration]s, [Easing])"
Example: "Animation: Fade In (0.5s, ease-in)"
Color: Accent Green (#00FF8A)
```

### State Annotations
```
Format: "[State]: [Properties]"
Example: "Active: Border gradient + glow"
Color: Accent Red (#FF4242)
```

## 🎯 Component Variants

### Button Variants
1. Primary (Gradient)
2. Secondary (Outline)
3. Ghost (Transparent)
4. Icon (Square)
5. Sizes: Small, Medium, Large

### Card Variants
1. Glass (Default)
2. Glass Strong (Elevated)
3. Match Card
4. News Card
5. Stats Card

### Chart Variants
1. Line Chart
2. Bar Chart
3. Area Chart
4. Pie Chart
5. Donut Chart

## 📐 Spacing System

### Desktop Spacing
```
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 80px, 96px
```

### Mobile Spacing
```
4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px
```

## 🔍 Figma Setup Instructions

### 1. Create Artboards
- Desktop: 1440px width
- Mobile: 375px width
- Use Figma's Frame tool

### 2. Set Up Grid
- Desktop: 8px grid, 12 columns, 24px gutters
- Mobile: 4px grid, 1 column, 16px padding

### 3. Create Color Styles
- Add all colors as Color Styles
- Name them: "Neon Blue", "Neon Purple", etc.

### 4. Create Text Styles
- Add all typography as Text Styles
- Name them: "Heading/H1", "Body/Regular", etc.

### 5. Create Components
- Build all components as Components
- Use Variants for states
- Add Auto Layout for responsiveness

### 6. Create Master Symbols
- Convert repeated elements to Components
- Use Instance Swap for variants
- Organize in Component Library

### 7. Add Annotations
- Use Figma's Comment tool
- Color-code by type (hover, animation, state)
- Include duration and easing

### 8. Export Assets
- Export icons as SVG
- Export images as PNG/WebP
- Use 1x, 2x, 3x for retina

## ✅ Checklist

- [x] Desktop artboards (1440px)
- [x] Mobile artboards (375px)
- [x] Component library specifications
- [x] Master symbols definitions
- [x] Hover effects documented
- [x] Micro-interactions documented
- [x] Animation cues documented
- [x] Color system defined
- [x] Typography system defined
- [x] Spacing system defined
- [x] Annotation guidelines provided

---

**Ready for Figma Implementation!** 🚀

