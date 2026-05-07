"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Flame, CheckCircle, Clock, Database, Search } from "lucide-react";
import styles from "./page.module.css";

const PixelBotTinkering = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.botTinkering}>
    <rect x="20" y="20" width="24" height="24" fill="#00E5FF" />
    <rect x="24" y="24" width="6" height="6" fill="#0A0A1A" />
    <rect x="34" y="24" width="6" height="6" fill="#0A0A1A" />
    <rect x="24" y="36" width="16" height="4" fill="#0A0A1A" />
    <rect x="16" y="28" width="4" height="8" fill="#FFD700" />
    <rect x="44" y="28" width="4" height="8" fill="#FFD700" />
    <rect x="28" y="12" width="8" height="8" fill="#1E1E2E" />
    <rect x="30" y="8" width="4" height="4" fill="#FF3366" />
    <rect x="12" y="32" width="4" height="12" fill="#1E1E2E" />
    <rect x="8" y="40" width="4" height="4" fill="#FFD700" />
  </svg>
);

const PixelBotPointing = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.botPointing}>
    <rect x="20" y="20" width="24" height="24" fill="#1E1E2E" />
    <rect x="24" y="24" width="6" height="6" fill="#FFD700" />
    <rect x="34" y="24" width="6" height="6" fill="#FFD700" />
    <rect x="24" y="36" width="16" height="4" fill="#00E5FF" />
    <rect x="44" y="28" width="12" height="4" fill="#1E1E2E" />
    <rect x="56" y="28" width="4" height="4" fill="#00E5FF" />
  </svg>
);

// Odometer Hook
function useOdometer(target: number, duration: number = 2000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = value; 
    const distance = target - startValue;

    if (distance === 0) return;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(startValue + distance * easeOut));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target]);

  return value;
}

