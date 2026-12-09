import React from 'react';
import { COLORS } from '../../theme/tokens';

const SKIN = '#f2c7a5';
const HAIR = '#e9c27a';
const HAIR_SHADE = '#c9994d';
const GLASSES = '#23262f';
const BLOUSE = '#e6cfae';
const BLOUSE_SHADE = '#c9ac85';
const SKIRT = '#2f3542';
const SHOES = '#1f2229';
const POINTER = '#6b4a2b';
const LIPS = '#c23b4a';
const BELT = '#8a6a46';

// Animations live in one <style> block; class names are prefixed so they can't clash
const ANIMATIONS = `
  .dasha-float { animation: dasha-float 4s ease-in-out infinite; }
  .dasha-eye { transform-box: fill-box; transform-origin: center; animation: dasha-blink 5s infinite; }
  .dasha-glint { animation: dasha-glint 6s ease-in-out infinite; }
  .dasha-mouth-talking { transform-box: fill-box; transform-origin: center; animation: dasha-talk 0.35s ease-in-out infinite; }
  @keyframes dasha-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
  @keyframes dasha-blink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.12); } }
  @keyframes dasha-glint { 0%, 70%, 100% { opacity: 0; } 80% { opacity: 0.9; } }
  @keyframes dasha-talk { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
  @media (prefers-reduced-motion: reduce) {
    .dasha-float, .dasha-eye, .dasha-glint, .dasha-mouth-talking { animation: none; }
  }
`;

interface DashaAvatarProps {
  // Portrait: width and height. Full body: height (width is about half of it).
  size?: number;
  // Mouth moves while she is writing an answer
  talking?: boolean;
  // Whole figure instead of a round head-and-shoulders icon; only readable from ~200px tall
  fullBody?: boolean;
}

// Long wavy blond hair behind the head, drawn first so the face sits on top of it.
// It runs below the 120×120 head box on purpose: in the full body it falls past the shoulders.
const HairBack: React.FC = () => (
  <g>
    <path
      d="M31 56C28 26 48 15 60 15s32 11 29 41q1 28 8 48q5 16-3 30q-7-9-13-6l-5-43H44l-5 43q-6-3-13 6q-8-14-3-30q7-20 8-48z"
      fill={HAIR}
    />
    <path
      d="M30 80q-3 25 2 50M90 80q3 25-2 50"
      stroke={HAIR_SHADE}
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
    />
  </g>
);

// Head in a 120×120 box with the face centred at (60, 57); shared by both versions
const Head: React.FC<{ talking: boolean }> = ({ talking }) => (
  <g>
    {/* Face */}
    <ellipse cx="60" cy="57" rx="22" ry="26" fill={SKIN} />
    <circle cx="45" cy="66" r="4" fill="#f0a39a" opacity="0.35" />
    <circle cx="75" cy="66" r="4" fill="#f0a39a" opacity="0.35" />

    {/* Side-swept fringe with one darker strand for depth */}
    <path d="M36 50c2-17 14-25 28-24 10 1 18 7 20 18-9-7-22-9-34-4-6 3-11 7-14 10z" fill={HAIR} />
    <path d="M44 38c8-5 20-6 30-1" stroke={HAIR_SHADE} strokeWidth="1.6" fill="none" />

    {/* Eyes and eyebrows */}
    <ellipse className="dasha-eye" cx="50" cy="58" rx="2.6" ry="3.2" fill="#2a1d17" />
    <ellipse className="dasha-eye" cx="70" cy="58" rx="2.6" ry="3.2" fill="#2a1d17" />
    {/* Lashes at the outer corners */}
    <path
      d="M47.5 55.5l-2.5-2M72.5 55.5l2.5-2"
      stroke="#2a1d17"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M45 50.5q5-3 10 0M65 50.5q5-3 10 0"
      stroke={HAIR_SHADE}
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
    />

    {/* Round glasses */}
    <circle
      cx="50"
      cy="58"
      r="8.5"
      fill="rgba(255,255,255,0.18)"
      stroke={GLASSES}
      strokeWidth="2.4"
    />
    <circle
      cx="70"
      cy="58"
      r="8.5"
      fill="rgba(255,255,255,0.18)"
      stroke={GLASSES}
      strokeWidth="2.4"
    />
    <path d="M58.5 57.5q1.5-2 3 0" stroke={GLASSES} strokeWidth="2.2" fill="none" />
    <path d="M41.5 56.5l-5-2M78.5 56.5l5-2" stroke={GLASSES} strokeWidth="2" />
    <path
      className="dasha-glint"
      d="M44 54l4-3M64 54l4-3"
      stroke="#ffffff"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Red lips: a closed smile, or an open mouth while talking */}
    {talking ? (
      <ellipse className="dasha-mouth-talking" cx="60" cy="72" rx="4" ry="3" fill={LIPS} />
    ) : (
      <path d="M54 70.5q3-2 6-.5q3-1.5 6 .5q-2.5 4.5-6 4.5t-6-4.5z" fill={LIPS} />
    )}
  </g>
);

