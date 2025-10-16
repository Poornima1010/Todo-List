import "./globals.css";
import Link from "next/link";
import ReduxProvider from "./redux/ReduxProvider"; 

export default function RootLayout({ children }) {
  return (
     <html lang="en">
      <body>
        <ReduxProvider> {}
          <nav className="navbar">
            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/service">Service</Link>
              <Link href="/products">Products</Link>
              <Link href="/contactus">ContactUs</Link>
              <Link href="/user">User</Link>
              <Link href="/todo">Todo</Link>
            </div>
          </nav>
          <main>
            <h1 className="center-heading">WELCOME TO OUR WEBSITE</h1>
            {children}
          </main>
           <footer className="footer">
            <p>© 2025 My Website.</p>
          </footer>
        </ReduxProvider>
      </body>
    </html>
  );
}
