# 🎨 Complete Design System - Cricket AI Prediction

## 📐 Design Tokens

### Colors

#### Background Colors
```css
Dark Background: #0A0F1F
Card Background: #111726
Elevated Surface: #1A2332
```

#### Neon Colors
```css
Neon Blue: #00B4FF
Neon Purple: #9B5CFF
Accent Green: #00FF8A (Positive/Run)
Accent Red: #FF4242 (Wicket/Negative)
```

#### Usage
- **Neon Blue**: Primary actions, links, highlights
- **Neon Purple**: Secondary actions, accents
- **Accent Green**: Positive indicators, runs, success states
- **Accent Red**: Negative indicators, wickets, error states

### Typography

#### Font Families
```css
Headings: Poppins ExtraBold (800)
Subheadings: Poppins SemiBold (600)
Body: Inter Regular (400)
Numbers/Scores: Roboto Mono Bold (700)
```

#### Font Sizes
```css
Hero: 72px / Line Height: 86.4px
H1: 48px / Line Height: 57.6px
H2: 36px / Line Height: 46.8px
H3: 24px / Line Height: 33.6px
H4: 20px / Line Height: 28px
Body Large: 18px / Line Height: 28.8px
Body: 16px / Line Height: 25.6px
Body Small: 14px / Line Height: 21px
Caption: 12px / Line Height: 18px
```

#### Typography Classes
- `.font-heading` - Poppins ExtraBold for headings
- `.font-subheading` - Poppins SemiBold for subheadings
- `.font-body` - Inter Regular for body text
- `.font-mono` - Roboto Mono Bold for numbers/scores

### Spacing

#### Grid System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

### Border Radius
```css
Small: 8px
Medium: 12px
Large: 16px
Extra Large: 24px
Full: 9999px
```

### Shadows

#### Glass Shadows
```css
Glass: 0 8px 32px rgba(0, 0, 0, 0.3)
Glass Strong: 0 12px 48px rgba(0, 0, 0, 0.4)
```

#### Neon Glows
```css
Neon Blue: 0 0 20px rgba(0, 180, 255, 0.5)
Neon Purple: 0 0 20px rgba(155, 92, 255, 0.5)
Neon Green: 0 0 20px rgba(0, 255, 138, 0.5)
Neon Red: 0 0 20px rgba(255, 66, 66, 0.5)
Glow Blue: 0 0 30px rgba(0, 180, 255, 0.6)
Glow Purple: 0 0 30px rgba(155, 92, 255, 0.6)
```

### Gradients

```css
Primary Gradient: linear-gradient(135deg, #00B4FF 0%, #9B5CFF 100%)
Success Gradient: linear-gradient(135deg, #00FF8A 0%, #00B4FF 100%)
Danger Gradient: linear-gradient(135deg, #FF4242 0%, #9B5CFF 100%)
Background Gradient: linear-gradient(180deg, #0A0F1F 0%, #111726 50%, #0A0F1F 100%)
```

## 🧩 Components

### 1. Buttons

#### Primary Button
```tsx
<NeonButton variant="primary" size="md">
  Get Started
</NeonButton>
```
- Background: Primary Gradient
- Text: White, Poppins ExtraBold
- Padding: 16px 32px
- Border Radius: 12px
- Shadow: Neon Blue Glow
- Hover: Scale 105%, Enhanced Glow

#### Secondary Button
```tsx
<NeonButton variant="secondary" size="md">
  Learn More
</NeonButton>
```
- Background: Glass with Purple Border
- Text: Neon Purple, Poppins ExtraBold
- Hover: Border opacity increase, Background tint

#### Icon Button
```tsx
<IconButton icon={<Icon />} variant="primary" size="md" />
```
- Variants: Primary, Secondary, Ghost
- Sizes: sm (32px), md (48px), lg (64px)
- Hover: Scale 110%

### 2. Glassmorphism Cards

#### Standard Glass Card
```tsx
<GlassCard hover neon="blue">
  Content
</GlassCard>
```
- Background: rgba(255, 255, 255, 0.05)
- Backdrop Blur: 20px
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Border Radius: 16px
- Shadow: Glass shadow
- Hover: Scale 102%, Border glow

#### Elevated Glass Card
```tsx
<GlassCard className="glass-strong">
  Content
</GlassCard>
```
- Background: rgba(255, 255, 255, 0.08)
- Backdrop Blur: 30px
- Enhanced shadow

### 3. Search Bar

```tsx
<SearchBar 
  onSearch={(query) => console.log(query)}
  placeholder="Search matches, teams, players..."
/>
```
- Glass background
- Neon blue border
- Icon on left
- Clear button on right
- Submit button (desktop only)

### 4. Sticky Headers

```tsx
<Header />
```
- Fixed position
- Glass background with backdrop blur
- Neon border bottom
- Mobile hamburger menu
- Desktop full navigation

### 5. Toggle Switches

#### Dark/Light Mode Toggle
```tsx
<DarkModeToggle />
```

