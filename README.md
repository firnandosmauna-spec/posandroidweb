# Modern POS System

A sophisticated dual-interface Point of Sale system built with React, TypeScript, Supabase, and Tailwind CSS. Features real-time data synchronization, comprehensive inventory management, and a professional Swiss + HUD-inspired design.

## Features

### Admin Web Panel
- **Dashboard**: Real-time metrics showing daily revenue, transaction counts, low-stock alerts, and top products
- **Inventory Management**: Full CRUD operations, inline editing, category filtering, and SKU/barcode search
- **Sales History**: Transaction logs with date filtering, detailed receipt viewing, and payment method tracking
- **User Management**: View all users with role-based access control
- **Reports & Analytics**: Date-range reporting with revenue metrics and performance insights

### Design System
- **Typography**: Syne (headers), JetBrains Mono (data/tables), Space Grotesk & Manrope (body)
- **Color Palette**: 
  - Primary: Electric Cyan (#00d9ff)
  - Success: Vibrant Green (#00ff88)
  - Warning: Amber (#ffb800)
  - Error: Sharp Red (#ff3366)
  - Dark Base: Charcoal (#1a1d24)
- **Animations**: Subtle fade-ins, hover lift effects, real-time data updates
- **Effects**: Noise texture overlays, backdrop blur, gradient accents

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design tokens
- **UI Components**: Radix UI + shadcn/ui
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **Icons**: Lucide React

## Setup Instructions

### 1. Prerequisites
- Node.js 18+ and npm
- Supabase account and project

### 2. Environment Variables
Connect your Supabase project through Tempo or create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Setup
Run the migration file to create all necessary tables:
```bash
# The migration is located at:
supabase/migrations/20240101_create_pos_schema.sql
```

This creates:
- `users` table (synced with auth.users)
- `products` table (inventory management)
- `transactions` table (sales records)
- `transaction_items` table (line items)
- Triggers for auto-updating timestamps
- Realtime subscriptions for live updates

### 4. Create Admin User
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Users
3. Create a new user with email/password
4. The user will automatically be added to the `public.users` table as a 'cashier'
5. Update their role to 'admin' in the `public.users` table:
   ```sql
   UPDATE public.users 
   SET role = 'admin' 
   WHERE email = 'your_admin_email@example.com';
   ```

### 5. Install Dependencies & Run
```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage

### Admin Panel Access
1. Navigate to `/admin/login`
2. Sign in with your admin credentials
3. Access the dashboard and start managing your POS system

### Adding Products
1. Go to Inventory Manager
2. Click "New Product"
3. Fill in product details (name, SKU, price, stock, category, barcode, image URL)
4. Products are instantly synced and available system-wide

### Viewing Sales
1. Navigate to Sales History
2. Filter by date if needed
3. Click "View" on any transaction to see detailed receipt

### Sample Product Data
You can use Unsplash URLs for product images:
```
https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80
```

## Database Schema

### users
- `id` (UUID, references auth.users)
- `email` (TEXT)
- `full_name` (TEXT, optional)
- `role` (TEXT: 'admin' | 'cashier')
- `pin` (TEXT, optional for quick cashier login)

### products
- `id` (UUID)
- `name`, `sku`, `price`, `stock_quantity`
- `category`, `barcode`, `image_url`
- `low_stock_threshold` (default: 10)
- Auto-updating `updated_at` timestamp

### transactions
- `id` (UUID)
- `cashier_id` (references users)
- `total_amount`, `payment_method`
- `amount_tendered`, `change_amount`
- `status` (default: 'completed')

### transaction_items
- Links transactions to products
- Stores snapshot of product name/price at time of sale
- `quantity` and `subtotal` for each line item

## Real-time Features

The system uses Supabase Realtime for live updates:
- Inventory changes propagate instantly to all connected clients
- New transactions appear in admin dashboard without refresh
- Low-stock alerts trigger in real-time

## Future Enhancements

- [ ] Mobile cashier app (React Native/Expo)
- [ ] Barcode scanner integration
- [ ] Receipt printing functionality
- [ ] Offline mode with local queue
- [ ] Advanced analytics with charts (Recharts)
- [ ] Export reports as PDF/CSV
- [ ] Multi-location support
- [ ] Product image upload to Supabase Storage

## Development Notes

- TypeScript strict mode is disabled for faster development
- Path aliases configured: `@/*` maps to `src/*`
- Custom fonts loaded via Google Fonts
- All UI components follow the PRD's Swiss + HUD design language

## License

MIT
