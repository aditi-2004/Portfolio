import type { Metadata } from 'next';
import './globals.css';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = {
  title: 'Aditi Goel | Backend-Focused Software Engineer Portfolio',
  description: 'Portfolio of Aditi Goel, Backend-Focused Software Engineer Intern @ Digimantra Labs. High availability systems, REST APIs, Microservices, LLMs, and Agentic AI.',
  keywords: 'Aditi Goel, Software Engineer, Backend Engineer, Java, Spring Boot, Microservices, LLMs, Agentic AI, React, Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
