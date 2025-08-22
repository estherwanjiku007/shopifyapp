import "./globals.css";
import NavBar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import ReactQueryProvider from "./providers/reactQueryProviders";
import { GlobalAppProvider } from "./GlobalShopifyContext";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` w-full h-full `}
      >
       <ReactQueryProvider>
          <GlobalAppProvider>
               <header>
          <NavBar/>
        </header>        
        <main>{children}</main>
        <Footer/>
          </GlobalAppProvider>
       </ReactQueryProvider>
      </body>
    </html>
  );
}
