/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SYNKProvider, useSYNK } from "./lib/Store";
import { FandomProvider } from "./lib/FandomContext";
import WelcomeScreen from "./lib/WelcomeScreen";
import AppLayout from "./lib/AppLayout";

function AppContent() {
  const { user, loading, hasProfile } = useSYNK();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white text-zinc-900">
        <div className="flex flex-col items-center gap-4">
          <div className="text-[10px] tracking-[0.5em] font-black animate-pulse uppercase">
            Initialising SYNK. Ecosystem
          </div>
          <div className="w-48 h-[1px] bg-zinc-100 overflow-hidden">
             <div className="w-full h-full bg-zinc-900 animate-loading-bar" />
          </div>
        </div>
      </div>
    );
  }

  // If not logged in or doesn't have a profile (onboarding not finished)
  if (!user || !hasProfile) {
    return <WelcomeScreen />;
  }

  return <AppLayout />;
}

export default function App() {
  return (
    <FandomProvider>
      <SYNKProvider>
        <AppContent />
      </SYNKProvider>
    </FandomProvider>
  );
}

