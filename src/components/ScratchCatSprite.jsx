import React from 'react';

export default function ScratchCatSprite({
  size = 54,
  facing = 'right',
  label = 'Sprite Kucing khas Scratch',
  style,
}) {
  const flip = facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)';
  return (
    <svg
      width={size}
      height={Math.round(size * 1.05)}
      viewBox="0 0 100 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      style={{
        display: 'inline-block',
        flexShrink: 0,
        transform: flip,
        transition: 'transform 0.12s ease',
        ...style,
      }}
    >
      {/* Ekor melengkung khas Scratch ke kiri-atas berujung putih */}
      <path
        d="M42 74 C29 77 15 74 12 63 C10 56 17 55 20 60 C23 66 29 68 41 66 Z"
        fill="#FFFFFF"
      />
      <path
        d="M42 74 C31 77 20 75 16 69 L21.5 67.5 L20.5 64 L24.5 64.5 C28 67.5 34 67.5 41 66 Z"
        fill="#FFAB19"
      />
      <path
        d="M42 74 C29 77 15 74 12 63 C10 56 17 55 20 60 C23 66 29 68 41 66 Z"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Kaki belakang kiri melangkah lebar ke belakang */}
      <path
        d="M44 74 C37 78 30 81 26 78 C21 75 18 81 24 85 C29 89 32 95 37 94 C41 93 40 87 38 84 C42 83 47 80 50 76 Z"
        fill="#FFAB19"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Kaki depan kanan melangkah lebar ke depan dengan telapak datar */}
      <path
        d="M48 73 C53 79 60 86 63 89 C69 89 74 92 71 95 C67 98 58 97 56 93 C53 89 47 83 42 76 Z"
        fill="#FFAB19"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Lengan depan kanan menekuk ke atas-depan */}
      <path
        d="M55 61 C59 64 62 67 65 65 C67 63 67 59 70 61 C73 63 72 69 66 71 C60 73 55 69 51 65"
        fill="#FFAB19"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Badan & perut putih melengkung ke kanan */}
      <path
        d="M42 56 C38 64 38 74 46 77 C54 79 62 74 62 65 C62 58 56 54 49 54 Z"
        fill="#FFAB19"
      />
      <path
        d="M55 57 C61 60 62 68 58 74 C53 77 48 75 48 69 C48 63 50 58 55 57 Z"
        fill="#FFFFFF"
      />
      <path
        d="M42 56 C38 64 38 74 46 77 C54 79 62 74 62 65 C62 58 56 54 49 54 Z"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Lengan belakang kiri menekuk siku ke belakang */}
      <path
        d="M42 58 C34 61 32 67 37 72 C39 74 44 74 45 71 C46 69 42 66 43 64"
        fill="#FFAB19"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Kepala oranye mulus (2 telinga runcing & pipi bulat kanan) */}
      <path
        d="M32 23
           L30 7
           L44 17
           Q52 15 58 17
           L67 6
           L69 22
           C76 28 79 34 83 37
           C86 41 81 51 70 55
           C57 60 40 58 31 50
           C24 44 25 31 32 23 Z"
        fill="#FFAB19"
      />

      {/* Moncong & pipi bawah putih khas yang membungkus hidung hingga rahang kanan */}
      <path
        d="M27 38
           C33 35 45 36 54 33
           C62 31 74 31 82 37
           C85 41 81 51 69 55
           C57 59 38 57 30 49
           C27 45 26 41 27 38 Z"
        fill="#FFFFFF"
      />

      {/* Garis luar kepala ditarik di atas fill oranye & putih */}
      <path
        d="M32 23
           L30 7
           L44 17
           Q52 15 58 17
           L67 6
           L69 22
           C76 28 79 34 83 37
           C86 41 81 51 70 55
           C57 60 40 58 31 50
           C24 44 25 31 32 23 Z"
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Dua mata oval vertikal menghadap 3/4 kanan dengan pupil bulat polos */}
      <ellipse
        cx="46"
        cy="30"
        rx="6.2"
        ry="9.2"
        transform="rotate(-12 46 30)"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <ellipse
        cx="65"
        cy="28.5"
        rx="5.5"
        ry="8.6"
        transform="rotate(-10 65 28.5)"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <circle cx="48.2" cy="31.5" r="2.3" fill="#0F172A" />
      <circle cx="66.2" cy="30.2" r="2.2" fill="#0F172A" />

      {/* Hidung oval/segitiga hitam tumpul */}
      <path d="M55 37.5 Q59 37 62 37.6 Q60.5 42 58.2 42 Q56 41.8 55 37.5 Z" fill="#0F172A" />

      {/* Mulut senyum terbuka lebar berwarna putih */}
      <path
        d="M47 44.5 Q58 45.2 69 43.2 C66.5 53 50.5 53.5 47 44.5 Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Tepat 2 kumis di kiri + 2 kumis di kanan */}
      <path
        d="M32 39.5 Q24 38 19 36.5 M31 44.5 Q24 44.8 18 45.5"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M78 39 Q85 37.5 91 35 M78 44 Q85 44.2 91 45"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
