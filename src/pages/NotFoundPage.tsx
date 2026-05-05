import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="text-center space-y-4">
        <p className="text-8xl font-bold text-gray-100">404</p>
        <h1 className="text-2xl font-bold text-gray-800 -mt-4">Page not found</h1>
        <p className="text-gray-500 text-sm max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="pt-4 flex gap-3 justify-center">
          <Link
            to="/login"
            className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-xl transition-colors"
          >
            Go to login
          </Link>
          <Link
            to="/dashboard"
            className="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-xl border border-gray-200 transition-colors"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
