export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4 bg-gradient-to-r from-primary-light to-primary bg-clip-text text-transparent">Gurukul</h3>
            <p className="text-gray-400">Empowering learners worldwide</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Company</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="/about" className="hover:text-primary transition">About</a></li>
              <li><a href="/careers" className="hover:text-primary transition">Careers</a></li>
              <li><a href="/blog" className="hover:text-primary transition">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Support</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="/contact" className="hover:text-primary transition">Contact</a></li>
              <li><a href="/faq" className="hover:text-primary transition">FAQ</a></li>
              <li><a href="/help" className="hover:text-primary transition">Help Center</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Legal</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="/privacy" className="hover:text-primary transition">Privacy</a></li>
              <li><a href="/terms" className="hover:text-primary transition">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Gurukul Education Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
