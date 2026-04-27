import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - Gurukul',
  description: 'Sign in to your Gurukul account.',
};

export default function LoginPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Sign In</h1>
          
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Sign In
            </button>
          </form>

          <p className="text-center mt-4 text-gray-600">
            Don't have an account? <a href="/signup" className="text-blue-600 font-bold">Sign up</a>
          </p>
        </div>
      </div>
    </section>
  );
}
