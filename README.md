# 🍳 PantryTracker

A modern, beautiful web application to track items in your refrigerator and pantry with smart expiration alerts and dark mode support.

## ✨ Features

- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 🌙 **Dark Mode**: Toggle between light, dark, and system themes
- 📱 **Mobile-First**: Optimized for all screen sizes
- 🥫 **Smart Inventory**: Track items in refrigerator and pantry separately
- ⏰ **Expiration Alerts**: Visual indicators for expired and soon-to-expire items
- ⚡ **Real-time Database**: Powered by Supabase for instant updates
- 🎯 **Intuitive UX**: Easy-to-use forms and interactions
- 🎭 **Theme Persistence**: Remembers your theme preference

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- A Supabase account

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key

4. Configure environment variables:
   - The `.env.local` file has been created for you
   - Fill in your Supabase credentials in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_actual_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_supabase_anon_key
   ```

5. Set up the database:
   - Go to your Supabase dashboard
   - Navigate to the SQL Editor
   - Run the following SQL to create the pantry_items table:

   ```sql
   CREATE TABLE pantry_items (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     name TEXT NOT NULL,
     brand TEXT,
     quantity INTEGER NOT NULL DEFAULT 1,
     expiration_date DATE NOT NULL,
     location TEXT NOT NULL CHECK (location IN ('pantry', 'refrigerator')),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE pantry_items ENABLE ROW LEVEL SECURITY;

   -- Allow all operations for now (you can restrict this later)
   CREATE POLICY "Allow all operations" ON pantry_items FOR ALL USING (true);
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 UI Features

- **Dark Mode**: Click the theme toggle in the header to switch between light, dark, and system themes
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Smooth Animations**: Enjoy hover effects, transitions, and loading animations
- **Modern Cards**: Clean, card-based design for better organization
- **Smart Filters**: Filter items by refrigerator or pantry with visual indicators

## Usage

- 🎯 **Add Items**: Click the prominent "Add New Item" button to add items to your inventory
- 🔍 **Filter Items**: Use the location filter buttons to view refrigerator or pantry items
- ✏️ **Edit Items**: Click the "Edit" button on any item to modify its details
- 🗑️ **Delete Items**: Remove items with the delete button (confirmation required)
- ⚠️ **Expiration Alerts**: Watch for visual indicators when items are expired or expiring soon
- 🌙 **Theme Toggle**: Switch between light, dark, and system themes using the header toggle

## 🛠️ Technologies Used

- **Next.js 15** - React framework with App Router
- **React 18** - UI library with modern features
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Supabase** - Real-time PostgreSQL database
- **Context API** - Theme state management
- **CSS Variables** - Dynamic theming system
- **Responsive Design** - Mobile-first approach
