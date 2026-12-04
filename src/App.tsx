/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { LetsVibeSection } from './components/LetsVibeSection';
import { CredentialsSection } from './components/CredentialsSection';
import { GallerySection } from './components/GallerySection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E2430]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <LetsVibeSection />
        <CredentialsSection />
        <GallerySection />
        <ContactFooterSection />
      </main>
    </div>
  );
}
