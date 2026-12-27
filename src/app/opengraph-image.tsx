import { readFileSync } from 'fs';
import { join } from 'path';
import { ImageResponse } from 'next/og';
import { PROFILE } from './props';

export const alt = `${PROFILE.name}, AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const photo = `data:image/jpeg;base64,${readFileSync(
  join(process.cwd(), 'public/profile_photo.jpg')
).toString('base64')}`;

// Social preview card, laid out and coloured like the hero (--band and --on-band in global.css).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: 'rgb(17, 17, 17)',
          backgroundColor: 'rgb(243, 243, 243)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: 72 }}>
          <div style={{ fontSize: 80 }}>{PROFILE.name}</div>
          <div style={{ fontSize: 52, marginTop: 8 }}>AI Engineer</div>
          <div style={{ fontSize: 30, marginTop: 32, opacity: 0.75 }}>Agentic AI and AI safety</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={photo} width={440} height={630} style={{ objectFit: 'cover' }} />
      </div>
    ),
    size
  );
}
