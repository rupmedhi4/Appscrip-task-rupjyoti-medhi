import './globals.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

export const metadata = {
  title: 'PLP',
  description: 'Product Listing Page built with Next.js App Router',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
