import './globals.css';

export const metadata = {
  title: 'NSSC 2026',
  description: 'National Students Space Challenge',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
      </head>
      <body style={{ margin: 0, background: '#0a0a1a', color: 'white', fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}