import { Link } from 'react-router';
import { Home } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 
          className="text-6xl md:text-8xl mb-4 text-primary" 
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
        >
          404
        </h1>
        <h2 
          className="text-2xl md:text-3xl mb-4 text-foreground" 
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
        >
          Page Not Found
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
        >
          <Home size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
