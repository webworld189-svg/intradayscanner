# 🎨 Components Showcase - Usage Examples

## Buttons

### Primary Button
```tsx
import NeonButton from '@/components/NeonButton'

<NeonButton variant="primary" size="md" glow>
  Get Started
</NeonButton>
```

### Secondary Button
```tsx
<NeonButton variant="secondary" size="lg">
  Learn More
</NeonButton>
```

### Success Button
```tsx
<NeonButton variant="success" size="md">
  Subscribe Now
</NeonButton>
```

### Danger Button
```tsx
<NeonButton variant="danger" size="sm">
  Delete
</NeonButton>
```

### Ghost Button
```tsx
<NeonButton variant="ghost" size="md">
  Cancel
</NeonButton>
```

## Icon Buttons

```tsx
import IconButton from '@/components/IconButton'

<IconButton 
  icon={<span>🔍</span>} 
  variant="primary" 
  size="md"
  glow
/>
```

## Glass Cards

```tsx
import GlassCard from '@/components/GlassCard'

<GlassCard hover neon="blue">
  <h3 className="font-heading text-xl mb-2">Match Prediction</h3>
  <p className="font-body text-gray-300">Content here...</p>
</GlassCard>
```

## Search Bar

```tsx
import SearchBar from '@/components/SearchBar'

<SearchBar 
  onSearch={(query) => {
    console.log('Searching for:', query)
  }}
  placeholder="Search matches..."
/>
```

## Toggle Switches

```tsx
import ToggleSwitch from '@/components/ToggleSwitch'
import { useState } from 'react'

const [enabled, setEnabled] = useState(false)

<ToggleSwitch 
  label="Enable Notifications"
  checked={enabled}
  onChange={setEnabled}
/>
```

## Dark Mode Toggle

```tsx
import DarkModeToggle from '@/components/DarkModeToggle'

<DarkModeToggle />
```

## Progress Bars

```tsx
import ProgressBar from '@/components/ProgressBar'

<ProgressBar 
  value={75}
  max={100}
  label="Win Probability"
  color="blue"
  showValue
  animated
/>
```

## Meters

```tsx
import Meter from '@/components/Meter'

<Meter 
  value={85}
  max={100}
  label="Team Performance"
  color="purple"
  showValue
/>
```

## Dropdowns

```tsx
import Dropdown from '@/components/Dropdown'

const [selected, setSelected] = useState('')

<Dropdown
  options={[
    { value: '1', label: 'India', icon: '🇮🇳' },
    { value: '2', label: 'Australia', icon: '🇦🇺' },
    { value: '3', label: 'England', icon: '🇬🇧' }
  ]}
  value={selected}
  onChange={setSelected}
  placeholder="Select country..."
  label="Country"
/>
```

## Tabs

```tsx
import Tabs from '@/components/Tabs'

<Tabs
  tabs={[
    { 
      id: 'overview', 
      label: 'Overview', 
      content: <div>Overview content</div> 
    },
    { 
      id: 'predictions', 
      label: 'Predictions', 
      content: <div>Predictions content</div> 
    },
    { 
      id: 'stats', 
      label: 'Statistics', 
      content: <div>Stats content</div> 
    }
  ]}
  defaultTab="overview"
/>
```

## Complete Example Page

```tsx
'use client'

import GlassCard from '@/components/GlassCard'
import NeonButton from '@/components/NeonButton'
import ProgressBar from '@/components/ProgressBar'
import Tabs from '@/components/Tabs'
import SearchBar from '@/components/SearchBar'
import { useState } from 'react'

export default function ExamplePage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search */}
      <div className="mb-8">
        <SearchBar 
          onSearch={setSearchQuery}
          placeholder="Search..."
        />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <GlassCard hover neon="blue">
          <h3 className="font-heading text-xl mb-2 gradient-text">
            Match Prediction
          </h3>
          <p className="font-body text-gray-300 mb-4">
            AI-powered predictions for upcoming matches
          </p>
          <NeonButton variant="primary" size="sm">
            View Details
          </NeonButton>
        </GlassCard>

        <GlassCard hover neon="purple">
          <h3 className="font-heading text-xl mb-2 neon-text-purple">
            Player Stats
          </h3>
          <ProgressBar 
            value={85}
            label="Performance"
            color="purple"
            showValue
          />
        </GlassCard>

        <GlassCard hover neon="green">
          <h3 className="font-heading text-xl mb-2 neon-text-green">
            Win Probability
          </h3>
          <div className="text-4xl font-mono font-bold text-neon-green mb-2">
            75%
          </div>
        </GlassCard>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          {
            id: 'overview',
            label: 'Overview',
            content: (
              <GlassCard>
                <p className="font-body">Overview content here...</p>
              </GlassCard>
            )
          },
          {
            id: 'predictions',
            label: 'Predictions',
            content: (
              <GlassCard>
                <p className="font-body">Predictions content here...</p>
              </GlassCard>
            )
          }
        ]}
      />
    </div>
  )
}
```

## Color Usage Examples

### Text Colors
```tsx
<h1 className="gradient-text">Gradient Heading</h1>
<h2 className="neon-text-blue">Neon Blue Text</h2>
<h3 className="neon-text-purple">Neon Purple Text</h3>
<p className="text-neon-green">Success Message</p>
<p className="text-neon-red">Error Message</p>
```

### Background Colors
```tsx
<div className="bg-dark-bg">Main Background</div>
<div className="bg-dark-surface">Card Background</div>
<div className="bg-gradient-primary">Gradient Background</div>
```

### Borders
```tsx
<div className="neon-border">Blue Neon Border</div>
<div className="neon-border-purple">Purple Neon Border</div>
<div className="border border-neon-green/30">Green Border</div>
```

---

**All components are ready to use!** 🚀

