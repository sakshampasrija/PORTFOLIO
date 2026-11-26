import React, { useState } from 'react';
import { Award, ExternalLink, Calendar, Building, CheckCircle, Eye, X, Briefcase, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Certifications() {
  const { certifications, businessExposure, leadership } = portfolioData;
  const [selectedCertImage, setSelectedCertImage] = useState(null);

  return (
    <>
      <section className="rf-rows" id="certifications" aria-labelledby="certs-t" style={{ '--c': '#ff4c24' }}>
        <header className="rf-rows-head">
          <h2 id="certs-t">
            Certifications &amp; Practical Exposure<sup>(04)</sup>
          </h2>
          <div className="rf-tabs" role="tablist">
            <span className="rf-tab active">Verified Credentials &amp; Industry Exposure</span>
          </div>
        </header>

        {/* Certifications Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', padding: '0 24px 48px' }}>
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'border-color 0.2s, transform 0.2s'
              }}
              className="cert-card"
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ff4c24' }}>
                    <Award size={20} />
                    <span className="rf-mono" style={{ fontSize: '12px', textTransform: 'uppercase' }}>
                      0{index + 1} · {cert.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#888', fontSize: '13px' }}>
                    <Calendar size={13} />
                    <span className="rf-mono">{cert.date}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px', color: 'var(--text, #fff)' }}>
                  {cert.title}
                </h3>
                <div style={{ color: '#ff4c24', fontSize: '14px', marginBottom: '12px', fontWeight: '500' }}>
                  {cert.organization}
                </div>
                <p style={{ color: '#999', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>
                  {cert.description}
                </p>
                {cert.signee && (
                  <div className="rf-mono" style={{ fontSize: '11px', color: '#777', marginBottom: '8px' }}>
                    Verified by: {cert.signee}
                  </div>
                )}
              </div>

              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                {cert.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCertImage(cert.image)}
                    className="pp-btn pp-btn-secondary"
                    style={{ width: '100%', justifyContent: 'center', padding: '8px 16px', fontSize: '13px', cursor: 'pointer' }}
                  >
                    <Eye size={15} />
                    <span>View Official Certificate</span>
                  </button>
                ) : cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="pp-btn pp-btn-secondary"
                    style={{ width: '100%', justifyContent: 'center', padding: '8px 16px', fontSize: '13px' }}
                  >
                    <ExternalLink size={15} />
                    <span>Program Portal</span>
                  </a>
                ) : (
                  <span className="rf-mono" style={{ fontSize: '12px', color: '#666' }}>
                    {cert.duration}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Business Exposure & Leadership Grid */}
        <div style={{ padding: '0 24px 64px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {/* Family Business Practical Exposure */}
            {businessExposure.map((item) => (
              <div
                key={item.organization}
                style={{
                  background: 'rgba(255, 76, 36, 0.03)',
                  border: '1px solid rgba(255, 76, 36, 0.2)',
                  borderRadius: '12px',
                  padding: '24px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ff4c24', marginBottom: '12px' }}>
                  <Briefcase size={20} />
                  <span className="rf-mono" style={{ fontSize: '12px', textTransform: 'uppercase' }}>
                    Practical Business Involvement
                  </span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text, #fff)', marginBottom: '4px' }}>
                  {item.organization}
                </h3>
                <div style={{ color: '#888', fontSize: '13px', marginBottom: '16px' }}>
                  {item.role} · {item.location}
                </div>
                <p style={{ color: '#aaa', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>
                  {item.summary}
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {item.areas.map((area, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#bbb' }}>
                      <CheckCircle size={14} color="#ff4c24" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Leadership & Extracurriculars */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2af598', marginBottom: '12px' }}>
                <Trophy size={20} />
                <span className="rf-mono" style={{ fontSize: '12px', textTransform: 'uppercase' }}>
                  Leadership &amp; Campus Initiatives
                </span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text, #fff)', marginBottom: '16px' }}>
                Extracurricular Leadership
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {leadership.map((lead) => (
                  <div key={lead.role} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', paddingBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                      <strong style={{ fontSize: '15px', color: 'var(--text, #fff)' }}>{lead.role}</strong>
                      <span className="rf-mono" style={{ fontSize: '11px', color: '#888' }}>{lead.period}</span>
                    </div>
                    <div style={{ color: '#ff4c24', fontSize: '12px', marginBottom: '8px' }}>{lead.organization}</div>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {lead.points.map((pt, i) => (
                        <li key={i} style={{ fontSize: '12px', color: '#999', lineHeight: '1.5' }}>
                          • {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Image Lightbox Modal */}
      {selectedCertImage && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.92)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onClick={() => setSelectedCertImage(null)}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '900px',
              width: '100%',
              background: '#0a0c0b',
              borderRadius: '12px',
              border: '1px solid rgba(255, 76, 36, 0.4)',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <div style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}>
                IIT Madras School Connect — Certificate of Participation
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertImage(null)}
                style={{ background: 'transparent', border: 'none', color: '#aaa', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ padding: '12px', display: 'flex', justifyContent: 'center', background: '#000' }}>
              <img
                src={selectedCertImage}
                alt="IIT Madras Certificate"
                style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: '6px' }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
