import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="mb-6">
        <span className="text-8xl font-bold gradient-text">404</span>
      </div>
      <h1 className="text-2xl font-semibold mb-3">Page not found</h1>
      <p className="text-muted max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-accent hover:bg-accent-light text-white text-sm font-medium transition-all"
      >
        Back to home
      </Link>
    </div>
  );
}
