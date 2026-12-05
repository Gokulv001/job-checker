import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { ChatProvider, useChat } from './context/ChatContext';
import { Sidebar } from './components/Sidebar/Sidebar';
import { ChatHeader } from './components/Chat/ChatHeader';
import { WelcomeScreen } from './components/Chat/WelcomeScreen';
import { MessageList } from './components/Chat/MessageList';
import { ScanLoader } from './components/Chat/ScanLoader';
import { ChatInput } from './components/Chat/ChatInput';
import { SettingsModal } from './components/Modals/SettingsModal';
import { ProfileModal } from './components/Modals/ProfileModal';
import { LogoutConfirmModal } from './components/Modals/LogoutConfirmModal';
import { LandingPage } from './components/Auth/LandingPage';
import { AboutPage } from './components/Auth/AboutPage';
import { LoginPage } from './components/Auth/LoginPage';
import { RegisterPage } from './components/Auth/RegisterPage';
import { AuthLoader } from './components/Auth/AuthLoader';
import { SuccessToast } from './components/Common/SuccessToast';
import { logoutFromFirebase } from './services/firebaseAuth';

function ChatWorkspace({ onLogout }) {
  const {
    activeChat,
    isGenerating,
    isWaitingForFirstToken,
    isScanning,
    errorState,
    clearError,
    createNewChat,
    sendMessage,
    stopGenerating,
    regenerateResponse,
  } = useChat();

  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  // Keyboard shortcut: Ctrl+Shift+O for New Chat
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        createNewChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [createNewChat]);

  const messages = activeChat?.messages || [];
  const showWelcome = messages.length === 0;

  return (
    <div className="cyber-grid relative flex h-dvh w-full overflow-hidden bg-slate-100 text-slate-900 dark:bg-[#060913] dark:text-slate-100">
      {/* Subtle ambient cyber glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/10" />
        <div className="absolute right-1/4 -bottom-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/10" />
      </div>

      <Sidebar
        isOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onToggleDesktop={() => setIsDesktopSidebarOpen((prev) => !prev)}
        onOpenSettings={() => {
          setIsMobileSidebarOpen(false);
          setIsSettingsOpen(true);
        }}
        onOpenProfile={() => {
          setIsMobileSidebarOpen(false);
          setIsProfileOpen(true);
        }}
        onLogout={() => {
          setIsMobileSidebarOpen(false);
          setIsLogoutConfirmOpen(true);
        }}
      />

      <main className="relative z-10 flex min-w-0 flex-1 flex-col">
        <ChatHeader
          isSidebarOpen={isDesktopSidebarOpen}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onToggleDesktopSidebar={() => setIsDesktopSidebarOpen((prev) => !prev)}
        />

        {errorState && !isScanning && (
          <div className="mx-auto mt-2 flex w-full max-w-3xl items-center justify-between gap-3 px-4">
            <div className="flex w-full items-center justify-between gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-700 shadow-[0_0_16px_rgba(239,68,68,0.12)] dark:text-red-300">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorState.message}</span>
              </div>
              <button
                type="button"
                onClick={clearError}
                className="rounded p-0.5 hover:bg-red-500/15"
                aria-label="Dismiss error"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {isScanning ? (
          <ScanLoader />
        ) : showWelcome ? (
          <WelcomeScreen />
        ) : (
          <MessageList
            messages={messages}
            isGenerating={isGenerating}
            isWaitingForFirstToken={isWaitingForFirstToken}
            onRegenerate={regenerateResponse}
          />
        )}

        <ChatInput
          onSend={sendMessage}
          onStop={stopGenerating}
          isGenerating={isGenerating || isScanning}
        />
      </main>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <LogoutConfirmModal
        isOpen={isLogoutConfirmOpen}
        onCancel={() => setIsLogoutConfirmOpen(false)}
        onConfirm={() => {
          setIsLogoutConfirmOpen(false);
          onLogout();
        }}
      />
    </div>
  );
}

const ROUTES = {
  landing: '/',
  about: '/about',
  login: '/login',
  register: '/register',
  'auth-loading': '/auth-loading',
  chat: '/chat',
};

const ROUTE_TITLES = {
  landing: 'JobCheck AI — Real vs Fake Job Analyzer',
  about: 'About — AI Fake Job Poster Detector | JobCheck AI',
  login: 'Login — JobCheck AI',
  register: 'Register — JobCheck AI',
  'auth-loading': 'Entering Command Center — JobCheck AI',
  chat: 'Scanner Workspace — JobCheck AI',
};

function getPageFromPathname(pathname) {
  const normalized = pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const match = Object.entries(ROUTES).find(([, path]) => path === normalized);
  return match ? match[0] : null;
}

function AppRouter() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [page, setPage] = useState(() => {
    const matched = getPageFromPathname(window.location.pathname);
    if (!matched || matched === 'chat' || matched === 'auth-loading') {
      return matched === 'chat' || matched === 'auth-loading' ? 'login' : 'landing';
    }
    return matched;
  });
  const [authMode, setAuthMode] = useState('login');
  const [toast, setToast] = useState(null);
  const { profile, stopGenerating, setAuthProfile, createNewChat } = useChat();

  const navigateTo = useCallback((nextPage, { replace = false } = {}) => {
    const targetPath = ROUTES[nextPage] || ROUTES.landing;
    const resolvedPage = ROUTES[nextPage] ? nextPage : 'landing';
    setPage(resolvedPage);
    if (window.location.pathname !== targetPath) {
      if (replace) {
        window.history.replaceState({ page: resolvedPage }, '', targetPath);
      } else {
        window.history.pushState({ page: resolvedPage }, '', targetPath);
      }
    }
  }, []);

  // Normalize unknown or guarded initial URL paths & sync document title
  useEffect(() => {
    const matched = getPageFromPathname(window.location.pathname);
    if (!matched) {
      window.history.replaceState({ page: 'landing' }, '', ROUTES.landing);
    } else if ((matched === 'chat' || matched === 'auth-loading') && !isAuthenticated) {
      window.history.replaceState({ page: 'login' }, '', ROUTES.login);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    document.title = ROUTE_TITLES[page] || ROUTE_TITLES.landing;
  }, [page]);

  // Support browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const matched = getPageFromPathname(window.location.pathname);
      if (!matched) {
        navigateTo('landing', { replace: true });
        return;
      }
      if ((matched === 'chat' || matched === 'auth-loading') && !isAuthenticated) {
        navigateTo('login', { replace: true });
        return;
      }
      setPage(matched);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isAuthenticated, navigateTo]);

  const handleAuthSuccess = (mode, userProfile) => {
    setIsAuthenticated(true);
    setAuthMode(mode);
    setAuthProfile(userProfile);
    const displayName = userProfile?.name || userProfile?.email || 'Operator';
    setToast({
      id: Date.now(),
      tag: mode === 'register' ? 'REGISTER // SUCCESS' : 'AUTH // LOGIN SUCCESS',
      title: mode === 'register' ? 'Registration Successful' : 'Login Successful',
      message:
        mode === 'register'
          ? `Account created! Welcome, ${displayName}.`
          : `Welcome back, ${displayName}!`,
    });
    navigateTo('auth-loading');
  };

  const handleAuthLoaderComplete = useCallback(() => {
    navigateTo('chat', { replace: true });
  }, [navigateTo]);

  const handleCloseToast = useCallback(() => {
    setToast(null);
  }, []);

  let activeView;

  if (page === 'landing') {
    activeView = (
      <LandingPage
        onGetStarted={() => navigateTo(isAuthenticated ? 'chat' : 'login')}
        onAbout={() => navigateTo('about')}
      />
    );
  } else if (page === 'about') {
    activeView = (
      <AboutPage
        onBack={() => navigateTo('landing')}
        onGetStarted={() => navigateTo(isAuthenticated ? 'chat' : 'login')}
      />
    );
  } else if (page === 'login') {
    activeView = (
      <LoginPage
        onBack={() => navigateTo('landing')}
        onGoToRegister={() => navigateTo('register')}
        onLoginSuccess={(userProfile) => handleAuthSuccess('login', userProfile)}
      />
    );
  } else if (page === 'register') {
    activeView = (
      <RegisterPage
        onBack={() => navigateTo('landing')}
        onGoToLogin={() => navigateTo('login')}
        onRegisterSuccess={(userProfile) => handleAuthSuccess('register', userProfile)}
      />
    );
  } else if (page === 'auth-loading') {
    activeView = (
      <AuthLoader
        mode={authMode}
        userName={profile?.name}
        onComplete={handleAuthLoaderComplete}
      />
    );
  } else {
    activeView = (
      <ChatWorkspace
        onLogout={() => {
          stopGenerating();
          createNewChat();
          setIsAuthenticated(false);
          setAuthProfile(null);
          setToast(null);
          logoutFromFirebase();
          navigateTo('landing', { replace: true });
        }}
      />
    );
  }

  return (
    <>
      {activeView}
      <SuccessToast toast={toast} onClose={handleCloseToast} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ChatProvider>
        <AppRouter />
      </ChatProvider>
    </ThemeProvider>
  );
}
