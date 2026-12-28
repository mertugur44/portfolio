"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import type { SkillMapping } from "@/lib/data";
import {
  SkillBrandLogo,
  getSkillTokenTheme,
} from "@/components/sections/SkillTokens";

interface PhysicsBody {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number;
  omega: number;
}

interface OrbBounds {
  size: number;
  cx: number;
  cy: number;
  orbRadius: number;
  tokenRadius: number;
}

interface DragState {
  index: number;
  pointerId: number;
  offsetX: number;
  offsetY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  vx: number;
  vy: number;
}

const GOLDEN_ANGLE = 2.399963229728653;
const WALL_RESTITUTION = 0.86;
const BALL_RESTITUTION = 0.88;
const MAX_SPEED = 980;

const emptySubscribe = () => () => {};

function computeOrbBounds(size: number, skillCount: number): OrbBounds {
  const orbRadius = size * 0.432;
  // Geniş kürede rahat süzülme alanı bırakacak şekilde küre çapını otomatik ölçekle
  const areaScale = Math.sqrt(0.22 / Math.max(10, skillCount));
  const tokenRadius = Math.max(18, Math.min(31, orbRadius * areaScale));

  return {
    size,
    cx: size * 0.5,
    cy: size * 0.515,
    orbRadius,
    tokenRadius,
  };
}

function getZeroGConstellation(
  count: number,
  bounds: OrbBounds,
): Array<{ x: number; y: number; angle: number }> {
  const { cx, cy, orbRadius, tokenRadius } = bounds;
  const usableR = Math.max(tokenRadius + 8, orbRadius - tokenRadius - 14);
  const positions: Array<{ x: number; y: number; angle: number }> = [];

  for (let i = 0; i < count; i += 1) {
    const theta = i * GOLDEN_ANGLE + 0.4;
    const radialFraction = Math.sqrt((i + 0.5) / Math.max(1, count));
    const r = usableR * radialFraction * 0.86;

    positions.push({
      x: cx + Math.cos(theta) * r,
      y: cy + Math.sin(theta) * r,
      angle: (i % 2 === 0 ? 1 : -1) * (4 + (i % 4) * 3),
    });
  }

  return positions;
}

function createInitialBodies(
  skills: SkillMapping[],
  bounds: OrbBounds,
  calmMode: boolean,
): PhysicsBody[] {
  const positions = getZeroGConstellation(skills.length, bounds);
  const speedScale = calmMode ? 0.62 : 1;

  return skills.map((skill, index) => {
    const pos = positions[index] ?? { x: bounds.cx, y: bounds.cy, angle: 0 };
    const driftAngle = index * 1.85 + 0.55;
    const driftSpeed = (34 + (index % 5) * 7) * speedScale;

    return {
      id: skill.id,
      x: pos.x,
      y: pos.y,
      vx: Math.cos(driftAngle) * driftSpeed,
      vy: Math.sin(driftAngle) * driftSpeed,
      radius: bounds.tokenRadius,
      angle: pos.angle,
      omega: (index % 2 === 0 ? 1 : -1) * (0.14 + (index % 3) * 0.06) * speedScale,
    };
  });
}

function constrainBodyToOrb(body: PhysicsBody, bounds: OrbBounds) {
  const { cx, cy, orbRadius } = bounds;
  const maxDist = Math.max(8, orbRadius - body.radius - 5);
  const dx = body.x - cx;
  const dy = body.y - cy;
  const distSq = dx * dx + dy * dy;

  if (distSq > maxDist * maxDist) {
    const dist = Math.sqrt(distSq) || 0.001;
    const normalX = dx / dist;
    const normalY = dy / dist;

    body.x = cx + normalX * maxDist;
    body.y = cy + normalY * maxDist;

    const velAlongNormal = body.vx * normalX + body.vy * normalY;
    if (velAlongNormal > 0) {
      const tangentX = -normalY;
      const tangentY = normalX;
      const velAlongTangent = (body.vx * tangentX + body.vy * tangentY) * 0.99;
      const reflectedNormal = -velAlongNormal * WALL_RESTITUTION;

      body.vx = reflectedNormal * normalX + velAlongTangent * tangentX;
      body.vy = reflectedNormal * normalY + velAlongTangent * tangentY;
      body.omega = (velAlongTangent / Math.max(20, body.radius)) * 0.24;
    }
  }
}

