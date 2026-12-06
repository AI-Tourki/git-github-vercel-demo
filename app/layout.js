import "./globals.css";

export const metadata = {
  title: "Git, GitHub & Vercel Live Demo",
  description:
    "A minimal Next.js app demonstrating Git, GitHub (main, branches, push, pull, PR, merge, fork), and Vercel deployments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
