// layout.tsx
import './globals.css';

export const metadata = {
  title: 'Sweet Oven Bakery',
  description: 'Freshly baked happiness every day',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#FFF5E1] text-gray-800 font-sans">
        <header className="bg-[#FFC0CB] p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-3xl font-bold">Sweet Oven Bakery</h1>
            <ul className="flex space-x-4">
              <li><a href="/" className="hover:text-[#FFC0CB]">Home</a></li>
              <li><a href="/about" className="hover:text-[#FFC0CB]">About Us</a></li>
              <li><a href="/menu" className="hover:text-[#FFC0CB]">Menu</a></li>
              <li><a href="/gallery" className="hover:text-[#FFC0CB]">Gallery</a></li>
              <li><a href="/contact" className="hover:text-[#FFC0CB]">Contact</a></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto">{children}</main>
        <footer className="bg-[#FFC0CB] p-4 mt-8">
          <div className="text-center">
            <p className="text-sm">© {new Date().getFullYear()} Sweet Oven Bakery | All Rights Reserved</p>
            <div className="flex justify-center space-x-4 mt-2">
              <a href="#" className="hover:text-[#FFF5E1]">Instagram</a>
              <a href="#" className="hover:text-[#FFF5E1]">Facebook</a>
              <a href="#" className="hover:text-[#FFF5E1]">Twitter</a>
            </div>
            <p className="text-sm mt-2">Business Hours: Mon-Sun 9am - 9pm</p>
          </div>
        </footer>
        <a href="https://wa.me/yourwhatsapplink" className="fixed bottom-4 right-4 bg-[#FFC0CB] p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow">
          <img src="/whatsapp-icon.png" alt="WhatsApp" className="w-8 h-8" />
        </a>
      </body>
    </html>
  );
}