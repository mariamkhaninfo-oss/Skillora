/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';

function AppShell() {
  const { pathname } = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F8] text-[#202B38]">
      <Navbar />
      <main className="w-full flex-1 pt-20">
        {pathname === '/' ? <HomePage /> : <PlaceholderPage pathname={pathname} />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
