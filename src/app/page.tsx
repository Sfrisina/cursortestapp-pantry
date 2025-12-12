import { PantryTracker } from '@/components/PantryTracker';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
          Pantry Tracker
        </h1>
        <PantryTracker />
      </div>
    </main>
  );
}