// Round icon for small places: sidebar, chat bubbles, the corner widget
const Portrait: React.FC<{ size: number; talking: boolean }> = ({ size, talking }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    role="img"
    aria-label="Dasha"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <style>{ANIMATIONS}</style>
    <circle cx="60" cy="60" r="60" fill={COLORS.accentSoft} />

    <g className="dasha-float">
      {/* Hair goes behind the blouse, so it looks like it falls onto the shoulders */}
      <HairBack />

      {/* Beige blouse with a small V-neck */}
      <path d="M22 120c2-22 18-33 38-33s36 11 38 33z" fill={BLOUSE} />
      <rect x="53" y="76" width="14" height="14" rx="6" fill={SKIN} />
      <path d="M53 87l7 10 7-10z" fill={SKIN} />
      <path d="M53 87l7 10 7-10" stroke={BLOUSE_SHADE} strokeWidth="1.4" fill="none" />

      <Head talking={talking} />
    </g>
  </svg>
);

// Head placement in the full body: the 120×120 head box shrunk to half and centred on top
const HEAD_TRANSFORM = 'translate(30 -2) scale(0.5)';

// Standing figure: fitted beige blouse, belted pencil skirt, stilettos and a pointer in her hand
const FullBody: React.FC<{ size: number; talking: boolean }> = ({ size, talking }) => (
  <svg
    width={size * (120 / 260)}
    height={size}
    viewBox="0 0 120 260"
    role="img"
    aria-label="Dasha"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <style>{ANIMATIONS}</style>

    {/* Soft shadow on the floor */}
    <ellipse cx="60" cy="253" rx="26" ry="3.5" fill={COLORS.accentSoft} />

    <g className="dasha-float">
      <g transform={HEAD_TRANSFORM}>
        <HairBack />
      </g>

      {/* Long legs and stilettos, under the skirt */}
      <path d="M50 176l-1.5 64h4.5l3-64z" fill={SKIN} />
      <path d="M64 176l3 64h4.5l-1.5-64z" fill={SKIN} />
      <path d="M46 240h8l2 4h-11zM66 240h8l2 4h-11z" fill={SHOES} />
      <path d="M46 244l-.5 6M75 244l.5 6" stroke={SHOES} strokeWidth="1.4" strokeLinecap="round" />

      {/* Fitted pencil skirt: follows the hips, narrows towards the knee, small front slit */}
      <path d="M48 84h24q7 8 8 20q0 22-5 74H45q-5-52-5-74q1-12 8-20z" fill={SKIRT} />
      <path d="M53 164l1 14" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1" />

      {/* Left arm relaxed along the body; the right arm is bent to hold the pointer */}
      <path d="M43 52q-6 2-7 12l-2 38 5 1 5-36z" fill={BLOUSE} />
      <circle cx="36.5" cy="105" r="3.6" fill={SKIN} />
      <path d="M77 52q6 2 7 12l2 18q0 5-5 4l-3-18z" fill={BLOUSE} />
      <path d="M83 82l9-6" stroke={BLOUSE} strokeWidth="5.5" strokeLinecap="round" />

      {/* Pointer: a thin stick with a light tip, from her hand up to the right */}
      <path d="M93 78L116 22" stroke={POINTER} strokeWidth="2" strokeLinecap="round" />
      <path d="M113.6 28L116 22" stroke="#f4efe6" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="94.5" cy="75" r="3.6" fill={SKIN} />

      {/* Neck and the close-fitting blouse: narrow waist, tucked into the skirt */}
      <rect x="55.5" y="36" width="9" height="12" rx="4" fill={SKIN} />
      <path
        d="M42 54q1-6 12-8h12q11 2 12 8q1 9-3 15q-3 5-3 16H48q0-11-3-16q-4-6-3-15z"
        fill={BLOUSE}
      />
      <path d="M55 46l5 8 5-8z" fill={SKIN} />
      <path d="M55 46l5 8 5-8" stroke={BLOUSE_SHADE} strokeWidth="1.1" fill="none" />
      {/* Buttons and soft folds, so the blouse doesn't look flat */}
      <circle cx="60" cy="60" r="0.9" fill={BLOUSE_SHADE} />
      <circle cx="60" cy="68" r="0.9" fill={BLOUSE_SHADE} />
      <circle cx="60" cy="76" r="0.9" fill={BLOUSE_SHADE} />
      <path
        d="M49 68q2 7 1 15M71 68q-2 7-1 15"
        stroke={BLOUSE_SHADE}
        strokeWidth="0.9"
        fill="none"
      />

      {/* Thin belt with a small gold buckle marks the waist */}
      <rect x="47.5" y="83" width="25" height="3" rx="1" fill={BELT} />
      <rect
        x="58"
        y="82.6"
        width="4"
        height="3.8"
        rx="0.8"
        fill="none"
        stroke="#d9b35c"
        strokeWidth="0.9"
      />

      <g transform={HEAD_TRANSFORM}>
        <Head talking={talking} />
      </g>
    </g>
  </svg>
);

// Dasha: an original illustration, a smart blond woman with round glasses
export const DashaAvatar: React.FC<DashaAvatarProps> = ({
  size = 64,
  talking = false,
  fullBody = false,
}) =>
  fullBody ? (
    <FullBody size={size} talking={talking} />
  ) : (
    <Portrait size={size} talking={talking} />
  );
