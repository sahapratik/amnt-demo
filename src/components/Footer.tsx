'use client';

const footerSections = [
  {
    heading: 'Collections',
    links: ['The Bastion', 'The Foundry', 'New Arrivals', 'Archive'],
  },
  {
    heading: 'Company',
    links: ['Our Story', 'The Craft', 'Bespoke Orders', 'Contact'],
  },
  {
    heading: 'Support',
    links: ['Care Guide', 'Sizing', 'Returns', 'FAQ'],
  },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/amnt_global/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61576477898387',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
      </svg>
    ),
  },
];

function FooterLink({ label }: { label: string }) {
  return (
    <li>
      <a
        href="#"
        style={{
          fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300,
          color: 'rgba(232,228,221,0.6)', textDecoration: 'none', letterSpacing: '0.04em',
          transition: 'color 0.3s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--offwhite)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(232,228,221,0.6)')}
      >
        {label}
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--charcoal)' }}>
      <div style={{ padding: 'clamp(50px,8vh,80px) clamp(24px,6vw,80px) clamp(32px,5vh,48px)' }}>

        {/* Top grid */}
        <div
          className="footer-grid"
          style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 'clamp(32px,5vw,60px)',
            paddingBottom: 'clamp(40px,6vh,60px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            marginBottom: 'clamp(28px,4vh,44px)',
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{
              fontFamily: 'Cinzel, serif', fontSize: 'clamp(20px,2.5vw,28px)',
              letterSpacing: '0.5em', color: 'var(--offwhite)', fontWeight: 300, marginBottom: '18px',
            }}>
              AMNT
            </div>
            <p style={{
              fontFamily: 'Cormorant Garamond, serif', fontSize: '16px',
              fontStyle: 'italic', color: 'rgba(232,228,221,0.5)', lineHeight: 1.75, maxWidth: '280px',
            }}>
              Leather goods for modern living. Crafted with purpose. Built to last. Timeless by design.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '28px' }}>
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '38px', height: '38px',
                    border: '1px solid rgba(232,228,221,0.15)',
                    borderRadius: '50%',
                    color: 'rgba(232,228,221,0.45)',
                    transition: 'color 0.3s, border-color 0.3s, background 0.3s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--offwhite)';
                    e.currentTarget.style.borderColor = 'var(--rose)';
                    e.currentTarget.style.background = 'rgba(183,132,132,0.12)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(232,228,221,0.45)';
                    e.currentTarget.style.borderColor = 'rgba(232,228,221,0.15)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map(section => (
            <div key={section.heading}>
              <p style={{
                fontFamily: 'Inter, sans-serif', fontSize: '9px',
                letterSpacing: '0.42em', textTransform: 'uppercase',
                color: 'var(--rose)', marginBottom: '22px',
              }}>
                {section.heading}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '11px' }}>
                {section.links.map(l => <FooterLink key={l} label={l} />)}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.08em', color: 'rgba(232,228,221,0.3)' }}>
            © {new Date().getFullYear()} AMNT Luxury Leather Goods. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            {socialLinks.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'Inter, sans-serif', fontSize: '9px',
                  letterSpacing: '0.3em', textTransform: 'uppercase',
                  color: 'rgba(232,228,221,0.4)', textDecoration: 'none', transition: 'color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--rose)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(232,228,221,0.4)')}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Pratik Studios credit */}
        <div style={{
          marginTop: 'clamp(28px,4vh,44px)', paddingTop: 'clamp(20px,3vh,30px)',
          borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center',
        }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(232,228,221,0.2)' }}>
            Crafted by{' '}
            <span style={{ color: 'rgba(183,132,132,0.55)', letterSpacing: '0.3em' }}>Pratik Studios</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
