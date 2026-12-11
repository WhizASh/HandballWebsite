'use client';

import { useState } from 'react';
import './StandballCourtMotion.css';

type PhaseId = 'setup' | 'attack' | 'defense' | 'switch' | 'referee';

interface MatchPhase {
  id: PhaseId;
  num: string;
  label: string;
  courtBadge: string;
  summary: string;
  tags: readonly [string, string];
  svgAria: string;
}

const PHASES: readonly MatchPhase[] = [
  {
    id: 'setup',
    num: '01',
    label: 'Court setup',
    courtBadge: 'Hands-only alignment',
    summary:
      'Two teams face head-to-head on a marked court, playing hands-only without gear.',
    tags: ['Play: Hands only', 'Setup: Head-to-head'],
    svgAria:
      'Tactical court diagram showing Team A and Team B aligned head-to-head across the center line for hands-only Standball play.',
  },
  {
    id: 'attack',
    num: '02',
    label: 'Precision attack',
    courtBadge: 'Controlled hand throw',
    summary:
      'Attackers execute controlled hand throws aimed into regulated target zones.',
    tags: ['Principle: Control over power', 'Aim: Target zones'],
    svgAria:
      'Tactical court diagram showing a controlled saffron hand throw arcing from Team A into Team B regulated target zone.',
  },
  {
    id: 'defense',
    num: '03',
    label: 'Reactive defense',
    courtBadge: 'Anticipation and spacing',
    summary:
      'Defenders read release cues to intercept or evade throws while holding spacing.',
    tags: ['Focus: Anticipation', 'Discipline: Team coordination'],
    svgAria:
      'Tactical court diagram showing Team B defenders reading an incoming throw to intercept or evade while holding formation.',
  },
  {
    id: 'switch',
    num: '04',
    label: 'Phase switch',
    courtBadge: 'Continuous alternation',
    summary:
      'Possession flips continuously between attack and defense so everyone plays both.',
    tags: ['Flow: Continuous switch', 'Role: Offense and defense'],
    svgAria:
      'Tactical court diagram showing opposing phase-reversal arcs across the center line as Team A shifts to defense and Team B steps into attack.',
  },
  {
    id: 'referee',
    num: '05',
    label: 'Referee control',
    courtBadge: 'Final authority',
    summary:
      'The referee enforces target zones, safety lines, and penalties with final say.',
    tags: ['Authority: Final decisions', 'Standard: Immediate penalties'],
    svgAria:
      'Tactical court diagram showing the sideline referee governing target zones, safety boundaries, and disciplined team stances.',
  },
] as const;

