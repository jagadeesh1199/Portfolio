import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jagadeesh Harinarayanan | Data Analyst & Engineer",
  description:
    "Building scalable data pipelines and analytics systems that transform complex datasets into actionable insights.",
  keywords: ["Data Analyst", "Data Engineer", "Python", "SQL", "Snowflake", "Azure", "Power BI"],
  openGraph: {
    title: "Jagadeesh Harinarayanan | Data Analyst & Engineer",
    description: "Building scalable data pipelines and analytics systems that transform complex datasets into actionable insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased noise-bg">
        {children}
      </body>
    </html>
  );
}
