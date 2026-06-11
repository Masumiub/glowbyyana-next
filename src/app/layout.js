import { Inter } from 'next/font/google';
import './globals.css';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, Bounce } from 'react-toastify';
import { CartProvider } from './lib/context/CartContext';
import Header from '@/app/components/ui/Header';
import Footer from '@/app/components/ui/Footer';
import { WishlistProvider } from './lib/context/WishlistContext';



const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Glow by Yana - Premium Beauty Products',
  description: 'Discover the finest beauty and skincare products at Glow by Yana',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme='light'>
      <body className={inter.className}>
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main className="min-h-screen"> 
              {children}
            </main>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
              transition={Bounce}
            />
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}