import './globals.css'
import WhatsAppProvider from '../components/WhatsAppProvider'
import { AuthProvider } from '../context/AuthContext'
import { CartProvider } from '../context/CartContext'
import WhatsAppButton from '../components/WhatsAppButton'
import ProductChatWidget from '../components/ProductChatWidget'

export const metadata = {
  title: "Whitely Beauty", 
  manifest: "/manifest.json",
  description: 'Whitely Pro Application',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="overflow-x-hidden text-brand-ink bg-brand-base">
      <body className="overflow-x-hidden font-sans">
        <AuthProvider>
          <CartProvider>
            <WhatsAppProvider>
              {children}
              <WhatsAppButton />
              <ProductChatWidget />
            </WhatsAppProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
