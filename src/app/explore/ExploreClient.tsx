"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import styles from "./page.module.css";
import { Globe2 } from "lucide-react";

interface Reference {
  name: string;
  url: string;
}

interface ProcessedArticle {
  id: string;
  title: string;
  news_link: string;
  domain: string;
  sourcecountry: string;
  socialimage?: string;
  ai_summary: string;
  company: string;
  company_site: string;
  references: Reference[];
  timestamp: string;
  category: string;
}

export default function ExploreClient({ initialData, lastUpdated }: { initialData: ProcessedArticle[], lastUpdated?: string }) {
  const router = useRouter();
  const [filter, setFilter] = useState("All");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Refresh the server component data every 5 minutes (300,000 ms)
    const interval = setInterval(() => {
      console.log("Refreshing data...");
      window.location.reload();
    }, 300000);

    return () => clearInterval(interval);
  }, []);

  const filteredData = filter === "All" 
    ? initialData 
    : initialData.filter(d => d.category === filter);

  return (
    <main className={`${styles.container} ${styles.fadeIn}`}>
      <div className={styles.star1 + " " + styles.star}></div>
      <div className={styles.star2 + " " + styles.star}></div>
      <div className={styles.star3 + " " + styles.star}></div>
      <div className={styles.star4 + " " + styles.star}></div>

      <header className={styles.header}>
        <div className={styles.title}>AI News World Hub</div>
        <div className={`${styles.status} glowing-border-gold pixel-corners`}>
          Last Updated: {mounted ? (lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : new Date().toLocaleTimeString()) : "..."}
        </div>
      </header>

      <div className={styles.earthContainer}>
        <div className={styles.pixelEarth}></div>
      </div>

      <div className={styles.filterBar}>
        {["All", "Robotics", "General AI"].map(f => (
          <button 
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.active : ''} pixel-corners`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.feedContainer}>
        {filteredData.map((article, idx) => {
          const brandClass = article.company === "Gemini" ? styles.brandGemini
                           : article.company === "Claude" ? styles.brandClaude
                           : article.company === "OpenAI" ? styles.brandOpenAI
                           : article.company === "Google" ? styles.brandGoogle
                           : article.company === "Meta" ? styles.brandMeta
                           : article.company === "LXT" ? styles.brandLXT
                           : article.company === "GLM" ? styles.brandGLM
                           : article.company === "Anthropic" ? styles.brandAnthropic
                           : styles.brandUnknown;

          return (
            <motion.div 
              key={article.id || idx} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`${styles.newsCard} glowing-border pixel-corners`}
              style={{ position: 'relative' }}
            >
              <div className={styles.companyBadge}>{article.company}</div>

              <div className={styles.cardHeader}>
                <div className={styles.flag}>
                  {article.sourcecountry ? getFlagEmoji(article.sourcecountry) : <Globe2 color="#00E5FF" />}
                </div>
                <div className={styles.timestamp}>{article.timestamp ? getRelativeTime(article.timestamp) : "Recently"}</div>
                <div className={`${styles.cardTitle} text-2xl font-bold font-pixel`}>{article.title}</div>
              </div>
              
              {article.socialimage ? (
                <img 
                  src={article.socialimage} 
                  alt={article.title} 
                  className={styles.socialImage}
                />
              ) : (
                <div className={`${styles.socialImageFallback} ${brandClass}`}>
                  <span>{article.company}</span>
                </div>
              )}

              <div className={styles.aiSummary}>
                <strong>{article.ai_summary}</strong>
              </div>

              {article.references && article.references.length > 0 && (
                <div className={styles.referencesArea}>
                  <h4 className="glowing-text-cyan">Technical References:</h4>
                  <ul className={styles.referenceList}>
                    {article.references.map((ref, i) => (
                      <li key={i}>
                        <a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.cardFooter}>
                <div className={styles.actionButtons}>
                  <a 
                    href={article.news_link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`${styles.sourceBtn} glowing-border-gold pixel-corners`}
                  >
                    [READ ARTICLE]
                  </a>
                  {article.company_site && article.company_site !== "#" && (
                    <a 
                      href={article.company_site} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`${styles.companyBtn} glowing-border-cyan pixel-corners`}
                    >
                      [VISIT COMPANY SITE]
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}

function getFlagEmoji(countryCode: string) {
  if (!countryCode || countryCode.length !== 2) return "🌍";
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

function getRelativeTime(seendate: string) {
  try {
    if (!seendate || seendate.length !== 14) return "Recently";
    const year = parseInt(seendate.slice(0,4));
    const month = parseInt(seendate.slice(4,6)) - 1;
    const day = parseInt(seendate.slice(6,8));
    const hour = parseInt(seendate.slice(8,10));
    const min = parseInt(seendate.slice(10,12));
    const sec = parseInt(seendate.slice(12,14));
    const date = new Date(Date.UTC(year, month, day, hour, min, sec));
    
    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
    const minsDifference = Math.round((date.getTime() - new Date().getTime()) / (1000 * 60));
    const daysDifference = Math.round(minsDifference / (60 * 24));
    
    if (Math.abs(minsDifference) < 60) {
      return rtf.format(minsDifference, "minute");
    } else if (Math.abs(daysDifference) < 1) {
      const hours = Math.round(minsDifference / 60);
      return rtf.format(hours, "hour");
    }
    return rtf.format(daysDifference, "day");
  } catch {
    return "Recently";
  }
}
