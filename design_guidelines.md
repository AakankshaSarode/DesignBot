# Design Guidelines: School Book Supplier Inventory & Sales Management System

## Design Approach: Material Design System
**Rationale:** This utility-focused application requires efficient data management, quick operations during high-pressure sales periods, and clear information hierarchy. Material Design provides robust patterns for data-dense interfaces, tables, forms, and admin dashboards while maintaining excellent usability.

## Core Design Principles
1. **Speed First:** Every interaction optimized for rapid sales processing during distribution stalls
2. **Data Clarity:** Information hierarchy that makes inventory levels and sales data immediately scannable
3. **Operational Reliability:** Consistent, predictable UI patterns for stress-free daily use
4. **Multi-Context Adaptability:** Works equally well in warehouse offices and school distribution stalls

## Color Palette

### Light Mode (Primary)
- **Primary Brand:** 220 70% 45% (Deep Blue - trust and professionalism)
- **Primary Variant:** 220 70% 35% (Darker blue for hover states)
- **Success/In-Stock:** 142 70% 40% (Green for positive stock indicators)
- **Warning/Low-Stock:** 38 90% 50% (Amber for stock alerts)
- **Error/Out-of-Stock:** 0 70% 50% (Red for critical alerts)
- **Surface:** 220 20% 98% (Light neutral background)
- **Surface Variant:** 220 15% 95% (Card backgrounds)
- **On-Surface:** 220 10% 20% (Primary text)

### Dark Mode (Optional Support)
- **Primary:** 220 70% 60% (Lighter blue for dark backgrounds)
- **Surface:** 220 15% 12% (Dark background)
- **Surface Variant:** 220 15% 18% (Elevated surfaces)
- **On-Surface:** 220 10% 95% (Light text)

## Typography
**Font Stack:** Inter (via Google Fonts CDN) - Excellent readability for data-heavy interfaces

### Hierarchy
- **Display (Dashboard Headers):** 2.5rem (40px), font-weight: 700, tracking: -0.02em
- **H1 (Page Titles):** 2rem (32px), font-weight: 600
- **H2 (Section Headers):** 1.5rem (24px), font-weight: 600
- **H3 (Card Headers):** 1.25rem (20px), font-weight: 500
- **Body Large (Primary Content):** 1rem (16px), font-weight: 400, line-height: 1.5
- **Body (Default):** 0.875rem (14px), font-weight: 400, line-height: 1.5
- **Caption (Table Data, Meta):** 0.75rem (12px), font-weight: 400, line-height: 1.4
- **Button Text:** 0.875rem (14px), font-weight: 500, letter-spacing: 0.02em

## Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16 (consistent 8px base grid)

### Grid Structure
- **Max Container Width:** max-w-7xl (1280px) for dashboard views
- **Sidebar Width:** 280px (desktop), collapsible on mobile
- **Content Padding:** px-6 py-4 (standard), px-4 py-3 (mobile)
- **Card Spacing:** gap-6 for card grids, gap-4 for form fields

### Responsive Breakpoints
- Mobile: Single column, bottom navigation
- Tablet (md:768px): Compact sidebar, 2-column grids where appropriate
- Desktop (lg:1024px): Full sidebar, multi-column data views

## Component Library

### Navigation
**Sidebar Navigation (Desktop)**
- Fixed left sidebar with school/section organization
- Active state: filled background with primary color, white text
- Icons from Heroicons (via CDN) - 20px size for menu items
- Collapsible section groups for school-wise organization

**Top Bar**
- Fixed header with system title, quick actions (barcode scan, new sale)
- Admin profile dropdown (right-aligned)
- Notification badge for low stock alerts

**Mobile Navigation**
- Bottom tab bar with 4-5 core functions (Inventory, Sales, Scan, Reports, More)

### Data Display

**Inventory Tables**
- Alternating row backgrounds (white/surface-variant) for readability
- Fixed header on scroll
- Sortable columns with clear visual indicators
- Stock level color coding: Green (>20), Amber (5-20), Red (<5)
- Quick action buttons (Edit, View Details) in last column
- Compact row height: py-3 for efficient screen use

**Sales Dashboard Cards**
- Elevated cards (shadow-md) with rounded corners (rounded-lg)
- Large metric numbers (3rem, font-weight: 700) with descriptive labels
- Icon + number + trend indicator layout
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

**School Selector**
- Dropdown or tab system for switching between schools
- Sticky position when scrolling through inventory
- Clear active school indicator

### Forms & Input

**Barcode Scanning Interface**
- Prominent scan button with camera icon (fixed bottom-right or top-right during sales)
- Real-time feedback when barcode detected
- Manual entry fallback option

**Sales Entry Form**
- Auto-complete book search with dropdown suggestions
- Quantity stepper (+/- buttons) with manual input
- Running total display (large, prominent)
- Add item button (primary color, full width on mobile)
- Shopping cart style item list with remove buttons

**Admin Forms**
- Standard Material Design form patterns
- Floating labels or stacked labels based on field type
- Clear error states with red text and icons
- Required field indicators (*)
- Save/Cancel button pair (right-aligned)

### Receipts

**Print Layout**
- Clean, minimal black and white design
- School header with logo placeholder
- Table format for books purchased (Title, Class, Publisher, Qty, Price)
- Clear total section
- Footer with thank you message and date/receipt number
- Optimized for thermal printer (58mm or 80mm width)

### Reporting Components

**Charts & Visualizations**
- Bar charts for school-wise sales comparison
- Line charts for sales trends over distribution days
- Pie charts for publisher-wise distribution
- Color scheme consistent with primary palette
- Chart.js or similar lightweight library

**Report Tables**
- Export buttons (CSV, PDF) - prominent placement
- Date range filters with calendar picker
- Summary row with totals (sticky footer or highlighted row)

### Admin Dashboard

**User Management Table**
- Admin list with role badges
- Action buttons: Edit, Remove (with confirmation modal)
- Add admin button: floating action button (FAB) style or header placement

**System Settings**
- Card-based settings sections
- Toggle switches for features
- Clear save confirmations

## Interactions & States

**Loading States**
- Skeleton screens for tables and cards
- Spinner for button actions (same button with loading state)
- Progress bar for data sync/export operations

**Hover States**
- Table rows: subtle background color change (surface-variant)
- Buttons: 8% opacity overlay on primary color
- Cards: elevation increase (shadow-md to shadow-lg)

**Focus States**
- 2px primary color ring with offset
- High contrast for keyboard navigation

**Empty States**
- Centered illustration (simple icon or graphic)
- Helpful message with action button to add first item

## Accessibility Considerations
- WCAG AA compliant color contrast (4.5:1 minimum)
- Keyboard navigation for all interactive elements
- Screen reader friendly labels for icons and actions
- Focus indicators that are clearly visible
- Error messages associated with form fields

## Images
**Logo/Branding:** School supplier logo in top-left corner of navigation (max-height: 40px)
**Empty State Illustrations:** Simple line illustrations for "No inventory", "No sales yet" states
**School Icons:** Optional small icons/badges to visually distinguish schools in dropdowns/tabs