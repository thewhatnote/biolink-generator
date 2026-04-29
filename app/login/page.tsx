import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-600 mb-2">Welcome to BioLink</h1>
          <p className="text-gray-600">Sign in with your email to get started</p>
        </div>

        <form className="space-y-4" action="#" method="POST">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              placeholder="you@example.com"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Send Magic Link
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account? We'll create one automatically.
        </p>

        <div className="mt-8 text-center">
          <Link href="/" className="text-indigo-600 hover:text-indigo-700 font-medium">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}