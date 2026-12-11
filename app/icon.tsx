import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';
export const dynamic = 'force-static';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '3px solid #BF0707',
          color: '#BF0707',
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        NEI
      </div>
    ),
    size,
  );
}
