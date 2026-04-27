import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Gurukul',
  description: 'Get in touch with our support team.',
};

export default function ContactPage() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Get in Touch</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">Have questions? Our support team is here to help you on your learning journey.</p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
        <form className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-3">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-10 transition"
              placeholder="Your Name"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-3">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-10 transition"
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-3">Message</label>
            <textarea
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-10 transition"
              placeholder="Your message..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-3 rounded-xl font-bold hover:shadow-lg transition transform hover:-translate-y-1"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-primary border-opacity-20 p-6">
            <h3 className="font-bold text-lg mb-3 text-gray-900">📧 Email</h3>
            <p className="text-gray-700">support@gurukul.com</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl border border-secondary border-opacity-20 p-6">
            <h3 className="font-bold text-lg mb-3 text-gray-900">📞 Phone</h3>
            <p className="text-gray-700">+91 98765 43210</p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-accent border-opacity-20 p-6">
            <h3 className="font-bold text-lg mb-3 text-gray-900">📍 Address</h3>
            <p className="text-gray-700">123 Learning Avenue, Bangalore, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
