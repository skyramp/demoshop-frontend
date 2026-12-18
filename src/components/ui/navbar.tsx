import { Pencil } from "lucide-react";
import React from 'react';
import { getSessionIdFromCookie, apiUrl } from '@/lib/utils';

function SessionIdDisplay({ sessionId, onEdit, onCopy, copied }: { sessionId: string, onEdit: () => void, onCopy: () => void, copied: boolean }) {
  return (
    <>
      <span
        style={{ color: '#1e293b', fontWeight: 700, marginLeft: '0.5rem', cursor: 'pointer', position: 'relative', display: 'inline-block' }}
        title={copied ? 'Copied!' : 'Click to copy session ID'}
        data-testId='session-id-value'
      >
        {sessionId}
        {copied && (
          <span style={{
            position: 'absolute',
            left: '50%',
            top: '-2.2rem',
            transform: 'translateX(-50%)',
            background: '#f0fdf4',
            color: '#059669',
            fontSize: '0.95rem',
            fontWeight: 600,
            borderRadius: '0.25rem',
            padding: '0.18rem 0.7rem',
            boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
            zIndex: 10,
            whiteSpace: 'nowrap',
          }}>Copied!</span>
        )}
      </span>
      <button
        onClick={onCopy}
        style={{
          background: 'transparent',
          border: 'none',
          padding: '0.1rem 0.3rem',
          marginLeft: '0.3rem',
          cursor: 'pointer',
          verticalAlign: 'middle',
        }}
        title="Copy Session ID"
      >
        {/* Copy icon */}
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ verticalAlign: 'middle', position: 'relative', top: '-2px', marginRight: '0.05rem' }}>
          <rect x="9" y="9" width="13" height="13" rx="2" fill="#2563eb"/>
          <rect x="2" y="2" width="13" height="13" rx="2" fill="#60a5fa"/>
        </svg>
      </button>
      <button
        onClick={onEdit}
        style={{
          background: 'transparent',
          border: 'none',
          padding: '0.1rem 0.3rem',
          marginLeft: '0.1rem',
          cursor: 'pointer',
          verticalAlign: 'middle',
        }}
        title="Edit Session ID"
      >
        <Pencil size={18} color="#2563eb" style={{ verticalAlign: 'middle', position: 'relative', top: '-2px', marginRight: '0.05rem' }} />
      </button>
    </>
  );
}

function SessionIdEdit({ inputValue, setInputValue, onSave, onCancel, inputRef }: { inputValue: string, setInputValue: (v: string) => void, onSave: () => void, onCancel: () => void, inputRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <>
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            onSave();
          } else if (e.key === ' ') {
            e.preventDefault();
            setInputValue(inputValue + '-');
          }
        }}
        style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: '#1e293b',
          border: '1px solid #2563eb',
          borderRadius: '0.25rem',
          padding: '0.1rem 0.4rem',
          marginLeft: '0.5rem',
          marginRight: '0.2rem',
        }}
      />
      <button
        onClick={onSave}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          marginLeft: '0.05rem',
          cursor: 'pointer',
          verticalAlign: 'middle',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        title="Save Session ID"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          width="18"
          height="18"
          style={{ verticalAlign: 'middle', color: '#22c55e', fill: 'none', stroke: '#22c55e', strokeWidth: 2.5 }}
        >
          <polyline points="7 12 10 15 16 6" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        onClick={onCancel}
        style={{
          background: 'transparent',
          border: 'none',
          padding: '0.1rem 0.3rem',
          marginLeft: '0.1rem',
          cursor: 'pointer',
          verticalAlign: 'middle',
        }}
        title="Cancel"
      >
        {/* Cancel icon (X) */}
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ verticalAlign: 'middle', position: 'relative', top: '-2px' }}>
          <line x1="6" y1="6" x2="18" y2="18" stroke="#ef4444" strokeWidth="2" />
          <line x1="6" y1="18" x2="18" y2="6" stroke="#ef4444" strokeWidth="2" />
        </svg>
      </button>
    </>
  );
}

