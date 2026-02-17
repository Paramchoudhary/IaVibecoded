import { useState, useRef } from 'react';
import { countLines, countChars, formatNumber } from '../utils/helpers';

export default function CodeInput({
  url,
  onUrlChange,
  code,
  onCodeChange,
  onAnalyzeUrl,
  onAnalyzeCode,
  isAnalyzing,
  fetchStatus,
  fetchError,
}) {
  const [activeTab, setActiveTab] = useState('url');
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef(null);

  const lines = code ? countLines(code) : 0;
  const chars = code ? countChars(code) : 0;
  const canAnalyzeCode = code.trim().length > 50;
  const canAnalyzeUrl = url.trim().length > 3;

  const handleUrlKeyDown = (e) => {
    if (e.key === 'Enter' && canAnalyzeUrl && !isAnalyzing) {
      onAnalyzeUrl();
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.tabBar}>
          <button
            onClick={() => setActiveTab('url')}
            style={{
              ...styles.tab,
              ...(activeTab === 'url' ? styles.tabActive : {}),
            }}
          >
            🔗 ENTER URL
          </button>
          <button
            onClick={() => setActiveTab('paste')}
            style={{
              ...styles.tab,
              ...(activeTab === 'paste' ? styles.tabActive : {}),
            }}
          >
            ⌨ PASTE CODE
          </button>
        </div>

        {activeTab === 'url' ? (
          <div style={styles.urlArea}>
            <div style={styles.urlInputRow}>
              <div style={styles.urlPrefix}>
                <span style={styles.urlPrefixIcon}>◎</span>
              </div>
              <input
                ref={inputRef}
                type="text"
                value={url}
                onChange={(e) => onUrlChange(e.target.value)}
                onKeyDown={handleUrlKeyDown}
                placeholder="example.com or https://github.com/user/repo"
                style={styles.urlInput}
                spellCheck={false}
                autoComplete="off"
                disabled={isAnalyzing}
                autoFocus
              />
            </div>

            {fetchStatus && !fetchError && (
              <div style={styles.statusBox}>
                <span style={styles.statusSpinner} />
                <span style={styles.statusText}>{fetchStatus}</span>
              </div>
            )}

            {fetchError && (
              <div style={styles.errorBox}>
                <span style={styles.errorIcon}>✕</span>
                <span style={styles.errorText}>{fetchError}</span>
              </div>
            )}

            <div style={styles.urlHints}>
              <div style={styles.hintItem}>
                <span style={styles.hintIcon}>→</span>
                <span style={styles.hintText}>
                  Paste any website URL and we'll fetch its source automatically
                </span>
              </div>
              <div style={styles.hintItem}>
                <span style={styles.hintIcon}>→</span>
                <span style={styles.hintText}>
                  Works with most public websites, landing pages, and web apps
                </span>
              </div>
              <div style={styles.hintItem}>
                <span style={styles.hintIcon}>→</span>
                <span style={styles.hintText}>
                  For SPAs or protected sites, use the "Paste Code" tab instead
                </span>
              </div>
            </div>

          </div>
        ) : (
          <div style={styles.pasteArea}>
            <textarea
              value={code}
              onChange={(e) => onCodeChange(e.target.value)}
              placeholder={'// Paste website source code here...\n// Use this if the URL fetch doesn\'t work for your site\n// Right-click any page → View Page Source → Copy All'}
              style={styles.textarea}
              spellCheck={false}
              disabled={isAnalyzing}
            />
          </div>
        )}

        <div style={styles.bottomBar}>
          <div style={styles.stats}>
            {activeTab === 'url' ? (
              <span style={styles.stat}>
                {url ? `→ ${url.length > 40 ? url.slice(0, 40) + '...' : url}` : 'Enter a URL above'}
              </span>
            ) : (
              <>
                <span style={styles.stat}>
                  {formatNumber(lines)} lines
                </span>
                <span style={styles.statDivider}>·</span>
                <span style={styles.stat}>
                  {formatNumber(chars)} chars
                </span>
              </>
            )}
          </div>

          <button
            onClick={activeTab === 'url' ? onAnalyzeUrl : onAnalyzeCode}
            disabled={
              isAnalyzing ||
              (activeTab === 'url' ? !canAnalyzeUrl : !canAnalyzeCode)
            }
            style={{
              ...styles.analyzeBtn,
              ...(activeTab === 'url' && !canAnalyzeUrl ? styles.analyzeBtnDisabled : {}),
              ...(activeTab === 'paste' && !canAnalyzeCode ? styles.analyzeBtnDisabled : {}),
              ...(isHovered &&
              ((activeTab === 'url' && canAnalyzeUrl) ||
                (activeTab === 'paste' && canAnalyzeCode)) &&
              !isAnalyzing
                ? styles.analyzeBtnHover
                : {}),
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {isAnalyzing ? (
              <span style={styles.analyzingText}>
                <span style={styles.spinner} />
                SCANNING...
              </span>
            ) : activeTab === 'url' ? (
              'SCAN WEBSITE ▸'
            ) : (
              'ANALYZE CODE ▸'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    animation: 'fadeIn 0.5s ease',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 16,
    overflow: 'hidden',
    animation: 'pulseGlow 4s ease-in-out infinite',
    backdropFilter: 'blur(10px)',
  },
  tabBar: {
    display: 'flex',
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
  },
  tab: {
    flex: 1,
    padding: '14px 20px',
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    color: 'rgba(255, 255, 255, 0.3)',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: 1.5,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontWeight: 500,
  },
  tabActive: {
    color: '#ff2d55',
    borderBottomColor: '#ff2d55',
    background: 'rgba(255, 45, 85, 0.03)',
  },
  urlArea: {
    padding: '28px 24px 20px',
    minHeight: 240,
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  urlInputRow: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    overflow: 'hidden',
    transition: 'border-color 0.2s',
  },
  urlPrefix: {
    padding: '0 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRight: '1px solid rgba(255, 255, 255, 0.06)',
    height: 52,
    flexShrink: 0,
  },
  urlPrefixIcon: {
    color: '#ff2d55',
    fontSize: 16,
    opacity: 0.7,
  },
  urlInput: {
    flex: 1,
    padding: '16px 18px',
    background: 'transparent',
    border: 'none',
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 14,
    outline: 'none',
    width: '100%',
    letterSpacing: 0.3,
  },
  statusBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 14px',
    background: 'rgba(88, 86, 214, 0.06)',
    border: '1px solid rgba(88, 86, 214, 0.12)',
    borderRadius: 8,
    animation: 'fadeIn 0.3s ease',
  },
  statusSpinner: {
    display: 'inline-block',
    width: 12,
    height: 12,
    border: '2px solid rgba(88,86,214,0.2)',
    borderTopColor: '#5856d6',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite',
    flexShrink: 0,
  },
  statusText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(88, 86, 214, 0.7)',
  },
  errorBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '12px 14px',
    background: 'rgba(255, 45, 85, 0.06)',
    border: '1px solid rgba(255, 45, 85, 0.15)',
    borderRadius: 8,
    animation: 'fadeIn 0.3s ease',
  },
  errorIcon: {
    color: '#ff2d55',
    fontSize: 12,
    fontWeight: 700,
    flexShrink: 0,
    marginTop: 1,
  },
  errorText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 45, 85, 0.7)',
    lineHeight: 1.5,
  },
  urlHints: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  hintItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  hintIcon: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.12)',
    flexShrink: 0,
  },
  hintText: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.3)',
    lineHeight: 1.4,
  },
  pasteArea: {
    position: 'relative',
  },
  textarea: {
    width: '100%',
    minHeight: 240,
    padding: '20px 24px',
    background: 'transparent',
    border: 'none',
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12.5,
    lineHeight: 1.8,
    resize: 'vertical',
    outline: 'none',
    boxSizing: 'border-box',
  },
  bottomBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 20px',
    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
    flexWrap: 'wrap',
    gap: 12,
  },
  stats: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    minWidth: 0,
    overflow: 'hidden',
  },
  stat: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.25)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  statDivider: {
    color: 'rgba(255, 255, 255, 0.1)',
  },
  analyzeBtn: {
    padding: '12px 28px',
    background: '#ff2d55',
    border: 'none',
    borderRadius: 10,
    color: '#fff',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 1.5,
    cursor: 'pointer',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
  analyzeBtnDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
  analyzeBtnHover: {
    background: '#e0264b',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 30px rgba(255, 45, 85, 0.3)',
  },
  analyzingText: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  spinner: {
    display: 'inline-block',
    width: 14,
    height: 14,
    border: '2px solid rgba(255,255,255,0.2)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite',
  },
};
