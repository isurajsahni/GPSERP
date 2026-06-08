import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full text-center">
        <p className="text-7xl font-bold text-blue-900">404</p>
        <h1 className="mt-4 text-xl font-semibold text-gray-800">Page not found</h1>
        <p className="mt-2 text-gray-500 text-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex px-5 py-2.5 rounded-lg bg-blue-900 text-white text-sm font-medium hover:bg-blue-800 transition-colors"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
