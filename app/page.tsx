'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      padding: '1rem'
    }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: 'rgba(139, 92, 246, 0.2)',
        backdropFilter: 'blur(4px)',
        padding: '0.5rem 1rem',
        borderRadius: '40px',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        marginBottom: '1.5rem'
      }}>
        <i className="fas fa-calendar-alt" style={{ color: '#c084fc' }}></i>
        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#c084fc' }}>NSSC 2026 — COSMOS EXORDIUM</span>
      </div>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: '800',
        background: 'linear-gradient(135deg, #fff, #c084fc, #a855f7)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        marginBottom: '1rem'
      }}>
        NSSC 2026
      </h1>
      <div style={{
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#ff007f',
        letterSpacing: '5px',
        marginBottom: '1rem'
      }}>
        COSMOS EXORDIUM
      </div>
      <p style={{
        fontSize: '1.2rem',
        fontStyle: 'italic',
        color: '#ccc',
        maxWidth: '600px',
        margin: '0 auto 2rem'
      }}>
        The Cosmos Within, The Odyssey Ahead
      </p>
      <Link href="/schedule" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.75rem',
        background: 'linear-gradient(45deg, #bc13fe, #ff007f)',
        color: 'white',
        fontWeight: 'bold',
        padding: '1rem 2rem',
        borderRadius: '50px',
        textDecoration: 'none',
        fontSize: '1.1rem',
        transition: 'transform 0.2s'
      }}>
        <i className="fas fa-rocket"></i> Launch Experience
      </Link>
    </div>
  );
}