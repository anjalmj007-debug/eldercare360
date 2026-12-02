import "./globals.css";
import { AppProvider } from "@/lib/AppContext";
import Header from "@/components/Header";

export const metadata = {
  title: "ElderCare 360",
  description: "Empowering seniors through AI, community and digital safety",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <AppProvider>
          <Header />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}