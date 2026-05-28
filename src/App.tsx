import React, { useState, useEffect, useCallback, useRef } from 'react';
import TVFrame from './components/TVFrame/TVFrame';
import Remote from './components/Remote/Remote';
import BootScreen from './components/BootScreen/BootScreen';
import PowerScreen from './components/PowerScreen/PowerScreen';
import HomeScreen from './components/HomeScreen/HomeScreen';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import ChannelIndicator from './components/ChannelIndicator/ChannelIndicator';
import './styles/global.css';
import './styles/tv.css';

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
type AppState = 'boot' | 'turning-on' | 'home' | 'section' | 'turning-off' | 'off';
type Section = 'about' | 'skills' | 'experience' | 'projects' | 'contact' | null;

const NAV_SECTIONS: Section[] = ['about', 'skills', 'experience', 'projects', 'contact'];
const CHANNEL_NUMS: Record<string, string> = {
  home: '00',
  about: '01',
  skills: '02',
  experience: '03',
  projects: '04',
  contact: '05',
};
const TOTAL_CARDS = 5;

/* ─────────────────────────────────────────────
   App
───────────────────────────────────────────── */
const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('boot');
  const [activeSection, setActiveSection] = useState<Section>(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const [screenClass, setScreenClass] = useState('');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [channelNum, setChannelNum] = useState('00');
  const [showChannel, setShowChannel] = useState(false);

  const transitionRef = useRef(false);

  /* ── Boot Complete → Turn On Animation ── */
  const handleBootComplete = useCallback(() => {
    setAppState('turning-on');
    setScreenClass('turning-on');
    setTimeout(() => {
      setScreenClass('');
      setAppState('home');
    }, 1300);
  }, []);

  /* ── Channel Switch Transition ── */
  const doChannelSwitch = useCallback((fn: () => void) => {
    if (transitionRef.current) return;
    transitionRef.current = true;
    setIsTransitioning(true);
    setScreenClass('channel-switch');
    setTimeout(() => {
      fn();
      setScreenClass('');
      setIsTransitioning(false);
      transitionRef.current = false;
    }, 550);
  }, []);

  /* ── Navigate to Section ── */
  const handleNavigate = useCallback((sectionId: string) => {
    if (isTransitioning) return;
    setChannelNum(CHANNEL_NUMS[sectionId] ?? '00');
    setShowChannel(true);
    setTimeout(() => setShowChannel(false), 3000);
    doChannelSwitch(() => {
      setActiveSection(sectionId as Section);
      setAppState('section');
    });
  }, [isTransitioning, doChannelSwitch]);

  /* ── Go Home ── */
  const handleHome = useCallback(() => {
    if (appState === 'home' || isTransitioning) return;
    doChannelSwitch(() => {
      setActiveSection(null);
      setAppState('home');
    });
  }, [appState, isTransitioning, doChannelSwitch]);

  /* ── Back ── */
  const handleBack = useCallback(() => {
    if (appState === 'section') {
      handleHome();
    }
  }, [appState, handleHome]);

  /* ── Power Off ── */
  const handlePower = useCallback(() => {
    if (appState === 'off') {
      // Turn back on → boot
      setAppState('turning-on');
      setScreenClass('turning-on');
      setTimeout(() => {
        setScreenClass('');
        setAppState('home');
      }, 1300);
      return;
    }
    if (isTransitioning) return;
    setAppState('turning-off');
    setScreenClass('turning-off');
    setTimeout(() => {
      setAppState('off');
      setScreenClass('');
    }, 850);
  }, [appState, isTransitioning]);

  /* ── D-Pad: Left / Right ── */
  const handleLeft = useCallback(() => {
    if (appState !== 'home') return;
    setFocusIndex((prev) => (prev - 1 + TOTAL_CARDS) % TOTAL_CARDS);
  }, [appState]);

  const handleRight = useCallback(() => {
    if (appState !== 'home') return;
    setFocusIndex((prev) => (prev + 1) % TOTAL_CARDS);
  }, [appState]);

  const handleUp = useCallback(() => {
    if (appState === 'home') {
      setFocusIndex((prev) => (prev - 1 + TOTAL_CARDS) % TOTAL_CARDS);
    }
  }, [appState]);

  const handleDown = useCallback(() => {
    if (appState === 'home') {
      setFocusIndex((prev) => (prev + 1) % TOTAL_CARDS);
    }
  }, [appState]);

  /* ── OK / Select ── */
  const handleOk = useCallback(() => {
    if (appState === 'home') {
      const section = NAV_SECTIONS[focusIndex];
      if (section) handleNavigate(section);
    } else if (appState === 'off') {
      handlePower();
    }
  }, [appState, focusIndex, handleNavigate, handlePower]);

  /* ── Keyboard Listeners ── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':  e.preventDefault(); handleLeft();  break;
        case 'ArrowRight': e.preventDefault(); handleRight(); break;
        case 'ArrowUp':    e.preventDefault(); handleUp();    break;
        case 'ArrowDown':  e.preventDefault(); handleDown();  break;
        case 'Enter':      e.preventDefault(); handleOk();    break;
        case 'Escape':     e.preventDefault(); handleBack();  break;
        case 'h':
        case 'H':          handleHome();  break;
        default: break;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleLeft, handleRight, handleUp, handleDown, handleOk, handleBack, handleHome]);

  /* ── Render Screen Content ── */
  const renderScreen = () => {
    if (appState === 'boot') {
      return <BootScreen onBootComplete={handleBootComplete} />;
    }

    if (appState === 'off' || appState === 'turning-off') {
      return <PowerScreen onPowerOn={handlePower} />;
    }

    if (appState === 'section' && activeSection) {
      switch (activeSection) {
        case 'about':
          return <About onBack={handleBack} />;
        case 'skills':
          return <Skills onBack={handleBack} />;
        case 'experience':
          return <Experience onBack={handleBack} />;
        case 'projects':
          return <Projects onBack={handleBack} />;
        case 'contact':
          return <Contact onBack={handleBack} />;
        default:
          return null;
      }
    }

    // home (and turning-on)
    return (
      <HomeScreen
        focusIndex={focusIndex}
        onNavigate={handleNavigate}
        onFocusChange={setFocusIndex}
      />
    );
  };

  return (
    <div className="tv-room">
      <div className="tv-room-layout">
        <TVFrame screenClass={screenClass}>
          {renderScreen()}
          <ChannelIndicator channel={channelNum} visible={showChannel} />
        </TVFrame>

        <Remote
          onUp={handleUp}
          onDown={handleDown}
          onLeft={handleLeft}
          onRight={handleRight}
          onOk={handleOk}
          onHome={handleHome}
          onBack={handleBack}
          onPower={handlePower}
        />
      </div>
    </div>
  );
};

export default App;
