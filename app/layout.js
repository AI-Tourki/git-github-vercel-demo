import "./globals.css";

export const metadata = {
  title: "Git, GitHub & Vercel Live Demo",
  description:
    "A minimal Next.js app demonstrating Git, GitHub (main, branches, push, pull, PR, merge, fork), and Vercel deployments.",
};

export const viewport = {
  colorScheme: "light dark",
};

const themeInitScript = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
