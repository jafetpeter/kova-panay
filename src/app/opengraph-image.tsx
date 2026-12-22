import { ImageResponse } from 'next/og';

export const alt = 'KOVA Panay — Modern Car Rental in Iloilo, Capiz & Aklan';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          backgroundColor: '#EAE6DE',
          color: '#151513',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid rgba(21,21,19,0.14)',
            paddingBottom: '24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '36px',
              fontWeight: 700,
              letterSpacing: '0.16em',
            }}
          >
            <span>KOVA</span>
            <span style={{ color: '#C84B24' }}>.</span>
          </div>
          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#C84B24',
            }}
          >
            WESTERN VISAYAS · PHP
          </div>
        </div>

        {/* Center Editorial Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              color: '#5C5951',
            }}
          >
            PANAY ISLAND CAR RENTAL
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '96px',
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: '-0.04em',
            }}
          >
            <span>DRIVE PANAY</span>
            <span style={{ color: '#C84B24' }}>ON YOUR TERMS.</span>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid rgba(21,21,19,0.14)',
            paddingTop: '24px',
            fontSize: '22px',
            fontWeight: 600,
            color: '#5C5951',
          }}
        >
          <span>Iloilo · Roxas City · Capiz · Kalibo · Caticlan</span>
          <span style={{ color: '#151513' }}>6 Curated Vehicles · From ₱1,950/day</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