export default function StandballCourtMotion() {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  const current = PHASES[activePhase];

  return (
    <div className="wrap grid grid--middle court-play">
      <div className="span-5 court-play__copy">
        <div className="section-head court-play__head">
          <h2 id="play-h">How a Standball match plays</h2>
          <p className="court-play__intro">
            Two teams face off hands-only across a marked court, switching
            between precision throws and reactive defense under referee control.
          </p>
        </div>

        <div
          className="phase-tabs"
          role="group"
          aria-label="Match phases"
        >
          {PHASES.map((phase, idx) => {
            const isActive = activePhase === idx;
            return (
              <button
                key={phase.id}
                type="button"
                className={`phase-tab${isActive ? ' phase-tab--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setActivePhase(idx)}
              >
                <span className="phase-tab__num" aria-hidden="true">
                  {phase.num}
                </span>
                <span className="phase-tab__label">{phase.label}</span>
              </button>
            );
          })}
        </div>

        <div className="phase-detail" aria-live="polite" aria-atomic="true">
          <p className="phase-detail__text">{current.summary}</p>
          <ul className="phase-detail__tags" role="list">
            {current.tags.map((tag) => (
              <li key={tag} className="phase-detail__tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="span-6 start-7 court-play__stage">
        <div
          className="court-stage"
          data-visual="court-motion"
          data-m-loop=""
          data-phase={current.id}
          data-paused={paused ? 'true' : undefined}
        >
          <button
            type="button"
            className="loop-pause court-stage__pause"
            aria-label="Pause court animation"
            aria-pressed={paused}
            onClick={() => setPaused((prev) => !prev)}
          >
            {paused ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="14"
                height="14"
              >
                <path d="M4.5 2.75L13 8l-8.5 5.25V2.75z" fill="currentColor" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="14"
                height="14"
              >
                <rect x="3.5" y="2.75" width="3.2" height="10.5" rx="0.8" fill="currentColor" />
                <rect x="9.3" y="2.75" width="3.2" height="10.5" rx="0.8" fill="currentColor" />
              </svg>
            )}
          </button>

          <svg
            className="court-svg"
            viewBox="0 0 800 500"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={current.svgAria}
          >
            <title>{current.svgAria}</title>
            <defs>
              <pattern
                id="sb-court-grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#3d548c"
                  strokeWidth="0.8"
                  strokeOpacity="0.32"
                />
              </pattern>

              <pattern
                id="sb-zone-hatch"
                width="12"
                height="12"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="12"
                  stroke="#d9532f"
                  strokeWidth="1.5"
                  strokeOpacity="0.32"
                />
              </pattern>

              <radialGradient id="sb-ball-grad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffd089" />
                <stop offset="55%" stopColor="#f7941d" />
                <stop offset="100%" stopColor="#d9532f" />
              </radialGradient>

              <linearGradient id="sb-attack-arc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffd089" stopOpacity="0.25" />
                <stop offset="55%" stopColor="#f7941d" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#ffd089" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="sb-teal-shield" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#55c4b0" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#2c8c7c" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Outer court slate surround */}
            <rect width="800" height="500" fill="#111c36" />
            <rect
              x="20"
              y="20"
              width="760"
              height="460"
              rx="14"
              fill="#182546"
              stroke="#3d548c"
              strokeWidth="1"
              strokeOpacity="0.55"
            />

            {/* Top tactical header bar inside SVG (kept clear of top-right pause button) */}
            <g className="court-hud">
              <circle cx="64" cy="43" r="5" fill="#f7941d" />
              <text
                x="76"
                y="48"
                fill="#ffffff"
                fontSize="14"
                fontWeight="600"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                Team A
              </text>

              <rect
                x="286"
                y="29"
                width="228"
                height="26"
                rx="13"
                fill="#111c36"
                stroke="#3d548c"
                strokeWidth="1"
              />
              <text
                x="400"
                y="47"
                textAnchor="middle"
                fill="#e8edf5"
                fontSize="13"
                fontWeight="500"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                {current.courtBadge}
              </text>

              <circle cx="634" cy="43" r="5" fill="#55c4b0" />
              <text
                x="646"
                y="48"
                fill="#ffffff"
                fontSize="14"
                fontWeight="600"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                Team B
              </text>
            </g>

            {/* Playing court surface */}
            <g className="court-surface">
              <rect
                x="56"
                y="68"
                width="688"
                height="356"
                rx="6"
                fill="#1f2b4d"
              />
              {/* Mid tactical lane */}
              <rect
                x="56"
                y="130"
                width="688"
                height="232"
                fill="#2a3c6b"
                fillOpacity="0.52"
              />
              {/* Tactical grid overlay */}
              <rect
                x="56"
                y="68"
                width="688"
                height="356"
                rx="6"
                fill="url(#sb-court-grid)"
              />

              {/* Left Regulated Target Zone (base) */}
              <rect
                x="56"
                y="130"
                width="112"
                height="232"
                fill="#182546"
                fillOpacity="0.45"
                stroke="#9db0d6"
                strokeWidth="1.5"
                strokeDasharray="6 5"
                strokeOpacity="0.65"
              />
              {/* Right Regulated Target Zone (base) */}
              <rect
                x="632"
                y="130"
                width="112"
                height="232"
                fill="#182546"
                fillOpacity="0.45"
                stroke="#9db0d6"
                strokeWidth="1.5"
                strokeDasharray="6 5"
                strokeOpacity="0.65"
              />

              {/* Chalk court perimeter */}
              <rect
                x="56"
                y="68"
                width="688"
                height="356"
                rx="6"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeOpacity="0.92"
              />

              {/* Center line and center circle */}
              <line
                x1="400"
                y1="68"
                x2="400"
                y2="424"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeOpacity="0.92"
              />
              <circle
                cx="400"
                cy="246"
                r="46"
                fill="#1f2b4d"
                fillOpacity="0.45"
                stroke="#e8edf5"
                strokeWidth="2"
                strokeOpacity="0.85"
              />
              <circle cx="400" cy="246" r="4" fill="#ffffff" />

              {/* Inner sideline reference ticks */}
              <g stroke="#e8edf5" strokeWidth="1.5" strokeOpacity="0.45">
                <line x1="228" y1="68" x2="228" y2="78" />
                <line x1="228" y1="414" x2="228" y2="424" />
                <line x1="572" y1="68" x2="572" y2="78" />
                <line x1="572" y1="414" x2="572" y2="424" />
              </g>

              {/* Permanent court zone markings */}
              <text
                x="112"
                y="118"
                textAnchor="middle"
                fill="#9db0d6"
                fontSize="13"
                fontWeight="500"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                Target zone
              </text>
              <text
                x="688"
                y="118"
                textAnchor="middle"
                fill="#9db0d6"
                fontSize="13"
                fontWeight="500"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                Target zone
              </text>
              <text
                x="400"
                y="412"
                textAnchor="middle"
                fill="#e8edf5"
                fillOpacity="0.72"
                fontSize="13"
                fontWeight="500"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                Center line
              </text>
            </g>

            {/* Sideline Referee Station (always anchored on bottom apron) */}
            <g className="court-ref-base">
              <rect
                x="336"
                y="438"
                width="128"
                height="30"
                rx="15"
                fill="#111c36"
                stroke={current.id === 'referee' ? '#f2b84b' : '#3d548c'}
                strokeWidth={current.id === 'referee' ? '1.8' : '1.2'}
              />
              <circle
                cx="355"
                cy="453"
                r="6"
                fill={current.id === 'referee' ? '#f2b84b' : '#9db0d6'}
              />
              <text
                x="369"
                y="458"
                fill={current.id === 'referee' ? '#ffd089' : '#e8edf5'}
                fontSize="13"
                fontWeight="600"
                fontFamily="var(--font-text, system-ui, sans-serif)"
              >
                Referee
              </text>
            </g>

            {/* ================================================================
                PHASE 01: COURT SETUP
               ================================================================ */}
            {current.id === 'setup' && (
              <g key="setup" className="phase-layer phase-layer--setup">
                {/* Corner boundary alignment brackets */}
                <g className="setup-corners" stroke="#ffd089" strokeWidth="3" fill="none" strokeLinecap="round">
                  <path d="M 56 90 L 56 68 L 78 68" />
                  <path d="M 722 68 L 744 68 L 744 90" />
                  <path d="M 56 402 L 56 424 L 78 424" />
                  <path d="M 722 424 L 744 424 L 744 402" />
                </g>

                {/* Head-to-head facing sightlines across center circle */}
                <g className="setup-facing">
                  <path
                    d="M 326 246 L 352 246 M 344 238 L 352 246 L 344 254"
                    fill="none"
                    stroke="#f7941d"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 474 246 L 448 246 M 456 238 L 448 246 L 456 254"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Symmetric formation guide lines */}
                <path
                  d="M 212 162 L 284 212 L 284 280 L 212 330 Z"
                  fill="#f7941d"
                  fillOpacity="0.08"
                  stroke="#f7941d"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  strokeOpacity="0.45"
                />
                <path
                  d="M 588 162 L 516 212 L 516 280 L 588 330 Z"
                  fill="#2c8c7c"
                  fillOpacity="0.12"
                  stroke="#55c4b0"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  strokeOpacity="0.45"
                />

                {/* Team A symmetric athletes + pulsing readiness rings */}
                {[
                  { x: 212, y: 162 },
                  { x: 284, y: 212 },
                  { x: 284, y: 280 },
                  { x: 212, y: 330 },
                ].map((pos, i) => (
                  <g key={`sa-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle
                      className="setup-ring setup-ring--a"
                      cx="0"
                      cy="0"
                      r="20"
                      fill="none"
                      stroke="#f7941d"
                      strokeWidth="1.8"
                    />
                    <circle cx="0" cy="0" r="13" fill="#f7941d" stroke="#ffffff" strokeWidth="2.5" />
                    {/* Hands-ready open palm arc */}
                    <path
                      d="M 15 -7 A 16 16 0 0 1 15 7"
                      fill="none"
                      stroke="#ffd089"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Team B symmetric athletes + pulsing readiness rings */}
                {[
                  { x: 588, y: 162 },
                  { x: 516, y: 212 },
                  { x: 516, y: 280 },
                  { x: 588, y: 330 },
                ].map((pos, i) => (
                  <g key={`sb-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle
                      className="setup-ring setup-ring--b"
                      cx="0"
                      cy="0"
                      r="20"
                      fill="none"
                      stroke="#55c4b0"
                      strokeWidth="1.8"
                    />
                    <circle cx="0" cy="0" r="13" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.5" />
                    <path
                      d="M -15 -7 A 16 16 0 0 0 -15 7"
                      fill="none"
                      stroke="#55c4b0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Poised Standball in hand */}
                <g transform="translate(304, 212)">
                  <g className="setup-ball">
                    <circle cx="0" cy="0" r="13" fill="#ffd089" fillOpacity="0.28" />
                    <circle cx="0" cy="0" r="7.5" fill="url(#sb-ball-grad)" stroke="#ffffff" strokeWidth="1.5" />
                  </g>
                </g>
              </g>
            )}

            {/* ================================================================
                PHASE 02: PRECISION ATTACK
               ================================================================ */}
            {current.id === 'attack' && (
              <g key="attack" className="phase-layer phase-layer--attack">
                {/* Illuminated Right Regulated Target Zone */}
                <g className="attack-target-zone">
                  <rect
                    x="632"
                    y="130"
                    width="112"
                    height="232"
                    fill="#d9532f"
                    fillOpacity="0.26"
                  />
                  <rect
                    x="632"
                    y="130"
                    width="112"
                    height="232"
                    fill="url(#sb-zone-hatch)"
                  />
                  <rect
                    x="632"
                    y="130"
                    width="112"
                    height="232"
                    fill="none"
                    stroke="#d9532f"
                    strokeWidth="2.8"
                  />
                </g>

                {/* Target precision reticle at landing point (688, 242) */}
                <g transform="translate(688, 242)">
                  <circle
                    className="attack-impact-ring"
                    cx="0"
                    cy="0"
                    r="26"
                    fill="none"
                    stroke="#ffd089"
                    strokeWidth="2.4"
                  />
                  <circle cx="0" cy="0" r="16" fill="#d9532f" fillOpacity="0.32" stroke="#ffd089" strokeWidth="1.6" />
                  <line x1="-22" y1="0" x2="-10" y2="0" stroke="#ffffff" strokeWidth="1.6" />
                  <line x1="10" y1="0" x2="22" y2="0" stroke="#ffffff" strokeWidth="1.6" />
                  <line x1="0" y1="-22" x2="0" y2="-10" stroke="#ffffff" strokeWidth="1.6" />
                  <line x1="0" y1="10" x2="0" y2="22" stroke="#ffffff" strokeWidth="1.6" />
                </g>

                {/* Static dashed guide arc (always crisp at rest / reduced motion) */}
                <path
                  d="M 294 218 Q 492 98 688 242"
                  fill="none"
                  stroke="#ffd089"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeOpacity="0.45"
                />

                {/* Animated reveal trajectory arc */}
                <g className="attack-arc-sweep">
                  <path
                    d="M 294 218 Q 492 98 688 242"
                    fill="none"
                    stroke="url(#sb-attack-arc)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Team A supporting athletes */}
                {[
                  { x: 204, y: 158 },
                  { x: 266, y: 294 },
                  { x: 200, y: 334 },
                ].map((pos, i) => (
                  <g key={`aa-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle cx="0" cy="0" r="12.5" fill="#f7941d" stroke="#ffffff" strokeWidth="2.2" />
                  </g>
                ))}

                {/* Team A lead attacker (executes controlled step & follow-through) */}
                <g className="attack-thrower">
                  <circle cx="276" cy="218" r="21" fill="#f7941d" fillOpacity="0.2" />
                  <circle cx="276" cy="218" r="14" fill="#f7941d" stroke="#ffffff" strokeWidth="2.8" />
                  <path
                    d="M 292 208 A 18 18 0 0 1 292 228"
                    fill="none"
                    stroke="#ffd089"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </g>

                {/* Team B defenders holding court positions */}
                {[
                  { x: 526, y: 176 },
                  { x: 548, y: 268 },
                  { x: 598, y: 322 },
                  { x: 594, y: 152 },
                ].map((pos, i) => (
                  <g key={`ab-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle cx="0" cy="0" r="12.5" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.2" />
                  </g>
                ))}

                {/* Motion trail glow pulses + main saffron Standball */}
                <g className="attack-trail attack-trail--2">
                  <circle cx="0" cy="0" r="5.5" fill="#ffd089" fillOpacity="0.45" />
                </g>
                <g className="attack-trail attack-trail--1">
                  <circle cx="0" cy="0" r="7" fill="#ffd089" fillOpacity="0.7" />
                </g>
                <g className="attack-ball">
                  <circle cx="0" cy="0" r="14" fill="#ffd089" fillOpacity="0.32" />
                  <circle cx="0" cy="0" r="8.5" fill="url(#sb-ball-grad)" stroke="#ffffff" strokeWidth="1.8" />
                </g>
              </g>
            )}

            {/* ================================================================
                PHASE 03: REACTIVE DEFENSE
               ================================================================ */}
            {current.id === 'defense' && (
              <g key="defense" className="phase-layer phase-layer--defense">
                {/* Teal defensive zone overlay on Team B half */}
                <rect
                  x="400"
                  y="68"
                  width="344"
                  height="356"
                  fill="#2c8c7c"
                  fillOpacity="0.16"
                />

                {/* Incoming throw guide line */}
                <path
                  d="M 284 268 Q 422 204 548 238"
                  fill="none"
                  stroke="#f7941d"
                  strokeWidth="2.4"
                  strokeDasharray="6 5"
                  strokeOpacity="0.55"
                />

                {/* Animated defensive teal shield arc */}
                <g className="defense-shield">
                  <path
                    d="M 526 178 A 76 76 0 0 0 526 306"
                    fill="none"
                    stroke="url(#sb-teal-shield)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 512 192 A 64 64 0 0 0 512 292"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeOpacity="0.7"
                  />
                </g>

                {/* Intercept confirmation ring at (548, 238) */}
                <g transform="translate(548, 238)">
                  <circle
                    className="defense-intercept-ring"
                    cx="0"
                    cy="0"
                    r="24"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="2.5"
                  />
                </g>

                {/* Positional discipline linking lines */}
                <path
                  d="M 578 164 L 552 240 L 584 316 L 636 244 Z"
                  fill="none"
                  stroke="#55c4b0"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  strokeOpacity="0.5"
                />

                {/* Team A offensive formation */}
                {[
                  { x: 204, y: 170 },
                  { x: 274, y: 268 },
                  { x: 262, y: 198 },
                  { x: 206, y: 326 },
                ].map((pos, i) => (
                  <g key={`da-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle cx="0" cy="0" r="12.5" fill="#f7941d" stroke="#ffffff" strokeWidth="2.2" />
                  </g>
                ))}

                {/* Team B reactive defenders with synchronized evade/intercept transforms */}
                {/* Lead interceptor sliding into pocket */}
                <g className="defense-player defense-player--intercept">
                  <circle cx="562" cy="252" r="20" fill="#55c4b0" fillOpacity="0.22" />
                  <circle cx="562" cy="252" r="13.5" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.6" />
                  <path
                    d="M 546 243 A 17 17 0 0 0 546 261"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Flanking evade defender sliding laterally clear of throw lane */}
                <g className="defense-player defense-player--evade-top">
                  <circle cx="574" cy="176" r="13" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.4" />
                </g>
                <g className="defense-player defense-player--evade-bot">
                  <circle cx="578" cy="306" r="13" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.4" />
                </g>
                <g className="defense-player defense-player--anchor">
                  <circle cx="634" cy="242" r="13" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.4" />
                </g>

                {/* Incoming Standball */}
                <g className="defense-ball">
                  <circle cx="0" cy="0" r="13" fill="#ffd089" fillOpacity="0.28" />
                  <circle cx="0" cy="0" r="8" fill="url(#sb-ball-grad)" stroke="#ffffff" strokeWidth="1.6" />
                </g>
              </g>
            )}

            {/* ================================================================
                PHASE 04: PHASE SWITCH
               ================================================================ */}
            {current.id === 'switch' && (
              <g key="switch" className="phase-layer phase-layer--switch">
                {/* Role shift court tint: Left shifts to Defense (teal), Right shifts to Offense (saffron) */}
                <rect
                  x="56"
                  y="68"
                  width="344"
                  height="356"
                  fill="#2c8c7c"
                  fillOpacity="0.16"
                />
                <rect
                  x="400"
                  y="68"
                  width="344"
                  height="356"
                  fill="#f7941d"
                  fillOpacity="0.12"
                />

                {/* Court half role labels */}
                <rect x="148" y="378" width="128" height="26" rx="13" fill="#111c36" stroke="#55c4b0" strokeWidth="1.2" />
                <text
                  x="212"
                  y="396"
                  textAnchor="middle"
                  fill="#55c4b0"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-text, system-ui, sans-serif)"
                >
                  Defense stance
                </text>

                <rect x="524" y="378" width="128" height="26" rx="13" fill="#111c36" stroke="#f7941d" strokeWidth="1.2" />
                <text
                  x="588"
                  y="396"
                  textAnchor="middle"
                  fill="#ffd089"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-text, system-ui, sans-serif)"
                >
                  Offense push
                </text>

                {/* Dual opposing curved phase-reversal arcs across center line */}
                <g className="switch-arc switch-arc--top">
                  <path
                    d="M 520 176 Q 400 108 280 176"
                    fill="none"
                    stroke="#f7941d"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 294 162 L 278 177 L 299 180"
                    fill="none"
                    stroke="#ffd089"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                <g className="switch-arc switch-arc--bot">
                  <path
                    d="M 280 316 Q 400 384 520 316"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 506 330 L 522 315 L 501 312"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Rotating center transition indicator */}
                <g className="switch-center-ring">
                  <path
                    d="M 366 246 A 34 34 0 0 1 434 246"
                    fill="none"
                    stroke="#f7941d"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 434 246 A 34 34 0 0 1 366 246"
                    fill="none"
                    stroke="#55c4b0"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>

                {/* Team A dropping cleanly into defensive stance */}
                <g className="switch-team-a">
                  {[
                    { x: 256, y: 174 },
                    { x: 292, y: 246 },
                    { x: 256, y: 318 },
                    { x: 196, y: 246 },
                  ].map((pos, i) => (
                    <g key={`swa-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                      <circle cx="0" cy="0" r="13" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.4" />
                    </g>
                  ))}
                </g>

                {/* Team B stepping forward into active attack formation */}
                <g className="switch-team-b">
                  {[
                    { x: 548, y: 174 },
                    { x: 512, y: 246 },
                    { x: 548, y: 318 },
                    { x: 604, y: 246 },
                  ].map((pos, i) => (
                    <g key={`swb-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                      <circle cx="0" cy="0" r="13" fill="#f7941d" stroke="#ffffff" strokeWidth="2.4" />
                    </g>
                  ))}
                  {/* Ball transferred cleanly to Team B lead attacker */}
                  <g transform="translate(490, 246)">
                    <circle cx="0" cy="0" r="13" fill="#ffd089" fillOpacity="0.32" />
                    <circle cx="0" cy="0" r="8" fill="url(#sb-ball-grad)" stroke="#ffffff" strokeWidth="1.6" />
                  </g>
                </g>
              </g>
            )}

            {/* ================================================================
                PHASE 05: REFEREE CONTROL
               ================================================================ */}
            {current.id === 'referee' && (
              <g key="referee" className="phase-layer phase-layer--referee">
                {/* Authority sightline beams from sideline referee to target zones and center */}
                <g className="ref-beams" stroke="#f2b84b" strokeWidth="1.6" strokeDasharray="5 5">
                  <line x1="400" y1="436" x2="112" y2="246" />
                  <line x1="400" y1="436" x2="400" y2="68" />
                  <line x1="400" y1="436" x2="688" y2="246" />
                </g>

                {/* Strict regulated boundary and both target zones illuminated */}
                <g className="ref-boundaries">
                  <rect
                    x="56"
                    y="68"
                    width="688"
                    height="356"
                    rx="6"
                    fill="none"
                    stroke="#f2b84b"
                    strokeWidth="3.5"
                  />
                  <rect
                    x="56"
                    y="130"
                    width="112"
                    height="232"
                    fill="#d9532f"
                    fillOpacity="0.22"
                    stroke="#d9532f"
                    strokeWidth="2.8"
                  />
                  <rect
                    x="632"
                    y="130"
                    width="112"
                    height="232"
                    fill="#d9532f"
                    fillOpacity="0.22"
                    stroke="#d9532f"
                    strokeWidth="2.8"
                  />
                </g>

                {/* Concentric acoustic whistle waves radiating from Referee station */}
                <g transform="translate(400, 444)">
                  <circle
                    className="ref-wave ref-wave--1"
                    cx="0"
                    cy="0"
                    r="44"
                    fill="none"
                    stroke="#f2b84b"
                    strokeWidth="2.6"
                  />
                  <circle
                    className="ref-wave ref-wave--2"
                    cx="0"
                    cy="0"
                    r="86"
                    fill="none"
                    stroke="#ffd089"
                    strokeWidth="2"
                  />
                  <circle
                    className="ref-wave ref-wave--3"
                    cx="0"
                    cy="0"
                    r="130"
                    fill="none"
                    stroke="#f2b84b"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Poised, disciplined athletes locked in clean formation */}
                {[
                  { x: 214, y: 170 },
                  { x: 282, y: 218 },
                  { x: 282, y: 274 },
                  { x: 214, y: 322 },
                ].map((pos, i) => (
                  <g key={`ra-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle cx="0" cy="0" r="17" fill="none" stroke="#e8edf5" strokeWidth="1.4" strokeOpacity="0.55" />
                    <circle cx="0" cy="0" r="12.5" fill="#f7941d" stroke="#ffffff" strokeWidth="2.4" />
                  </g>
                ))}

                {[
                  { x: 586, y: 170 },
                  { x: 518, y: 218 },
                  { x: 518, y: 274 },
                  { x: 586, y: 322 },
                ].map((pos, i) => (
                  <g key={`rb-${i}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle cx="0" cy="0" r="17" fill="none" stroke="#e8edf5" strokeWidth="1.4" strokeOpacity="0.55" />
                    <circle cx="0" cy="0" r="12.5" fill="#2c8c7c" stroke="#ffffff" strokeWidth="2.4" />
                  </g>
                ))}

                {/* Center whistle authority crest */}
                <g transform="translate(400, 246)">
                  <g className="ref-crest">
                    <circle cx="0" cy="0" r="24" fill="#111c36" stroke="#f2b84b" strokeWidth="2.6" />
                    <path
                      d="M -9 -2 L 3 -2 C 7 -2 10 1 10 5 C 10 9 7 12 3 12 C -1 12 -4 9 -4 5 L -4 3 L -9 3 Z"
                      fill="#f2b84b"
                    />
                    <line x1="-2" y1="-10" x2="-2" y2="-6" stroke="#ffd089" strokeWidth="2" strokeLinecap="round" />
                    <line x1="6" y1="-9" x2="4" y2="-5" stroke="#ffd089" strokeWidth="2" strokeLinecap="round" />
                    <line x1="-9" y1="-8" x2="-6" y2="-5" stroke="#ffd089" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