interface SkillsBowlClientProps {
  heading: string;
  description: string;
  skills: SkillMapping[];
}

export function SkillsBowlClient({
  heading,
  description,
  skills,
}: SkillsBowlClientProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tokenRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const bodiesRef = useRef<PhysicsBody[]>([]);
  const boundsRef = useRef<OrbBounds>(computeOrbBounds(580, skills.length));
  const dragRef = useRef<DragState | null>(null);
  const isVisibleRef = useRef<boolean>(true);
  const calmModeRef = useRef<boolean>(false);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useReducedMotion();
  const calmMode = isMounted && Boolean(prefersReducedMotion);

  const [activeSkillId, setActiveSkillId] = useState<string>(
    skills[0]?.id ?? "",
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [tokenDiameter, setTokenDiameter] = useState<number>(56);

  const activeSkill =
    skills.find((skill) => skill.id === activeSkillId) ?? skills[0];
  const activeTheme = activeSkill
    ? getSkillTokenTheme(activeSkill.id)
    : getSkillTokenTheme("");

  useEffect(() => {
    calmModeRef.current = calmMode;
  }, [calmMode]);

  const syncDomPositions = useCallback(() => {
    const bodies = bodiesRef.current;
    for (let i = 0; i < bodies.length; i += 1) {
      const el = tokenRefs.current[i];
      const body = bodies[i];
      if (!el || !body) {
        continue;
      }
      const x = body.x - body.radius;
      const y = body.y - body.radius;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(1)}deg)`;
    }
  }, []);

  // Boyut ölçümü ve yerçekimsiz başlangıç dizilimi
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const applyMeasure = () => {
      const rect = stage.getBoundingClientRect();
      const size = Math.min(rect.width, rect.height);
      if (size <= 0) {
        return;
      }

      const nextBounds = computeOrbBounds(size, skills.length);
      const prevBounds = boundsRef.current;
      boundsRef.current = nextBounds;

      const nextDiameter = Math.round(nextBounds.tokenRadius * 2);
      setTokenDiameter((prev) => (prev === nextDiameter ? prev : nextDiameter));

      if (bodiesRef.current.length !== skills.length) {
        bodiesRef.current = createInitialBodies(
          skills,
          nextBounds,
          calmModeRef.current,
        );
      } else {
        const scale = prevBounds.size > 0 ? nextBounds.size / prevBounds.size : 1;
        for (const body of bodiesRef.current) {
          body.x *= scale;
          body.y *= scale;
          body.radius = nextBounds.tokenRadius;
          constrainBodyToOrb(body, nextBounds);
        }
      }

      syncDomPositions();
    };

    applyMeasure();
    const resizeObserver = new ResizeObserver(applyMeasure);
    resizeObserver.observe(stage);

    return () => resizeObserver.disconnect();
  }, [skills, syncDomPositions]);

  // Görünürlük takibi (geniş marjla ekrana yaklaşırken hemen uyanır, uzaklaşınca durur)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { rootMargin: "240px 0px 240px 0px", threshold: 0 },
    );
    intersectionObserver.observe(section);

    return () => intersectionObserver.disconnect();
  }, []);

  // Sayfa kaydırma ve tekerlek ivmesine duyarlı eylemsizlik dürtüsü
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastScrollImpulseAt = 0;

    const applyInertialNudge = (rawDeltaY: number, gain: number) => {
      const section = sectionRef.current;
      if (!section || Math.abs(rawDeltaY) < 0.5) {
        return;
      }

      const rect = section.getBoundingClientRect();
      if (rect.bottom < -260 || rect.top > window.innerHeight + 260) {
        return;
      }

      isVisibleRef.current = true;
      const bodies = bodiesRef.current;
      if (bodies.length === 0) {
        return;
      }

      const calmScale = calmModeRef.current ? 0.65 : 1;
      const clampedDelta = Math.max(-110, Math.min(110, rawDeltaY));
      // Aşağı kaydırırken küre yukarı hareket ettiği için içindeki küreler eylemsizlikle aşağı doğru süzülür
      const impulseY = clampedDelta * gain * calmScale;

      for (let i = 0; i < bodies.length; i += 1) {
        if (dragRef.current?.index === i) {
          continue;
        }
        const b = bodies[i];
        const swirlDir = i % 2 === 0 ? 1 : -1;
        const variance = 0.78 + (i % 4) * 0.14;
        b.vy += impulseY * variance;
        b.vx += swirlDir * Math.abs(impulseY) * 0.24;
        b.omega += swirlDir * clampedDelta * 0.008 * calmScale;
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      lastScrollImpulseAt = performance.now();
      applyInertialNudge(deltaY, 3.2);
    };

    const handleWheel = (event: WheelEvent) => {
      // Scroll olayı son 32ms içinde tetiklendiyse çift dürtü yapma
      if (performance.now() - lastScrollImpulseAt < 32) {
        return;
      }
      applyInertialNudge(event.deltaY, 1.8);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // Sürekli 2D Yerçekimsiz (Zero-G) fizik döngüsü (kare hızından bağımsız sönümleme)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const activeDrag = dragRef.current;
      const shouldSimulate =
        bodiesRef.current.length > 0 &&
        (isVisibleRef.current || activeDrag !== null);

      if (shouldSimulate) {
        const bodies = bodiesRef.current;
        const bounds = boundsRef.current;
        const isCalm = calmModeRef.current;
        const minCruise = isCalm ? 18 : 30;
        const targetCruise = isCalm ? 30 : 52;
        const highSpeedDecay = Math.pow(isCalm ? 0.18 : 0.3, dt);
        const spinDecay = Math.pow(0.45, dt);

        // 1. Yerçekimsiz sürekli süzülme ve yumuşak seyir hızı dengesi
        for (let i = 0; i < bodies.length; i += 1) {
          if (activeDrag && activeDrag.index === i) {
            continue;
          }
          const b = bodies[i];
          const speed = Math.hypot(b.vx, b.vy);

          if (speed > targetCruise) {
            // Fırlatma veya kaydırma dürtüsünden sonra sakin süzülmeye yumuşakça dön
            const excessRatio = (targetCruise + (speed - targetCruise) * highSpeedDecay) / speed;
            b.vx *= excessRatio;
            b.vy *= excessRatio;
          } else if (speed < minCruise) {
            // Çarpışma sonrası durma eğilimine giren küreleri nazikçe seyir hızında tut
            const dirAngle =
              speed > 0.5 ? Math.atan2(b.vy, b.vx) : i * 1.9 + now * 0.0005;
            const boost = (minCruise - speed) * Math.min(1, dt * 4.5);
            b.vx += Math.cos(dirAngle) * boost;
            b.vy += Math.sin(dirAngle) * boost;
          }

          // İnce yörünge salınımı (küreler doğrusal kilitlenmez)
          const sway = isCalm ? 3.2 : 6.5;
          b.vx += Math.sin(now * 0.00055 + i * 1.4) * sway * dt;
          b.vy += Math.cos(now * 0.00048 + i * 1.9) * sway * dt;

          const clampedSpeed = Math.hypot(b.vx, b.vy);
          if (clampedSpeed > MAX_SPEED) {
            const ratio = MAX_SPEED / clampedSpeed;
            b.vx *= ratio;
            b.vy *= ratio;
          }

          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.angle += b.omega * dt * 57.3;
          b.omega *= spinDecay;
        }

        // 2. Küre-küre esnek çarpışmaları + dairesel cam duvar sekmesi
        for (let iter = 0; iter < 2; iter += 1) {
          for (let i = 0; i < bodies.length; i += 1) {
            for (let j = i + 1; j < bodies.length; j += 1) {
              const a = bodies[i];
              const b = bodies[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const minDist = a.radius + b.radius + 2;
              const distSq = dx * dx + dy * dy;

              if (distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq) || 0.001;
                const nx = dx / dist;
                const ny = dy / dist;
                const overlap = minDist - dist;

                const aDragged = activeDrag?.index === i;
                const bDragged = activeDrag?.index === j;

                if (aDragged && !bDragged) {
                  b.x += nx * overlap;
                  b.y += ny * overlap;
                } else if (bDragged && !aDragged) {
                  a.x -= nx * overlap;
                  a.y -= ny * overlap;
                } else {
                  a.x -= nx * overlap * 0.5;
                  a.y -= ny * overlap * 0.5;
                  b.x += nx * overlap * 0.5;
                  b.y += ny * overlap * 0.5;
                }

                const rvx = b.vx - a.vx;
                const rvy = b.vy - a.vy;
                const velAlongNormal = rvx * nx + rvy * ny;

                if (velAlongNormal < 0) {
                  const impulse = -(1 + BALL_RESTITUTION) * velAlongNormal;
                  if (aDragged && !bDragged) {
                    b.vx += impulse * nx;
                    b.vy += impulse * ny;
                  } else if (bDragged && !aDragged) {
                    a.vx -= impulse * nx;
                    a.vy -= impulse * ny;
                  } else {
                    const halfImpulse = impulse * 0.5;
                    a.vx -= halfImpulse * nx;
                    a.vy -= halfImpulse * ny;
                    b.vx += halfImpulse * nx;
                    b.vy += halfImpulse * ny;
                  }

                  const spinImpulse = velAlongNormal * 0.0022;
                  a.omega -= spinImpulse;
                  b.omega += spinImpulse;
                }
              }
            }
          }

          for (let i = 0; i < bodies.length; i += 1) {
            constrainBodyToOrb(bodies[i], bounds);
          }
        }

        syncDomPositions();
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [syncDomPositions]);

  const handleTokenPointerDown = (
    index: number,
    skillId: string,
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    setActiveSkillId(skillId);
    isVisibleRef.current = true;

    const stage = stageRef.current;
    const body = bodiesRef.current[index];
    if (!stage || !body) {
      return;
    }

    stage.setPointerCapture(event.pointerId);
    const rect = stage.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;

    body.vx = 0;
    body.vy = 0;
    body.omega = 0;

    dragRef.current = {
      index,
      pointerId: event.pointerId,
      offsetX: body.x - pointerX,
      offsetY: body.y - pointerY,
      lastX: pointerX,
      lastY: pointerY,
      lastTime: event.timeStamp,
      vx: 0,
      vy: 0,
    };

    setDraggingId(skillId);
  };

  const handleStagePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !stage) {
      return;
    }

    const body = bodiesRef.current[drag.index];
    if (!body) {
      return;
    }

    const rect = stage.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const now = event.timeStamp;
    const dt = Math.max(0.008, (now - drag.lastTime) / 1000);

    const instVx = (pointerX - drag.lastX) / dt;
    const instVy = (pointerY - drag.lastY) / dt;
    drag.vx = drag.vx * 0.4 + instVx * 0.6;
    drag.vy = drag.vy * 0.4 + instVy * 0.6;
    drag.lastX = pointerX;
    drag.lastY = pointerY;
    drag.lastTime = now;

    body.x = pointerX + drag.offsetX;
    body.y = pointerY + drag.offsetY;
    body.vx = drag.vx * 0.35;
    body.vy = drag.vy * 0.35;
    constrainBodyToOrb(body, boundsRef.current);
    syncDomPositions();
  };

  const handleStagePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const maxReleaseSpeed = calmModeRef.current ? 560 : 920;
    const body = bodiesRef.current[drag.index];
    if (body) {
      body.vx = Math.max(
        -maxReleaseSpeed,
        Math.min(maxReleaseSpeed, drag.vx * 0.72),
      );
      body.vy = Math.max(
        -maxReleaseSpeed,
        Math.min(maxReleaseSpeed, drag.vy * 0.72),
      );
      body.omega = (body.vx / Math.max(20, body.radius)) * 0.25;
    }

    if (stage && stage.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }

    dragRef.current = null;
    setDraggingId(null);
  };

  const handleNudgeOrbit = () => {
    isVisibleRef.current = true;
    const bodies = bodiesRef.current;
    const power = calmModeRef.current ? 0.65 : 1;
    for (let i = 0; i < bodies.length; i += 1) {
      const b = bodies[i];
      const angle = i * 2.1 + 0.35;
      const boost = (200 + ((i * 59) % 170)) * power;
      b.vx += Math.cos(angle) * boost;
      b.vy += Math.sin(angle) * boost;
      b.omega += (i % 2 === 0 ? 1 : -1) * 1.4 * power;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="yetenekler"
      className="relative scroll-mt-16 border-t border-[#c8a97e]/15 bg-[#120e0b] py-20 text-[#f5efe4] md:py-28"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 55% at 50% 18%, rgba(212, 163, 89, 0.08), transparent 70%)",
      }}
    >
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Üst başlık */}
        <header className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-canvas-title text-[11px] font-medium uppercase tracking-[0.26em] text-[#c8a97e]">
            03.5 — YETENEKLER
          </p>
          <h2 className="font-canvas-title text-3xl font-semibold tracking-[0.04em] text-[#f5efe4] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <p className="font-canvas-body text-base leading-relaxed text-[#d8ccb8] sm:text-lg">
            {description}
          </p>
          <p className="font-canvas-body text-sm italic text-[#c8a97e]/90">
            Ya Newton yerçekimini hiç keşfetmeseydi?
          </p>
        </header>

        {/* Büyük yerçekimsiz cam küre + antika parşömen inceleme plaketi */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sol/Orta: Geniş, yerçekimsiz cam küre haznesi */}
          <div className="flex flex-col items-center lg:col-span-7">
            <div className="relative flex w-full max-w-[540px] flex-col items-center sm:max-w-[600px] lg:max-w-[640px]">
              {/* Tam dairesel yerçekimsiz cam küre sahnesi */}
              <div
                ref={stageRef}
                onPointerMove={handleStagePointerMove}
                onPointerUp={handleStagePointerUp}
                onPointerCancel={handleStagePointerUp}
                className="relative aspect-square w-full touch-none select-none"
              >
                {/* Arka cam küre gövdesi + üst pirinç boyun/kapak */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 500"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <defs>
                    <radialGradient id="zerog-orb-interior" cx="44%" cy="38%" r="58%">
                      <stop offset="0%" stopColor="#f6ecda" stopOpacity="0.11" />
                      <stop offset="62%" stopColor="#c8a97e" stopOpacity="0.045" />
                      <stop offset="100%" stopColor="#0f0a06" stopOpacity="0.42" />
                    </radialGradient>
                    <linearGradient id="zerog-orb-brass" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6c4921" />
                      <stop offset="28%" stopColor="#dfb672" />
                      <stop offset="52%" stopColor="#f5db9f" />
                      <stop offset="78%" stopColor="#ac7b3d" />
                      <stop offset="100%" stopColor="#5d3d1a" />
                    </linearGradient>
                  </defs>

                  {/* Üst pirinç kapak ve cam boyun */}
                  <rect
                    x="214"
                    y="8"
                    width="72"
                    height="15"
                    rx="5"
                    fill="url(#zerog-orb-brass)"
                    stroke="#3b240d"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="222"
                    y="23"
                    width="56"
                    height="20"
                    rx="2"
                    fill="rgba(245, 236, 218, 0.08)"
                    stroke="#e5c17d"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <rect
                    x="208"
                    y="38"
                    width="84"
                    height="9"
                    rx="4.5"
                    fill="url(#zerog-orb-brass)"
                    stroke="#3b240d"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />

                  {/* Geniş tam dairesel cam küre (merkez 250,257.5 · yarıçap 216) */}
                  <circle
                    cx="250"
                    cy="257.5"
                    r="216"
                    fill="url(#zerog-orb-interior)"
                    stroke="#f3e6cf"
                    strokeOpacity="0.22"
                    strokeWidth="2.2"
                  />

                  {/* İnce astronomik/optik yörünge halkaları */}
                  <circle
                    cx="250"
                    cy="257.5"
                    r="207"
                    stroke="#d4a359"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="250"
                    cy="257.5"
                    rx="156"
                    ry="62"
                    transform="rotate(-14 250 257.5)"
                    stroke="#d4a359"
                    strokeOpacity="0.07"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                </svg>

                {/* Yerçekimsiz ortamda süzülen, tutulup savrulabilen teknoloji küreleri */}
                {skills.map((skill, index) => {
                  const theme = getSkillTokenTheme(skill.id);
                  const isActive = activeSkill?.id === skill.id;
                  const isDragging = draggingId === skill.id;

                  return (
                    <button
                      key={skill.id}
                      ref={(node) => {
                        tokenRefs.current[index] = node;
                      }}
                      type="button"
                      draggable={false}
                      aria-label={`${skill.technology} — ${skill.category}`}
                      aria-pressed={isActive}
                      onPointerDown={(event) =>
                        handleTokenPointerDown(index, skill.id, event)
                      }
                      onMouseEnter={() => {
                        if (!dragRef.current) {
                          setActiveSkillId(skill.id);
                        }
                      }}
                      onFocus={() => setActiveSkillId(skill.id)}
                      style={{
                        width: `${tokenDiameter}px`,
                        height: `${tokenDiameter}px`,
                        background: `radial-gradient(circle at 32% 28%, #ffffff 0%, ${theme.coreBg} 64%, #dcd1bd 100%)`,
                        boxShadow: isActive
                          ? `0 8px 20px rgba(0, 0, 0, 0.52), 0 0 0 2.5px #d4a359, 0 0 18px ${theme.glowRgba}, inset 0 -5px 10px rgba(36, 23, 14, 0.16), inset 0 3px 8px rgba(255, 255, 255, 0.85)`
                          : `0 6px 14px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(212, 163, 89, 0.34), inset 0 -5px 10px rgba(36, 23, 14, 0.18), inset 0 3px 8px rgba(255, 255, 255, 0.85)`,
                      }}
                      className={`absolute top-0 left-0 flex items-center justify-center rounded-full transform-gpu will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4a359] ${
                        isDragging
                          ? "z-30 cursor-grabbing"
                          : isActive
                            ? "z-20 cursor-grab"
                            : "z-10 cursor-grab"
                      }`}
                    >
                      <SkillBrandLogo id={skill.id} />

                      {/* Cam bilye üst parlaklığı */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[11%] left-[18%] h-[24%] w-[42%] -rotate-18 rounded-full bg-white/60"
                      />
                    </button>
                  );
                })}

                {/* Ön cam küre parıltıları (tıklamayı engellemez) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 500"
                  className="pointer-events-none absolute inset-0 z-30 h-full w-full"
                  fill="none"
                >
                  <path
                    d="M 98 148 A 190 190 0 0 0 92 346"
                    stroke="#ffffff"
                    strokeOpacity="0.16"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 132 110 A 190 190 0 0 1 174 86"
                    stroke="#ffffff"
                    strokeOpacity="0.22"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 416 190 A 190 190 0 0 1 366 400"
                    stroke="#f7e7c8"
                    strokeOpacity="0.11"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="250"
                    cy="257.5"
                    r="216"
                    stroke="#f6ebd6"
                    strokeOpacity="0.3"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>

              {/* Küreyi kavrayan antika pirinç halka ve ceviz kaide */}
              <div
                aria-hidden="true"
                className="relative -mt-6 flex flex-col items-center"
              >
                <div
                  className="h-3.5 w-40 rounded-full border border-[#563818]/65 shadow-[0_6px_14px_rgba(0,0,0,0.48)] sm:w-48"
                  style={{
                    background:
                      "linear-gradient(90deg, #68451e 0%, #d4a359 34%, #f2d497 52%, #a8783b 78%, #583917 100%)",
                  }}
                />
                <div
                  className="-mt-0.5 h-4 w-56 rounded-b-xl border-x border-b border-[#c8a97e]/22 shadow-[0_14px_28px_rgba(0,0,0,0.62)] sm:w-72"
                  style={{
                    background:
                      "linear-gradient(180deg, #3e2717 0%, #24160d 62%, #150c07 100%)",
                  }}
                />
              </div>

              {/* Alt etkileşim ipucu + yerçekimsiz dürtü düğmesi */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#b7a790]">
                <span className="font-canvas-body text-sm italic">
                  Yerçekimsiz boşlukta süzülüyorlar — tutun, savurun veya sayfayı kaydırın
                </span>

                <button
                  type="button"
                  onClick={handleNudgeOrbit}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c8a97e]/30 bg-[#1e1712] px-3.5 py-1 text-[11px] font-medium tracking-[0.08em] text-[#e8d8be] transition-colors hover:border-[#d4a359] hover:text-[#f5efe4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a359]"
                >
                  <span>Küreleri Savur</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sağ: Seçili teknoloji için antika parşömen inceleme plaketi */}
          <div className="lg:col-span-5">
            {activeSkill ? (
              <div className="rounded-2xl border border-[#d4c2a3]/85 bg-gradient-to-b from-[#f6eedf] via-[#f2e8d5] to-[#ebdcb8] p-7 text-[#1f140d] shadow-[0_18px_40px_rgba(0,0,0,0.42)] sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3.5">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#1f140d]/10 bg-white/90 shadow-sm">
                      <SkillBrandLogo
                        id={activeSkill.id}
                        className="h-7 w-7"
                      />
                    </span>
                    <div>
                      <p className="font-canvas-title text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6b4b32]">
                        {activeSkill.category}
                      </p>
                      <h3 className="font-canvas-body text-2xl font-semibold leading-tight text-[#1f140d] sm:text-[1.75rem]">
                        {activeSkill.technology}
                      </h3>
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="my-5 h-px w-full bg-[#1f140d]/15"
                />

                <div className="space-y-3">
                  <p className="font-canvas-body text-sm font-semibold tracking-[0.02em] text-[#5e4028]">
                    {activeSkill.role}
                  </p>
                  <p className="font-canvas-body text-[17px] leading-relaxed text-[#352418]">
                    {activeSkill.usage}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeSkill.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1f140d]/15 bg-[#fbf6ec]/80 px-3 py-1 font-canvas-body text-sm font-medium text-[#2c1d13]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: activeTheme.accentHex }}
                      />
                      <span>{area}</span>
                    </span>
                  ))}
                </div>

                {/* Hızlı seçim çubuğu */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#1f140d]/12 pt-4">
                  {skills.map((skill) => {
                    const itemTheme = getSkillTokenTheme(skill.id);
                    const selected = skill.id === activeSkill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setActiveSkillId(skill.id)}
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f140d] ${
                          selected
                            ? "bg-[#1f140d] text-[#f6eedf]"
                            : "bg-[#1f140d]/8 text-[#4c3422] hover:bg-[#1f140d]/15"
                        }`}
                      >
                        {itemTheme.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
