import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Gurukul',
  description: 'Get in touch with our support team.',
};

export default function ContactPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
      
      <div className="grid lg:grid-cols-3 gap-12 max-w-4xl mx-auto">
        <form className="lg:col-span-2 bg-white rounded-lg shadow-md p-8 border border-gray-200">
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              placeholder="Your Name"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              placeholder="Your message..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-8">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">Support Email</h3>
            <p className="text-gray-700">support@gurukul.com</p>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">Phone</h3>
            <p className="text-gray-700">+91 98765 43210</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">Address</h3>
            <p className="text-gray-700">123 Learning Avenue, Bangalore, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
