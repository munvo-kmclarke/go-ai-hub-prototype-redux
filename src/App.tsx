/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { LearnView } from './views/LearnView';
import { WhatsNewView } from './views/WhatsNewView';
import { ToolsView } from './views/ToolsView';
import { TryThisView } from './views/TryThisView';
import { WinsView } from './views/WinsView';
import { GapQueueView } from './views/GapQueueView';
import { SiteAdministrationView } from './views/SiteAdministrationView';
import { WinDetailModal } from './components/WinDetailModal';
import { SubmitWinModal } from './components/SubmitWinModal';
import { ContentGapModal } from './components/ContentGapModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { AuthModal } from './components/AuthModal';
import { SettingsModal } from './components/SettingsModal';
import { ToastContainer } from './components/ToastContainer';
import { ToTheTopButton } from './components/ToTheTopButton';
import { motion, AnimatePresence } from 'motion/react';

const MainContent: React.FC = () => {
  const { activeTab, currentPath } = useApp();

  if (currentPath === '/site-administration') {
    return (
      <div className="min-h-screen flex flex-col surface-page text-primary selection:bg-[var(--accent-subtle)] selection:text-[var(--accent-ink)]">
        <SiteAdministrationView />

        <AuthModal />
        <SettingsModal />
        <WinDetailModal />
        <SubmitWinModal />
        <ContentGapModal />
        <VideoPlayerModal />
        <ToastContainer />
        <ToTheTopButton />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col surface-page text-primary selection:bg-[var(--accent-subtle)] selection:text-[var(--accent-ink)]">
      <Navbar />

      <main className="flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.16,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            {activeTab === 'home' && <HomeView />}
            {activeTab === 'learn' && <LearnView />}
            {activeTab === 'whats-new' && <WhatsNewView />}
            {activeTab === 'tools-plugins' && <ToolsView />}
            {activeTab === 'try-this' && <TryThisView />}
            {activeTab === 'wins' && <WinsView />}
            {activeTab === 'gaps' && <GapQueueView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <AuthModal />
      <SettingsModal />
      <WinDetailModal />
      <SubmitWinModal />
      <ContentGapModal />
      <VideoPlayerModal />
      <ToastContainer />
      <ToTheTopButton />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
