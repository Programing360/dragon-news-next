import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";

const poppines = Poppins({
  variable: "--font-poppines",
  weight:['400', '500','600','700','800','900'],
  subsets: ['latin'],
  display: 'swap',
})
export const metadata = {
  title: "Dragon News",
  description: "Get update news inside the world",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={` ${poppines.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        </body>
    </html>
  );
}
