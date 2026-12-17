import React from "react";
import {
  AbsoluteFill,
  Series,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";

const CORAL = "#FF6B35";
const GOLD = "#FFD166";
const INK = "#FFFFFF";
const INK2 = "#B8B5C4";
const BG = "#07060B";
const SANS = '"Inter", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

type Slide = {
  kind: "hook" | "tool" | "cta";
  n?: number;
  tag?: string;
  headline?: string;
  emphasis?: string;
  body?: string;
  important?: boolean;
};

export type ReelProps = { slides: Slide[]; handle?: string };

const ProgressBar: React.FC<{ index: number; total: number; durationInFrames: number }> = ({
  index,
  total,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  return (
    <div style={{ position: "absolute", top: 64, left: 60, right: 60, display: "flex", gap: 10, zIndex: 10 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 6,
            borderRadius: 99,
            background: "rgba(255,255,255,0.18)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: i < index ? "100%" : i === index ? `${progress * 100}%` : "0%",
              background: `linear-gradient(90deg, ${CORAL}, ${GOLD})`,
              boxShadow: `0 0 12px ${CORAL}AA`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

const Word: React.FC<{ delay: number; color?: string; children: React.ReactNode }> = ({
  delay,
  color = INK,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.6 },
  });
  return (
    <span
      style={{
        display: "inline-block",
        color,
        opacity: s,
        transform: `translateY(${interpolate(s, [0, 1], [34, 0])}px) scale(${interpolate(s, [0, 1], [0.85, 1])})`,
      }}
    >
      {children}
    </span>
  );
};

const Chrome: React.FC<{
  handle: string;
  accent?: string;
  index: number;
  total: number;
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ handle, accent = CORAL, index, total, durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 28) * 60;
  const driftY = Math.cos(frame / 36) * 50;
  const fadeOut = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: BG,
        fontFamily: SANS,
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}38 0%, transparent 68%)`,
          top: 260 + driftY,
          left: 150 + driftX,
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GOLD}22 0%, transparent 70%)`,
          bottom: 120 - driftY,
          right: -120 - driftX,
          filter: "blur(70px)",
        }}
      />

      <ProgressBar index={index} total={total} durationInFrames={durationInFrames} />

      {children}

      <div
        style={{
          position: "absolute",
          bottom: 92,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 26px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
            color: INK2,
            fontFamily: MONO,
            fontSize: 28,
            letterSpacing: 2,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: accent,
              boxShadow: `0 0 12px ${accent}`,
            }}
          />
          {handle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const HookScene: React.FC<{
  s: Slide;
  handle: string;
  index: number;
  total: number;
  durationInFrames: number;
}> = ({ s, handle, index, total, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = (s.headline || s.emphasis || "Your hook here").split(" ");
  const tagSpring = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.04]);

  return (
    <Chrome handle={handle} accent={CORAL} index={index} total={total} durationInFrames={durationInFrames}>
      <div style={{ transform: `scale(${zoom})`, width: "100%", height: "100%" }}>
        {s.tag ? (
          <div
            style={{
              position: "absolute",
              top: 520,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: tagSpring,
              transform: `translateY(${interpolate(tagSpring, [0, 1], [-16, 0])}px)`,
            }}
          >
            <span
              style={{
                padding: "12px 28px",
                borderRadius: 999,
                background: `${CORAL}22`,
                border: `1.5px solid ${CORAL}`,
                color: CORAL,
                fontFamily: MONO,
                fontWeight: 800,
                letterSpacing: 4,
                fontSize: 28,
                boxShadow: `0 0 28px ${CORAL}44`,
              }}
            >
              {s.tag}
            </span>
          </div>
        ) : null}

        <div
          style={{
            position: "absolute",
            top: 660,
            left: 64,
            right: 64,
            textAlign: "center",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px 20px",
            fontWeight: 900,
            fontSize: 96,
            letterSpacing: -2,
            lineHeight: 1.08,
            textShadow: "0 10px 40px rgba(0,0,0,0.7)",
          }}
        >
          {words.map((w, i) => (
            <Word
              key={i}
              delay={4 + i * 3}
              color={i === words.length - 1 ? GOLD : INK}
            >
              {w}
            </Word>
          ))}
        </div>
      </div>
    </Chrome>
  );
};

