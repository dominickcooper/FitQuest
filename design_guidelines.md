# Design Guidelines: Gamified Weight & Fitness Tracking App

## Design Approach: Reference-Based (Gamified Health Apps)

**Primary References**: Duolingo (gamification mastery), Strava (fitness achievements), Apple Fitness+ (premium health UI), Fitbit (comprehensive tracking)

**Core Principle**: Balance playful engagement with trustworthy health tracking - create motivation through game mechanics while maintaining credibility for health data.

---

## Color Palette

**Light Mode:**
- Primary Brand: 220 75% 50% (vibrant blue - trust and energy)
- Success/Achievement: 142 70% 45% (emerald green - progress and health)
- Warning/Streak: 25 90% 55% (energetic orange - urgency and motivation)
- Background: 220 15% 98% (soft off-white)
- Surface: 0 0% 100% (pure white cards)
- Text Primary: 220 20% 15%
- Text Secondary: 220 10% 45%

**Dark Mode:**
- Primary Brand: 220 75% 55%
- Success/Achievement: 142 65% 50%
- Warning/Streak: 25 85% 60%
- Background: 220 20% 8%
- Surface: 220 15% 12%
- Text Primary: 220 5% 95%
- Text Secondary: 220 5% 65%

---

## Typography

**Fonts**: Inter (UI/data), Outfit (headings/gamification elements)

- Hero Numbers (weight/points): Outfit 48px/700
- Section Headers: Outfit 24px/600
- Card Titles: Inter 18px/600
- Body Text: Inter 15px/400
- Metrics/Stats: Inter 14px/500 (tabular numbers)
- Badge Text: Outfit 12px/700 uppercase

---

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Page margins: px-4 md:px-6 lg:px-8
- Card spacing: space-y-6

**Grid System**: 
- Dashboard: 1-column mobile, 2-column tablet, 3-column desktop
- Metrics: grid-cols-2 md:grid-cols-4 for stat cards
- Badge Collection: grid-cols-3 md:grid-cols-4 lg:grid-cols-6

---

## Component Library

### Navigation
- Fixed top bar with app logo, points counter (coin icon + number), and profile avatar
- Bottom tab navigation (Dashboard, Track, Badges, Profile) with active state indicators
- Floating action button for quick weight logging

### Dashboard Cards
- **Points & Level Card**: Large centered display with circular progress ring, current level, points to next level
- **Weight Progress Chart**: Line graph (7/30/90 day views), smooth curves, gradient fill under line, milestone markers
- **Current Streak**: Prominent display with flame icon, day counter, calendar visualization of check-ins
- **Today's Metrics**: 4-tile grid showing steps, calories, active minutes, water intake with icon + number + small progress bar

### Data Visualization
- Progress rings (Apple Watch-style) for goals - thick strokes with gradient fills
- Line charts with smooth curves, dot markers for data points, gradient area fills
- Bar charts for weekly comparisons - rounded tops, subtle shadows
- Percentage displays with circular progress indicators

### Gamification Elements
- **Badge Cards**: Circular badge icon, name, unlock criteria, locked/unlocked states (grayscale when locked, full color + glow when unlocked)
- **Achievement Toast**: Slide-in notification with confetti effect (CSS-based), badge icon, congratulations message
- **Point Indicators**: +X points animation when actions completed, coin/star icon with number
- **Streak Flame**: Animated flame icon that intensifies with longer streaks
- **Level Progress Bar**: Horizontal bar showing XP to next level, milestone markers

### Forms & Input
- **Weight Entry**: Large number input with kg/lbs toggle, date picker, body fat % optional field
- **Metric Sliders**: Range inputs for approximate daily values with visual feedback
- **Goal Setting**: Target weight input with projected timeline based on healthy rate

### Data Display Cards
- White/dark surface with subtle shadow (shadow-sm)
- Rounded corners (rounded-xl)
- Consistent padding (p-6)
- Header with icon + title + action menu
- Data section with clear hierarchy
- Footer with timestamp or action button

### Buttons & Actions
- Primary: Solid fill with primary color, medium rounding (rounded-lg)
- Secondary: Outline style for less important actions
- Icon Buttons: Circular (rounded-full) for quick actions
- Floating Action Button: Large circular button (w-14 h-14) with shadow-lg, primary color

---

## Page-Specific Layouts

### Dashboard (Home)
- Sticky header with points counter
- Hero section: Points & level display with progress ring
- Quick stats: 2x2 grid of today's metrics
- Weight chart: Full-width interactive graph
- Streak section: Calendar heatmap showing check-in consistency
- Recent badges: Horizontal scroll of latest unlocked achievements

### Track Page
- Large weight input at top (prominent, easy-access)
- Historical log: List of previous entries with date, weight, change indicator
- Quick add fitness metrics: Expandable sections for steps, calories, activities
- Graph preview of trends

### Badges Page
- Filter tabs: All, Locked, Unlocked
- Masonry grid of badge cards
- Each badge shows icon, name, unlock criteria, progress bar if in progress
- Modal on tap showing badge details, unlock date, associated points earned

### Profile Page
- User stats summary: Total points, level, days active, total weight lost
- Achievement highlights: Longest streak, total badges
- Goal management: Current targets, adjust goals
- Settings: Units, notifications, data export

---

## Micro-Interactions

- Badge unlock: Scale + glow animation
- Point gain: Number count-up with bounce
- Streak update: Flame flicker animation
- Data entry: Success checkmark animation
- Level up: Full-screen celebration with confetti (CSS particles)
- Chart interactions: Tooltip on hover/tap with precise values

---

## Images

**Profile Avatars**: User-uploaded or default gradient circles
**Badge Icons**: Illustrated vector graphics - trophies, medals, flames, mountains, etc. (use Font Awesome or Hero Icons for consistency)
**Empty States**: Friendly illustrations for "No data yet" - encourage first entry

**No large hero image** - app is utility-focused dashboard, not marketing landing.

---

## Accessibility

- Maintain WCAG AA contrast ratios (4.5:1 text, 3:1 UI)
- All interactive elements minimum 44x44px touch targets
- Progress indicators include text labels, not color alone
- Dark mode fully supports all components including inputs
- Keyboard navigation for all interactive elements
- Screen reader labels for icons and gamification elements