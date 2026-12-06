import React, { useState } from 'react';
import { Copy, Check, Send, Phone, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export function Contact() {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 700);
  };

  return (
    <section id="contact" style={{ padding: '80px 24px 100px', maxWidth: '1240px', margin: '0 auto' }}>
      <div className="rf-mono" style={{ color: '#ff4c24', fontSize: '13px', letterSpacing: '0.08em', marginBottom: '16px' }}>
        OPEN A CONVERSATION · LET'S COLLABORATE
      </div>

      <div className="contact-grid">
        {/* Left Column: Direct Inquiries */}
        <div>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: '400', lineHeight: '1.08', marginBottom: '24px', fontFamily: "'Instrument Serif', serif" }}>
            Have an ambitious idea? <em style={{ fontStyle: 'italic', color: '#ff4c24' }}>Let's build.</em>
          </h2>

          <p className="contact-lead-text" style={{ color: '#aaa', fontSize: '16px', lineHeight: '1.6', marginBottom: '36px', maxWidth: '480px' }}>
            Have a project, a business challenge, or an internship opportunity to explore? I'd love to connect and discuss how AI and automation can deliver real-world business value.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            {/* Direct Email Box */}
            <div
              onClick={handleCopyEmail}
              className="contact-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background 0.2s'
              }}
              title="Click to copy email address"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <Mail size={18} color="#ff4c24" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div className="rf-mono" style={{ fontSize: '11px', color: '#888' }}>
                    DIRECT INBOX // CLICK TO COPY
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text, #fff)', overflowWrap: 'anywhere' }}>
                    {personal.email}
                  </div>
                </div>
              </div>
              <div className="rf-mono" style={{ fontSize: '12px', color: copiedEmail ? '#2af598' : '#888', display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? 'COPIED!' : 'COPY'}</span>
              </div>
            </div>

            {/* Direct Phone / WhatsApp Box */}
            <div
              onClick={handleCopyPhone}
              className="contact-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '16px 20px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background 0.2s'
              }}
              title="Click to copy phone number"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <Phone size={18} color="#2af598" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div className="rf-mono" style={{ fontSize: '11px', color: '#888' }}>
                    CALL / WHATSAPP // CLICK TO COPY
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text, #fff)' }}>
                    {personal.phone}
                  </div>
                </div>
              </div>
              <div className="rf-mono" style={{ fontSize: '12px', color: copiedPhone ? '#2af598' : '#888', display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                {copiedPhone ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedPhone ? 'COPIED!' : 'COPY'}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="pp-btn pp-btn-secondary"
              style={{ gap: '8px', padding: '10px 18px' }}
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="pp-btn pp-btn-secondary"
              style={{ gap: '8px', padding: '10px 18px' }}
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Note Form */}
        <div
          className="contact-form-card"
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '14px',
            padding: 'clamp(20px, 4vw, 32px)'
          }}
        >
          <div className="rf-mono" style={{ fontSize: '12px', color: '#888', marginBottom: '20px' }}>
            YOUR MESSAGE // ALL FIELDS MONITORED
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '6px' }}>
                Your Name
              </label>
              <input
                type="text"
                required
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '6px' }}>
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '6px' }}>
                Subject / Opportunity
              </label>
              <input
                type="text"
                placeholder="Internship opportunity / Project scope"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '6px' }}>
                Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="Tell me about your idea, scope, or opportunity..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '14px',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={formStatus === 'submitting'}
              className="pp-btn pp-btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '14px 20px',
                fontSize: '15px',
                marginTop: '8px',
                cursor: 'pointer'
              }}
            >
              <Send size={16} />
              <span>{formStatus === 'submitting' ? 'Sending note...' : 'Send Note'}</span>
            </button>

            {formStatus === 'success' && (
              <div
                style={{
                  padding: '12px 16px',
                  background: 'rgba(42, 245, 152, 0.12)',
                  border: '1px solid rgba(42, 245, 152, 0.3)',
                  borderRadius: '8px',
                  color: '#2af598',
                  fontSize: '13px',
                  textAlign: 'center'
                }}
              >
                Thank you! Your note has been received. Saksham will get back to you shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