const ToolScene: React.FC<{
  s: Slide;
  handle: string;
  index: number;
  total: number;
  durationInFrames: number;
}> = ({ s, handle, index, total, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const A = s.important ? GOLD : CORAL;
  const pop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });

  return (
    <Chrome handle={handle} accent={A} index={index} total={total} durationInFrames={durationInFrames}>
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 84,
          right: 84,
          transform: `translateY(${interpolate(pop, [0, 1], [60, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
          opacity: pop,
        }}
      >
        {s.important ? (
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <span
              style={{
                background: `linear-gradient(90deg, ${GOLD}, ${CORAL})`,
                color: "#140D04",
                fontWeight: 900,
                fontSize: 30,
                padding: "12px 30px",
                borderRadius: 999,
                letterSpacing: 2,
                boxShadow: `0 0 36px ${GOLD}66`,
              }}
            >
              ★ MOST IMPORTANT
            </span>
          </div>
        ) : null}

        <div
          style={{
            background: "rgba(18, 16, 26, 0.78)",
            backdropFilter: "blur(24px)",
            border: `2px solid ${A}88`,
            borderRadius: 36,
            padding: "56px 52px",
            boxShadow: `0 24px 80px rgba(0,0,0,0.6), 0 0 60px ${A}22`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 26,
                background: `linear-gradient(135deg, ${A}44, ${A}11)`,
                border: `2.5px solid ${A}`,
                color: A,
                fontWeight: 900,
                fontSize: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "0 0 auto",
                boxShadow: `0 0 28px ${A}33`,
              }}
            >
              {s.n ?? index}
            </div>
            <div style={{ color: INK, fontWeight: 900, fontSize: 52, lineHeight: 1.12 }}>
              {s.headline}
              {s.emphasis ? <span style={{ color: A }}> {s.emphasis}</span> : null}
            </div>
          </div>

          {s.body ? (
            <div
              style={{
                color: INK2,
                fontSize: 36,
                marginTop: 34,
                lineHeight: 1.45,
                paddingTop: 28,
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {s.body}
            </div>
          ) : null}
        </div>
      </div>
    </Chrome>
  );
};

const CtaScene: React.FC<{
  s: Slide;
  handle: string;
  index: number;
  total: number;
  durationInFrames: number;
}> = ({ s, handle, index, total, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kw = (s.emphasis || "AUTOMATE").toUpperCase();
  const chars = Math.floor(
    interpolate(frame, [12, 12 + kw.length * 4], [0, kw.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typed = kw.slice(0, chars);
  const pulse = 1 + Math.sin(frame / 6) * 0.04;
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <Chrome handle={handle} accent={CORAL} index={index} total={total} durationInFrames={durationInFrames}>
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 60,
          right: 60,
          textAlign: "center",
          transform: `scale(${pop})`,
        }}
      >
        <div style={{ fontWeight: 900, fontSize: 82, color: INK, lineHeight: 1.15 }}>
          Comment <span style={{ color: GOLD }}>"{kw}"</span>
        </div>
        <div style={{ color: INK2, fontSize: 38, marginTop: 22 }}>
          {s.body || "and I'll DM you the setup"}
        </div>

        <div
          style={{
            marginTop: 64,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "space-between",
            minWidth: 560,
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(18px)",
            border: `2.5px solid ${CORAL}`,
            borderRadius: 999,
            padding: "18px 22px 18px 40px",
            boxShadow: `0 0 50px ${CORAL}38`,
          }}
        >
          <span
            style={{
              color: INK,
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 40,
              letterSpacing: 2,
            }}
          >
            {typed}
            <span style={{ opacity: frame % 16 < 8 ? 1 : 0, color: GOLD }}>|</span>
          </span>
          <span
            style={{
              background: `linear-gradient(90deg, ${CORAL}, ${GOLD})`,
              color: "#140D04",
              fontWeight: 900,
              fontSize: 32,
              padding: "14px 34px",
              borderRadius: 999,
              transform: `scale(${pulse})`,
            }}
          >
            Post
          </span>
        </div>
      </div>
    </Chrome>
  );
};

export const Reel: React.FC<ReelProps> = ({ slides = [], handle = "@yourbusiness" }) => {
  const { fps } = useVideoConfig();
  const per = Math.round(3.4 * fps);
  const total = slides.length;

  return (
    <AbsoluteFill style={{ background: BG }}>
      <Series>
        {slides.map((s, i) => (
          <Series.Sequence key={i} durationInFrames={per}>
            {s.kind === "hook" ? (
              <HookScene s={s} handle={handle} index={i} total={total} durationInFrames={per} />
            ) : s.kind === "cta" ? (
              <CtaScene s={s} handle={handle} index={i} total={total} durationInFrames={per} />
            ) : (
              <ToolScene s={s} handle={handle} index={i} total={total} durationInFrames={per} />
            )}
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};