export default function Home() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const [stats, setStats] = useState({ fetchCount: 0, sources: 0, streak: 0 });
  const [isPulsing, setIsPulsing] = useState(false);

  // Animated values
  const displayFetchCount = useOdometer(stats.fetchCount);
  const displaySources = useOdometer(stats.sources);
  const displayStreak = useOdometer(stats.streak);

  useEffect(() => {
    const initStats = async () => {
      try {
        const res = await fetch("/api/news");
        const data = await res.json();
        
        const totalFetched = data.metadata?.totalFetched || 15;
        const uniqueSources = data.metadata?.uniqueSources || 5;

        const storedTotal = parseInt(localStorage.getItem("totalFetchCount") || "0");
        const newTotal = storedTotal + totalFetched;
        localStorage.setItem("totalFetchCount", newTotal.toString());

        const lastVisitStr = localStorage.getItem("lastVisitDate");
        let currentStreak = parseInt(localStorage.getItem("dayStreak") || "1");
        const today = new Date().toDateString();
        
        if (lastVisitStr) {
          const lastVisitDate = new Date(lastVisitStr);
          const todayDate = new Date(today);
          const diffTime = todayDate.getTime() - lastVisitDate.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
          
          if (diffDays === 1) {
            currentStreak += 1;
          } else if (diffDays > 1) {
            currentStreak = 1;
          }
        }
        
        localStorage.setItem("lastVisitDate", today);
        localStorage.setItem("dayStreak", currentStreak.toString());

        setStats({
          fetchCount: newTotal,
          sources: uniqueSources,
          streak: currentStreak
        });

        setIsPulsing(true);
        setTimeout(() => setIsPulsing(false), 1000);

      } catch (err) {
        console.error("Failed to fetch metadata:", err);
      }
    };

    initStats();
  }, []);

  const handleExplore = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      router.push("/explore");
    }, 1000);
  };

  return (
    <main className={styles.container}>
      <div className={styles.backgroundScenery}>
        <div className={`${styles.pixelCloud} ${styles.cloud1}`}></div>
        <div className={`${styles.pixelCloud} ${styles.cloud2}`}></div>
        <div className={`${styles.pixelCloud} ${styles.cloud3}`}></div>
        <div className={`${styles.tree} ${styles.tree1}`}></div>
        <div className={`${styles.tree} ${styles.tree2}`}></div>
        <div className={`${styles.tree} ${styles.tree3}`}></div>
        <div className={`${styles.tree} ${styles.tree4}`}></div>
      </div>

      <div className={styles.header}>
        <h1>AI Intelligence Nexus<br/>- Dark Broadcast -</h1>
        <p>Your decentralized console for global AI news and analysis, refreshed realtime.</p>
      </div>

      <div className={styles.summaryCards}>
        <PixelBotPointing />
        
        <div className={`${styles.card} glowing-border pixel-corners`} style={{ transform: isPulsing ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s' }}>
          <div className={`${styles.cardIcon} ${styles.gold}`} style={{ filter: isPulsing ? 'brightness(1.5)' : 'none' }}>
            <Database />
          </div>
          <div className={styles.cardText}>
            <span className="glowing-text-cyan">Fetch Count:</span> {displayFetchCount.toString().padStart(4, '0')}
          </div>
        </div>

        <div className={`${styles.card} glowing-border-gold pixel-corners`} style={{ transform: isPulsing ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s' }}>
          <div className={`${styles.cardIcon} ${styles.cyan}`} style={{ filter: isPulsing ? 'brightness(1.5)' : 'none' }}>
            <CheckCircle />
          </div>
          <div className={styles.cardText}>
            <span className="glowing-text-gold">Verified Sources:</span> {displaySources.toString().padStart(2, '0')}
          </div>
        </div>

        <div className={`${styles.card} glowing-border pixel-corners`} style={{ transform: isPulsing ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s' }}>
          <div className={`${styles.cardIcon} ${styles.gold}`} style={{ filter: isPulsing ? 'brightness(1.5)' : 'none' }}>
            <Flame />
          </div>
          <div className={styles.cardText}>
            <span className="glowing-text-cyan">Day Streak:</span> {displayStreak}
          </div>
        </div>

      </div>

      <div className={`${styles.console} glowing-border`}>
        <PixelBotTinkering />
        <div className={styles.tabs}>
          <div className={styles.tab}>How It Works</div>
          <div className={styles.tab}>Refresh Details</div>
          <div className={styles.tab}>API Features</div>
          <div className={`${styles.tab} ${styles.active}`}>STATION MANUAL</div>
        </div>
        <div className={styles.consoleContent}>
          <h2 className="glowing-text-gold">STATION MANUAL</h2>
          
          <div className={styles.manualItem}>
            <div className={styles.manualIcon}>
              <Database />
            </div>
            <div className={styles.manualText}>
              <strong>GDELT DOC API CONNECTION:</strong>
              Every minute, our system queries the massive global news database via the GDELT DOC API for key AI-related topics.
            </div>
          </div>

          <div className={styles.manualItem}>
            <div className={styles.manualIcon}>
              <Clock />
            </div>
            <div className={styles.manualText}>
              <strong>STATION REFRESH:</strong>
              All news data is pulled and processed realtime, updating smoothly every 5 minutes (300 seconds) for a constant stream.
            </div>
          </div>

          <div className={styles.manualItem}>
            <div className={styles.manualIcon}>
              <Search />
            </div>
            <div className={styles.manualText}>
              <strong>AI DETAILS & REFERENCE:</strong>
              We generate human-readable summaries and provide direct, verified reference links to all original source articles.
            </div>
          </div>
        </div>
      </div>

      <button 
        className={`${styles.exploreButton} glowing-border-gold pixel-corners`}
        onClick={handleExplore}
      >
        EXPLORE THE AI WORLD
      </button>

      <div className={`${styles.transitionOverlay} ${isTransitioning ? styles.active : ''}`}></div>
    </main>
  );
}
