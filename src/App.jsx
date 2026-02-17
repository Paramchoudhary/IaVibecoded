import { useState, useCallback, useRef } from 'react';
import BackgroundEffects from './components/BackgroundEffects';
import Header from './components/Header';
import CodeInput from './components/CodeInput';
import ScanOverlay from './components/ScanOverlay';
import CircularGauge from './components/CircularGauge';
import AiVerdict from './components/AiVerdict';
import StatsRow from './components/StatsRow';
import SignalBreakdown from './components/SignalBreakdown';
import Footer from './components/Footer';
import { runLocalAnalysis } from './analysis/localAnalyzer';
import { runGroqAnalysis, isGroqConfigured } from './analysis/groqAnalyzer';
import { fetchWebsiteSource } from './utils/fetchSource';

export default function App() {
  const [url, setUrl] = useState('');
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const [groqResult, setGroqResult] = useState(undefined);
  const [analyzedUrl, setAnalyzedUrl] = useState('');
  const [fetchStatus, setFetchStatus] = useState('');
  const [fetchError, setFetchError] = useState('');
  const progressRef = useRef(null);

  const simulateProgress = useCallback((start, end, duration) => {
    return new Promise((resolve) => {
      const startTime = performance.now();
      const tick = (now) => {
        const elapsed = now - startTime;
        const p = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - p, 2);
        setProgress(start + (end - start) * eased);
        if (p < 1) {
          progressRef.current = requestAnimationFrame(tick);
        } else {
          resolve();
        }
      };
      progressRef.current = requestAnimationFrame(tick);
    });
  }, []);

  const runAnalysis = useCallback(
    async (sourceCode) => {
      await simulateProgress(30, 55, 500);
      const localResult = runLocalAnalysis(sourceCode);

      let aiResult = null;
      if (isGroqConfigured()) {
        await simulateProgress(55, 75, 300);
        aiResult = await runGroqAnalysis(sourceCode, localResult);
        await simulateProgress(75, 100, 400);
      } else {
        await simulateProgress(55, 100, 500);
      }

      setResults(localResult);
      setGroqResult(aiResult);
      setIsAnalyzing(false);
      setIsFetchingUrl(false);
      setProgress(100);
    },
    [simulateProgress]
  );

  const handleAnalyzeUrl = useCallback(async () => {
    if (!url.trim()) return;

    setIsAnalyzing(true);
    setIsFetchingUrl(true);
    setResults(null);
    setGroqResult(undefined);
    setFetchStatus('');
    setFetchError('');
    setProgress(0);
    setAnalyzedUrl(url.trim());

    await simulateProgress(0, 10, 300);

    try {
      const result = await fetchWebsiteSource(url.trim(), (status) => {
        setFetchStatus(status);
      });

      setIsFetchingUrl(false);
      setCode(result.source);
      await simulateProgress(10, 30, 400);
      await runAnalysis(result.source);
    } catch (err) {
      setIsAnalyzing(false);
      setIsFetchingUrl(false);
      setFetchError(err.message);
      setProgress(0);
    }
  }, [url, simulateProgress, runAnalysis]);

  const handleAnalyzeCode = useCallback(async () => {
    if (code.trim().length < 50) return;

    setIsAnalyzing(true);
    setIsFetchingUrl(false);
    setResults(null);
    setGroqResult(undefined);
    setFetchStatus('');
    setFetchError('');
    setProgress(0);
    setAnalyzedUrl('');

    await simulateProgress(0, 30, 600);
    await runAnalysis(code);
  }, [code, simulateProgress, runAnalysis]);

  const handleReset = useCallback(() => {
    setResults(null);
    setGroqResult(undefined);
    setCode('');
    setUrl('');
    setProgress(0);
    setFetchStatus('');
    setFetchError('');
    setAnalyzedUrl('');
    if (progressRef.current) {
      cancelAnimationFrame(progressRef.current);
    }
  }, []);

  return (
    <>
      <BackgroundEffects />
      <div style={styles.appContainer}>
        <div style={styles.content}>
          <Header />

          {!results && !isAnalyzing && (
            <CodeInput
              url={url}
              onUrlChange={(v) => {
                setUrl(v);
                setFetchError('');
                setFetchStatus('');
              }}
              code={code}
              onCodeChange={setCode}
              onAnalyzeUrl={handleAnalyzeUrl}
              onAnalyzeCode={handleAnalyzeCode}
              isAnalyzing={isAnalyzing}
              fetchStatus={fetchStatus}
              fetchError={fetchError}
            />
          )}

          {isAnalyzing && (
            <ScanOverlay
              isScanning={isAnalyzing}
              progress={progress}
              isFetchingUrl={isFetchingUrl}
              targetUrl={analyzedUrl}
            />
          )}

          {results && !isAnalyzing && (
            <div style={styles.results}>
              {analyzedUrl && (
                <div style={styles.analyzedUrlBadge}>
                  <span style={styles.analyzedUrlIcon}>◎</span>
                  <span style={styles.analyzedUrlText}>
                    {analyzedUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                </div>
              )}

              <CircularGauge
                score={results.normalizedScore}
                verdict={results.verdict}
              />

              <AiVerdict groqResult={groqResult} localResult={results} />

              <StatsRow
                aiSignals={results.aiSignalCount}
                humanSignals={results.humanSignalCount}
                linesScanned={results.linesScanned}
              />

              <SignalBreakdown signals={results.detectedSignals} />

              <div style={styles.resetRow}>
                <button
                  onClick={handleReset}
                  style={styles.resetBtn}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.6)';
                    e.target.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.color = 'rgba(255, 255, 255, 0.35)';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  ↻ Analyze Another
                </button>
              </div>
            </div>
          )}

          <Footer />
        </div>
      </div>
    </>
  );
}

const styles = {
  appContainer: {
    position: 'relative',
    zIndex: 1,
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 800,
    padding: '48px 24px 24px',
  },
  results: {
    animation: 'slideUp 0.5s ease',
  },
  analyzedUrlBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 28,
    animation: 'fadeIn 0.4s ease',
  },
  analyzedUrlIcon: {
    color: '#5856d6',
    fontSize: 12,
  },
  analyzedUrlText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.3)',
    letterSpacing: 0.5,
  },
  resetRow: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: 40,
  },
  resetBtn: {
    padding: '14px 32px',
    background: 'transparent',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 10,
    color: 'rgba(255, 255, 255, 0.35)',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    letterSpacing: 0.5,
  },
};
