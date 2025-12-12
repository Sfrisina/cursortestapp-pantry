# Pantry Tracker

A modern web application to track items in your refrigerator and pantry.

## Features

- Track items with name, brand, quantity, and expiration dates
- Separate storage for refrigerator and pantry items
- Modern, responsive UI built with Next.js and Tailwind CSS
- Real-time database with Supabase
- Add, edit, and delete items
- Expiration date alerts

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

4. Create environment variables:
   - Copy `.env.example` to `.env.local`
   - Fill in your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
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

## Usage

- Click "Add New Item" to add items to your inventory
- Use the filter buttons to view items by location
- Edit items by clicking the "Edit" button
- Delete items by clicking the "Delete" button
- Items will show expiration alerts when they're close to expiring or have expired

## Technologies Used

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL database)
