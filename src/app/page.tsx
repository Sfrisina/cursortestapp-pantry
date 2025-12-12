import { PantryTracker } from '@/components/PantryTracker';

export default function Home() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              PantryTracker
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Keep track of your refrigerator and pantry items with smart expiration alerts and modern inventory management.
          </p>
        </div>
        <PantryTracker />
      </div>
    </div>
  );
}
