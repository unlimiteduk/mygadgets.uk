import { useState } from 'react';
import { useHydrated } from '@/hooks/use-hydrated';

function readConsent(): 'unset' | 'accepted' | 'rejected' {
  try {
    const value = localStorage.getItem('mg-consent');
    return value === 'accepted' || value === 'rejected' ? value : 'unset';
  } catch {
    return 'unset';
  }
}

// Not mounted. The site does not load analytics. If this banner is shown
// again, the copy below has to stay true: no analytics and no advertising tags.
export default function Consent() {
  const hydrated = useHydrated();
  return hydrated ? <ConsentPrompt /> : null;
}

function ConsentPrompt() {
  const [state, setState] = useState(readConsent);

  const choose = (v: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem('mg-consent', v);
    } catch {
      // Consent still applies for this visit when browser storage is blocked.
    }
    setState(v);
    if (v === 'accepted') {
      // Nothing listens for this. No analytics script is loaded.
      window.dispatchEvent(new Event('mg-consent-accepted'));
    }
  };

  if (state !== 'unset') return null;

  return (
    <div className="consent" role="dialog" aria-label="Cookie consent">
      <p className="small" style={{ margin: '0 0 4px', color: 'var(--bench-ink)', fontWeight: 600 }}>
        Cookies, briefly.
      </p>
      <p className="small" style={{ margin: '0 0 14px', color: '#4B5563' }}>
        We do not use analytics or advertising cookies. Accept or reject, and we store only that choice in this browser so we do not ask again. Nothing is sold.
      </p>
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="btn btn-signal" style={{ padding: '10px 16px', fontSize: '0.8125rem' }} onClick={() => choose('accepted')}>
          Accept
        </button>
        <button className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: '0.8125rem' }} onClick={() => choose('rejected')}>
          Reject
        </button>
      </div>
    </div>
  );
}