export function NavBar({ active }: { active: 'products' | 'orders' }) {
  const [ordersHover, setOrdersHover] = React.useState(false);
  const [productsHover, setProductsHover] = React.useState(false);
  const [newSessionHover, setNewSessionHover] = React.useState(false);
  const [sessionId, setSessionId] = React.useState('');
  const [editing, setEditing] = React.useState(false);
  const [inputValue, setInputValue] = React.useState('');
  const [copied, setCopied] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Always fetch session from cookie on mount
  React.useEffect(() => {
    const id = getSessionIdFromCookie();
    setSessionId(id);
    setInputValue(id);
  }, []);

  // Save session ID from input, validate, update cookie, refresh page, exit edit mode
  const handleSessionIdSave = React.useCallback(() => {
    const newSessionId = inputValue.trim();
    if (!newSessionId || newSessionId.length < 5) {
      alert('Session ID must be at least 5 characters.');
      return;
    }
    if (newSessionId === sessionId) {
      setEditing(false);
      return;
    }
    document.cookie = `demoshop_session_id=${newSessionId}; path=/;`;
    setSessionId(newSessionId);
    setEditing(false);
    window.location.href = '/products';
  }, [inputValue, sessionId]);

  // Layout width and spacing
  const navWidth = '100%';
  const navMaxWidth = '64rem';
  const logoGap = '0.5rem';
  const textMarginLeft = '0.5rem';

  return (
    <header className="w-full" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%' }} data-testId="navbar-header">
      {/* First line: Logo + Brand + Nav Links */}
      <div
        className={`mx-auto px-0 py-4 flex items-center justify-between`}
        style={{ width: navWidth, maxWidth: navMaxWidth }}
        data-testId="navbar-container"
      >
        <div className="flex items-center" style={{ gap: logoGap }} data-testId="navbar-brand-container">
          <a href="/products" data-testId="navbar-logo">
            <img
              src="/logo.avif"
              alt="Skyramp Logo"
              width={150}
              height={100}
              className="object-contain"
              style={{ cursor: 'pointer' }}
            />
          </a>
          <span
            data-testId="navbar-title"
            style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              color: '#111827',
              marginLeft: textMarginLeft,
              letterSpacing: '-0.01em',
              userSelect: 'none',
              textAlign: 'left',
              whiteSpace: 'nowrap',
            }}
          >
            Demo Shop Admin Console
          </span>
        </div>
        {/* Nav Links */}
          <nav className="flex items-center text-sm font-medium justify-end" style={{ gap: '0.1rem', marginLeft: 'auto' }} data-testId="navbar-nav" role="navigation" aria-label="Main navigation">
            <a
              href="/products"
              data-testId="navbar-products"
              aria-label="Navigate to Products page"
              style={{
                color: '#60a5fa',
                textDecoration: active === 'products' ? 'underline' : productsHover ? 'underline' : 'none',
                textUnderlineOffset: (active === 'products' || productsHover) ? '4px' : undefined,
                fontWeight: 500,
                padding: '0.5rem 0.75rem',
                borderRadius: '0.375rem',
                transition: 'background 0.2s',
                background: 'transparent',
                marginRight: '0',
              }}
              onMouseEnter={() => setProductsHover(true)}
              onMouseLeave={() => setProductsHover(false)}
            >
              Products
            </a>
            <a
              href="/orders"
              data-testId="navbar-orders"
              aria-label="Navigate to Orders page"
              style={{
                color: '#60a5fa',
                textDecoration: active === 'orders' ? 'underline' : ordersHover ? 'underline' : 'none',
                textUnderlineOffset: active === 'orders' || ordersHover ? '4px' : undefined,
                fontWeight: 500,
                padding: '0.5rem 0.75rem',
                borderRadius: '0.375rem',
                transition: 'background 0.2s',
                background: 'transparent',
                marginLeft: '0',
                marginRight: '1.5rem',
              }}
              onMouseEnter={() => setOrdersHover(true)}
              onMouseLeave={() => setOrdersHover(false)}
            >
              Orders
            </a>
            <a
              href="#"
              data-testId="navbar-clear-state"
              style={{
                color: '#fff',
                background: newSessionHover ? '#2563eb' : '#3b82f6',
                borderRadius: '0.5rem',
                padding: '0.5rem 1.25rem',
                fontWeight: 600,
                boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                border: 'none',
                textDecoration: 'none',
                transition: 'background 0.2s, color 0.2s',
                display: 'inline-block',
                whiteSpace: 'nowrap',
                lineHeight: '1.5',
              }}
              onMouseEnter={() => setNewSessionHover(true)}
              onMouseLeave={() => setNewSessionHover(false)}
              onClick={async (e) => {
                e.preventDefault();
                try {
                  const sessionId = typeof document !== 'undefined' ? (document.cookie.match(/(?:^|; )demoshop_session_id=([^;]*)/)?.[1] || '') : '';
                  await fetch(apiUrl('/api/v1/reset'), {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${sessionId}` }
                  });
                  window.location.reload();
                } catch (err) {
                  alert('Failed to reset state.');
                }
              }}
            >
              Clear State
            </a>
          </nav>
      </div>
      {/* Second line: Session ID container */}
      <div
        className="w-full flex items-center justify-center"
        style={{ minHeight: '3.2rem', borderBottom: '1px solid #e5e7eb' }}
        data-testId="navbar-sessionid-row"
      >
        <span
          data-testId="session-id-container"
          style={{
            fontSize: '1rem',
            fontWeight: 500,
            color: '#2563eb',
            background: '#dbeafe',
            borderRadius: '0.375rem',
            padding: '0.25rem 0.75rem',
            letterSpacing: '0.01em',
            userSelect: 'none',
            textAlign: 'left',
            whiteSpace: 'nowrap',
            display: 'inline-block',
            margin: '0.1rem 0 0.1rem 0',
            position: 'relative',
            top: '-1.1rem',
          }}
        >
          Session ID: {editing ? (
            <SessionIdEdit
              inputValue={inputValue}
              setInputValue={setInputValue}
              onSave={handleSessionIdSave}
              onCancel={() => { setEditing(false); setInputValue(sessionId); }}
              inputRef={inputRef}
            />
          ) : (
            <SessionIdDisplay
              sessionId={sessionId}
              onEdit={() => setEditing(true)}
              onCopy={async () => {
                try {
                  await navigator.clipboard.writeText(sessionId);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1200);
                } catch (err) {
                  alert('Failed to copy session ID');
                }
              }}
              copied={copied}
            />
          )}
        </span>
      </div>
    </header>
  );
}