#### Custom Toggle
```tsx
<ToggleSwitch 
  label="Enable Notifications"
  checked={isChecked}
  onChange={setIsChecked}
/>
```
- Background: Gradient when ON, Dark surface when OFF
- Thumb: White circle
- Smooth transition: 300ms

### 6. Charts, Meters, Progress Bars

#### Progress Bar
```tsx
<ProgressBar 
  value={75}
  max={100}
  label="Win Probability"
  color="blue"
  showValue
  animated
/>
```
- Glass background track
- Gradient fill (color-based)
- Animated pulse effect
- Percentage display

#### Meter
```tsx
<Meter 
  value={85}
  max={100}
  label="Team Performance"
  color="purple"
  showValue
/>
```
- Similar to Progress Bar
- Shows value/max format
- Center percentage display

### 7. Dropdowns

```tsx
<Dropdown
  options={[
    { value: '1', label: 'Option 1', icon: '🏏' },
    { value: '2', label: 'Option 2', icon: '🎯' }
  ]}
  value={selected}
  onChange={setSelected}
  placeholder="Select option..."
  label="Choose Option"
/>
```
- Glass background
- Neon border
- Icon support
- Smooth open/close animation
- Click outside to close

### 8. Tabs

```tsx
<Tabs
  tabs={[
    { id: '1', label: 'Overview', content: <div>Content 1</div> },
    { id: '2', label: 'Predictions', content: <div>Content 2</div> }
  ]}
  defaultTab="1"
/>
```
- Glass tab headers
- Active tab: Neon blue text with gradient underline
- Smooth content transition
- Responsive scroll

### 9. Mobile Bottom Nav

```tsx
<MobileBottomNav />
```
- Fixed bottom position
- Glass background
- 4 main navigation items
- Active state indicator
- Icons + Labels
- Mobile only (hidden on desktop)

### 10. Hamburger Menu

Integrated in Header component:
- 3-line icon
- Smooth slide-down animation
- Full navigation links
- Search bar (mobile)
- Language switcher
- Dark mode toggle

## 🎨 Component States

### Interactive States
- **Default**: Base styling
- **Hover**: Scale, glow, border opacity change
- **Active**: Scale down (95%), enhanced glow
- **Focus**: Ring outline, enhanced border
- **Disabled**: Opacity 50%, no interactions

### Loading States
- Skeleton loaders with glass effect
- Spinner with neon glow
- Pulse animation

### Error States
- Red neon border
- Error message with red accent
- Icon indicator

### Success States
- Green neon border
- Success message with green accent
- Icon indicator

## 📱 Responsive Breakpoints

```css
Mobile: 320px - 767px
Tablet: 768px - 1023px
Desktop: 1024px+
```

### Mobile Adaptations
- Single column layouts
- Stacked cards
- Bottom navigation
- Hamburger menu
- Touch-friendly buttons (min 44px)

### Desktop Enhancements
- Multi-column layouts
- Hover effects
- Desktop navigation
- Enhanced spacing
- Larger typography

## ✨ Animations

### Transitions
- Default: 300ms ease
- Fast: 200ms ease
- Slow: 500ms ease

### Keyframe Animations
- **Fade In**: Opacity 0 → 1
- **Slide Up**: Transform translateY(20px) → 0
- **Pulse**: Scale 1 → 1.05 → 1
- **Glow**: Shadow intensity pulse
- **Spin**: 360deg rotation

## 🎯 Usage Guidelines

### Do's ✅
- Use glass cards for content sections
- Apply neon colors for highlights and CTAs
- Use Poppins for headings, Inter for body
- Maintain consistent spacing (4px grid)
- Add hover effects for interactive elements
- Use gradients for primary actions

### Don'ts ❌
- Don't use neon colors for large backgrounds
- Don't mix too many neon colors in one component
- Don't use body font for headings
- Don't skip hover states
- Don't use solid backgrounds (prefer glass)
- Don't forget mobile responsiveness

## 📦 Component Library

All components are located in `/components`:
- `NeonButton.tsx` - All button variants
- `IconButton.tsx` - Icon-only buttons
- `GlassCard.tsx` - Glassmorphism cards
- `SearchBar.tsx` - Search input
- `Header.tsx` - Sticky navigation
- `ToggleSwitch.tsx` - Toggle component
- `DarkModeToggle.tsx` - Theme switcher
- `ProgressBar.tsx` - Progress indicator
- `Meter.tsx` - Meter component
- `Dropdown.tsx` - Dropdown menu
- `Tabs.tsx` - Tab navigation
- `MobileBottomNav.tsx` - Mobile navigation
- `Footer.tsx` - Footer component
- `Newsletter.tsx` - Newsletter signup

## 🚀 Implementation Status

✅ **Completed:**
- Color system
- Typography system
- All button variants
- Glass cards
- Search bar
- Sticky header
- Toggle switches
- Progress bars & meters
- Dropdowns
- Tabs
- Mobile bottom nav
- Hamburger menu

✅ **Ready for Use:**
All components are production-ready and follow the design system specifications.

---

**Design System Version:** 1.0.0  
**Last Updated:** 2025-01-06

