import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Enterprise App</title>
      </head>
      <body>
        <header>
          <nav>
            <ul>
              <li>Home</li>
              <li>Projects</li>
              <li>Tasks</li>
              <li>Users</li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>© 2025 Enterprise App, Inc.</p>
        </footer>
      </body>
    </html>
  );
}
