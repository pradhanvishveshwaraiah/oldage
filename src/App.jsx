import { useState } from 'react';

const roles = [
  { id: 'volunteer', label: 'Volunteer', hint: 'For people giving their time' },
  { id: 'management', label: 'Old-Age Home', hint: 'For home management teams' },
  { id: 'senior', label: 'Senior Citizen', hint: 'For residents and members' },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M5 15.2 16 6l11 9.2v10.3a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 5 25.5V15.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 27v-8.2a4 4 0 0 1 8 0V27M13.3 12.5c.7-1.7 2-2.5 3.8-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function App() {
  const [role, setRole] = useState('volunteer');
  const [showPassword, setShowPassword] = useState(false);
  const selectedRole = roles.find((item) => item.id === role);
  const identifierLabel = role === 'senior' ? 'Email address or User ID' : 'Email address';

  function handleSubmit(event) {
    event.preventDefault();
    const popup = window.open(
      `${import.meta.env.BASE_URL}coming-soon.html`,
      'portal-development',
      'popup,width=520,height=420,resizable=yes,scrollbars=no',
    );
    popup?.focus();
  }

  function changeRole(nextRole) {
    setRole(nextRole);
    setShowPassword(false);
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Portal home">
          <BrandMark />
          <span className="brand-name">Old-Age Home Volunteer<br className="brand-break" /> Coordination Portal</span>
        </a>
        <span className="header-note"><span className="status-dot" />A community of care</span>
      </header>

      <section className="login-layout" id="top" aria-labelledby="welcome-heading">
        <div className="welcome-panel">
          <div className="welcome-copy">
            <span className="eyebrow">A little care goes a long way</span>
            <h1 id="welcome-heading">Welcome<br /><span>Back</span></h1>
            <p>Sign in to continue to your account.</p>
          </div>
          <div className="care-note">
            <span className="care-note-icon" aria-hidden="true">“</span>
            <p>Every connection makes a difference. Thank you for being here.</p>
          </div>
          <div className="welcome-rule" aria-hidden="true"><span /><span /><span /></div>
        </div>

        <div className="form-panel">
          <div className="form-heading">
            <span className="section-kicker">YOUR PORTAL</span>
            <h2>Sign in to your account</h2>
            <p>Choose how you use the portal to get started.</p>
          </div>

          <div className="role-tabs" role="tablist" aria-label="Choose your account type">
            {roles.map((item) => (
              <button
                className={`role-tab${role === item.id ? ' is-active' : ''}`}
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={role === item.id}
                aria-controls="login-form-panel"
                onClick={() => changeRole(item.id)}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div id="login-form-panel" role="tabpanel" aria-labelledby={`tab-${role}`}>
            <p className="role-description">{selectedRole.hint}</p>
            <form className="login-form" onSubmit={handleSubmit}>
              <label className="field-label" htmlFor="identifier">{identifierLabel}</label>
              <input
                id="identifier"
                name="identifier"
                type={role === 'senior' ? 'text' : 'email'}
                autoComplete={role === 'senior' ? 'username' : 'email'}
                placeholder={role === 'senior' ? 'Enter your email or user ID' : 'you@example.com'}
                required
              />

              <div className="password-label-row">
                <label className="field-label" htmlFor="password">Password</label>
              </div>
              <div className="password-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  minLength={6}
                  required
                />
                <button
                  className="visibility-toggle"
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.7 4.2 9.5 6-.3.7-1.2 2-2.5 3.3M6.2 6.3C3.9 7.8 2.7 10 2.5 11c.8 1.8 4.5 6 9.5 6 1 0 2-.2 2.8-.5" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" /><circle cx="12" cy="12" r="2.6" /></svg>
                  )}
                </button>
              </div>

              <button className="submit-button" type="submit">Sign in <span aria-hidden="true">→</span></button>
              <p className="secure-note"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2m-9 0h10v7H3V7Z" /></svg>Your information is kept private and secure.</p>
            </form>
          </div>
        </div>
      </section>

    </main>
  );
}

export default App;
