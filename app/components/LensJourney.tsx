"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../data/projects";
import {
  beakFocus,
  beakOutline,
  beakRadius,
  lens,
  lensFocus,
  lensRadius,
  mascotCenter,
  mascotViewBox,
  shards,
  type Point,
} from "../data/mascot";
import MascotParts from "./MascotParts";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Scroll spent on each zoom, in viewport heights. globals.css (.journey) uses
// the same numbers to size the section.
const ZOOM_IN = 1.7;
const ZOOM_OUT = 1.2;
const DWELL = 0.2;

// Phones get their own show: every project is a full screen that opens over the
// last one, by turns wiping in from the right, rising, or opening like the lens.
// globals.css (.journey, max-width 767px) sizes the section from these too.
const PHONE = { zoomIn: 1.5, intro: 0.2, enter: 0.7, dwell: 0.4, endDwell: 0.15 };
const entrances = ["side", "rise", "lens", "side"] as const;
const wipes = {
  side: [
    "polygon(118% 0%, 120% 0%, 120% 100%, 118% 100%, 100% 50%)",
    "polygon(0% 0%, 120% 0%, 120% 100%, 0% 100%, -18% 50%)",
  ],
  rise: [
    "polygon(0% 112%, 50% 100%, 100% 112%, 100% 120%, 0% 120%)",
    "polygon(0% 0%, 50% -12%, 100% 0%, 100% 120%, 0% 120%)",
  ],
};

// The projects sit on a staircase: right, down, right, down. The camera
// follows it, so scrolling alternates between sideways and vertical.
const cell = (index: number) => ({ col: Math.floor(index / 2), row: Math.ceil(index / 2) });
const cols = Math.ceil(projects.length / 2);
const rows = Math.floor(projects.length / 2);

const bio =
  'Mostly full-stack web apps, AI experiments, and whatever else seems fun to build. Most of these projects started as a midnight "what if?" and somehow became things I use every day.';

const polygon = (points: Point[], focus: Point, scale: number, x: number, y: number) =>
  `polygon(${points
    .map(
      ([px, py]) =>
        `${(x + (px - focus[0]) * scale).toFixed(1)}px ${(y + (py - focus[1]) * scale).toFixed(1)}px`
    )
    .join(",")})`;

export default function LensJourney() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = ref.current!;
      const $ = <T extends Element = HTMLElement>(s: string) => section.querySelector<T>(s)!;

      const stage = $("[data-stage]");
      const slot = $("[data-mascot-slot]");
      const rig = $<SVGGElement>("[data-rig]");
      const svg = $<SVGSVGElement>("[data-rig-svg]");
      const world = $("[data-world]");
      const worldInner = $("[data-world-inner]");
      const track = $("[data-track]");
      const flood = $("[data-flood]");
      const beakSlot = $("[data-beak-slot]");
      const shardEls = gsap.utils.toArray<SVGElement>("[data-shard]", rig);
      const beakEl = rig.querySelector<SVGElement>("[data-beak]")!;
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", track);

      const mm = gsap.matchMedia();

      const setup = (phone: boolean) => {
        // Everything drawn by render() reads from here; tweens only write to it.
        const state = { zoom: 0, flood: 0, trackX: 0, trackY: 0, intro: 0, mx: 0, my: 0, iris: 0 };
        let tl: gsap.core.Timeline | undefined;
        let W = 0;
        let H = 0;
        let rest = { x: 0, y: 0, scale: 1 };
        let beakRest = { left: 0, y: 0, scale: 1 };
        // scroll offset at which each project (and the end panel) is centred
        const cues = new Map<HTMLElement, number>();
        const irisPanel = phone ? panels.find((_, i) => entrances[i % entrances.length] === "lens") : undefined;
        let sway: gsap.core.Tween | undefined;

        const render = () => {
          // Lens: exponential scale so the zoom feels constant in speed.
          const open = state.zoom >= 0.999;
          if (open) {
            world.style.clipPath = "none";
            svg.style.visibility = "hidden";
          } else {
            const full = (Math.hypot(W, H) / 2 / lensRadius) * 1.08;
            const scale = rest.scale * Math.pow(full / rest.scale, state.zoom);
            const settle = 1 - state.zoom;
            const x = W / 2 + (rest.x - W / 2) * settle + state.mx * 10 * settle;
            const y = H / 2 + (rest.y - H / 2) * settle + state.my * 8 * settle;
            svg.style.visibility = "visible";
            rig.setAttribute(
              "transform",
              `translate(${x} ${y}) scale(${scale}) translate(${-lensFocus[0]} ${-lensFocus[1]})`
            );
            world.style.clipPath = polygon(lens, lensFocus, scale, x, y);

            shardEls.forEach((el, i) => {
              const [dx, dy] = shards[i].from;
              const local = gsap.utils.clamp(0, 1, state.intro * 1.5 - (i % 6) * 0.1);
              const away = Math.pow(1 - local, 3) * 1.5 + state.zoom * 0.55;
              const depth = 0.05 + (i % 4) * 0.025;
              el.setAttribute(
                "transform",
                `translate(${dx * away - state.mx * Math.abs(dx) * depth * 2} ${dy * away - state.my * Math.abs(dy) * depth * 2})`
              );
            });
            beakEl.setAttribute(
              "transform",
              `translate(${state.mx * 8} ${Math.pow(1 - state.intro, 3) * 420 + state.my * 8})`
            );
          }

          // On phones the track stays put and trackY only carries the beak.
          if (!phone) track.style.transform = `translate3d(${state.trackX}px,${state.trackY}px,0)`;

          if (irisPanel) {
            const full = (Math.hypot(W, H) / 2 / lensRadius) * 1.08;
            irisPanel.style.clipPath =
              state.iris >= 0.999
                ? "none"
                : state.iris <= 0.001
                  ? "polygon(0 0, 0 0, 0 0)"
                  : polygon(lens, lensFocus, 0.12 * Math.pow(full / 0.12, state.iris), W / 2, H / 2);
          }

          // Beak: rides along on the last panel, then swallows the screen.
          const left = beakRest.left + state.trackX;
          const top = beakRest.y + state.trackY;
          if (state.flood >= 0.999) {
            flood.style.visibility = "visible";
            flood.style.clipPath = "none";
          } else if (left < W + beakRest.scale * 130 && top < H + beakRest.scale * 130) {
            const full = (Math.hypot(W, H) / 2 / beakRadius) * 1.08;
            const scale = beakRest.scale * Math.pow(full / beakRest.scale, state.flood);
            const settle = 1 - state.flood;
            flood.style.visibility = "visible";
            flood.style.clipPath = polygon(
              beakOutline,
              beakFocus,
              scale,
              W / 2 + (left - W / 2) * settle,
              H / 2 + (top - H / 2) * settle
            );
          } else {
            flood.style.visibility = "hidden";
          }
        };

        const build = () => {
          tl?.scrollTrigger?.kill();
          tl?.kill();
          state.zoom = state.flood = state.trackX = state.trackY = state.iris = 0;
          cues.clear();
          gsap.set([track, worldInner], { clearProps: "transform" });

          W = stage.clientWidth;
          H = stage.clientHeight;

          const stageBox = stage.getBoundingClientRect();
          const s = slot.getBoundingClientRect();
          const scale = Math.min(s.width / 742, s.height / 840);
          rest = {
            scale,
            x: s.left - stageBox.left + s.width / 2 + (lensFocus[0] - mascotCenter[0]) * scale,
            y: s.top - stageBox.top + s.height / 2 + (lensFocus[1] - mascotCenter[1]) * scale,
          };

          const b = beakSlot.getBoundingClientRect();
          beakRest = {
            scale: b.width / 236,
            left: b.left - stageBox.left + b.width / 2,
            y: b.top - stageBox.top + b.height / 2,
          };

          // Timeline units are pixels of scroll.
          const zoomIn = H * (phone ? PHONE.zoomIn : ZOOM_IN);
          const zoomOut = H * ZOOM_OUT;

          tl = gsap.timeline({
            defaults: { ease: "none" },
            onUpdate: () => {
              render();
              sway?.paused(state.zoom >= 0.999);
            },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              // not "bottom bottom": on phones the stage is taller than the
              // viewport while the URL bar is showing
              end: () => `+=${section.offsetHeight - stage.offsetHeight}`,
              scrub: 0.6,
            },
          });

          tl.to(state, { zoom: 1, duration: zoomIn, ease: "sine.inOut" }, 0)
            .fromTo(worldInner, { scale: 0.42 }, { scale: 1, duration: zoomIn, ease: "sine.in" }, 0)
            // the lens is plain amber at rest; what's inside shows up on the way in
            .fromTo(track, { opacity: 0 }, { opacity: 1, duration: zoomIn * 0.3 }, zoomIn * 0.3)
            .to("[data-hero-side='left']", { x: -W * 0.35, autoAlpha: 0, duration: zoomIn * 0.35, ease: "power2.in" }, 0)
            .to("[data-hero-side='right']", { x: W * 0.35, autoAlpha: 0, duration: zoomIn * 0.35, ease: "power2.in" }, 0)
            .to("[data-hero-name]", { yPercent: 130, duration: zoomIn * 0.5, ease: "power2.in" }, 0);

          let at = zoomIn;
          let camX = 0;
          let camY = 0;
          const moveTo = (stop: HTMLElement) => {
            const x = stop.offsetLeft - (W - stop.offsetWidth) / 2;
            const y = stop.offsetTop;
            const leg = Math.abs(x - camX) + Math.abs(y - camY);
            const sideways = y === camY;
            const start = at;
            tl!.to(state, { trackX: -x, trackY: -y, duration: leg, ease: "sine.inOut" }, start);
            camX = x;
            camY = y;
            at += leg;
            cues.set(stop, at);
            return { start, leg, sideways };
          };

          // Opens `scene` over `under`, which drifts the other way for depth.
          const openScene = (scene: HTMLElement, under: HTMLElement, how: (typeof entrances)[number]) => {
            const start = at;
            const leg = H * PHONE.enter;
            const step = { duration: leg, ease: "sine.inOut" };
            if (how === "lens") {
              tl!.fromTo(state, { iris: 0 }, { iris: 1, ...step }, start);
            } else {
              tl!.fromTo(scene, { clipPath: wipes[how][0] }, { clipPath: wipes[how][1], ...step }, start);
            }
            const away = { side: { x: -W * 0.3 }, rise: { y: -H * 0.18 }, lens: { scale: 1.25 } }[how];
            // only the content drifts, so the scene's own colour keeps covering
            tl!.fromTo(under.querySelector(".panel-link") ?? under, { x: 0, y: 0, scale: 1 }, { ...away, ...step, immediateRender: false }, start);
            at += leg;
            cues.set(scene, at);
            return { start, leg };
          };

          if (phone) {
            const end = $("[data-end]");
            let under = $("[data-intro]");
            at += H * PHONE.intro;

            panels.forEach((panel, i) => {
              const how = entrances[i % entrances.length];
              const { start, leg } = openScene(panel, under, how);
              const from = how === "side" ? { x: W * 0.6 } : how === "rise" ? { y: H * 0.25 } : { scale: 0.5 };
              const arrive = { x: 0, y: 0, scale: 1, rotation: 0, duration: leg, ease: "power2.out" };

              // Screenshots land whole and hold still, so they can be looked at.
              tl!
                .fromTo(panel.querySelector("[data-name]"), from, arrive, start)
                .fromTo(panel.querySelector("[data-frame]"), { x: -W * 0.35, scale: 0.8 }, arrive, start);
              const partner = panel.querySelector("[data-front], [data-second]");
              if (partner) {
                tl!.fromTo(partner, { x: W * 0.3, y: H * 0.3, rotation: 10 }, { ...arrive, duration: leg * 0.85 }, start + leg * 0.25);
              }
              at += H * PHONE.dwell;
              under = panel;
            });

            const { start, leg } = openScene(end, under, "rise");
            tl.fromTo(state, { trackY: H }, { trackY: 0, duration: leg, ease: "sine.inOut" }, start);
            state.trackY = H;
            at += H * PHONE.endDwell;
          } else {
          panels.forEach((panel) => {
            const { start, leg, sideways } = moveTo(panel);
            const front = panel.querySelector("[data-front]");
            const drift = sideways ? { x: W * 0.28 } : { y: H * 0.35 };

            tl!
              .fromTo(panel.querySelector("[data-frame]"), { scale: 0.7 }, { scale: 1, duration: leg, ease: "power1.out" }, start)
              .fromTo(panel.querySelector("[data-shot]"), { scale: 1.5 }, { scale: 1, duration: leg, ease: "power1.out" }, start)
              .fromTo(panel.querySelector("[data-name]"), drift, { x: 0, y: 0, duration: leg, ease: "power2.out" }, start);
            if (front) {
              tl!.fromTo(front, { x: W * 0.3 }, { x: -W * 0.04, duration: leg * 1.6 }, start);
            }
            at += H * DWELL;
          });
          moveTo(track.querySelector<HTMLElement>("[data-end]")!);
          }

          tl.to(state, { flood: 1, duration: zoomOut * 0.75, ease: "sine.inOut" }, at)
            .fromTo(
              "[data-flood-title]",
              { scale: 0.3 },
              { scale: 1, duration: zoomOut * 0.75, ease: "sine.in" },
              at
            )
            .fromTo(
              "[data-flood-title]",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: zoomOut * 0.25 },
              at + zoomOut * 0.3
            )
            // holds the finished frame for the rest of the scroll
            .to({}, { duration: zoomOut * 0.25 });

          render();
        };

        build();
        const heroVisible = () => state.zoom < 0.999;

        // Entrance: shards fly in while the name stretches to full width.
        if (window.scrollY < window.innerHeight * 0.5) {
          gsap.to(state, { intro: 1, duration: 1.5, ease: "power2.out", onUpdate: render });
          gsap.from("[data-hero-name] > span", {
            fontStretch: "50%",
            duration: 1.3,
            ease: "expo.out",
            clearProps: "fontStretch",
          });
        } else {
          state.intro = 1;
          render();
        }

        // No mouse to follow on a phone, so the logo floats by itself.
        if (phone) {
          const t = { a: 0 };
          sway = gsap.to(t, {
            a: Math.PI * 2,
            duration: 7,
            ease: "none",
            repeat: -1,
            paused: state.zoom >= 0.999,
            onUpdate: () => {
              state.mx = Math.sin(t.a) * 0.4;
              state.my = Math.sin(t.a * 2) * 0.35;
              render();
            },
          });
        }

        const follow = { duration: 0.8, ease: "power3.out", onUpdate: () => { if (heroVisible()) render(); } };
        const toX = gsap.quickTo(state, "mx", follow);
        const toY = gsap.quickTo(state, "my", follow);
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || !heroVisible()) return;
          toX(e.clientX / W - 0.5);
          toY(e.clientY / H - 0.5);
        };
        if (!phone) window.addEventListener("pointermove", onMove);

        // Tabbing to a project that is off to the side scrolls the page to it.
        const onFocus = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          if (!target.matches(":focus-visible")) return;
          const cue = cues.get(target.closest<HTMLElement>("[data-stop]")!);
          if (cue !== undefined) window.scrollTo({ top: section.offsetTop + cue });
        };
        track.addEventListener("focusin", onFocus);

        // Phones fire resize when the URL bar moves; only a real change rebuilds.
        const onResize = () => {
          if (stage.clientWidth === W && stage.clientHeight === H) return;
          build();
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize);

        return () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("resize", onResize);
          track.removeEventListener("focusin", onFocus);
          tl?.scrollTrigger?.kill();
          tl?.kill();
          sway?.kill();
          [world, flood, track, svg].forEach((el) => el.removeAttribute("style"));
          if (irisPanel) irisPanel.style.clipPath = "";
        };
      };

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => setup(false));
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => setup(true));

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="journey" style={{ "--n": projects.length, "--cols": cols, "--rows": rows } as CSSProperties}>
      <div id="work" className="journey-anchor" />
      <div data-stage className="journey-stage">
        <div className="hero">
          <h1 data-hero-name className="hero-name">
            <span>Faried</span>
          </h1>
          <p data-hero-side="left" className="hero-line">
            I just like building stuff, I guess.{" "}
            <span className="whitespace-nowrap" aria-hidden="true">¯\_(ツ)_/¯</span>
          </p>
          <div data-mascot-slot className="hero-slot">
            <svg viewBox={mascotViewBox} className="hero-static" aria-hidden="true">
              <MascotParts />
            </svg>
          </div>
          <p data-hero-side="right" className="hero-bio">
            {bio}
          </p>
        </div>

        <div data-world className="world">
          <div data-world-inner className="world-inner">
            <div data-track className="track">
              <div data-intro className="track-intro">
                <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Things I built</h2>
                <p className="intro-bio">{bio}</p>
              </div>

              {projects.map((project, index) => (
                <article key={project.id} data-panel data-stop className="panel" style={{ "--col": cell(index).col, "--row": cell(index).row, "--ratio": project.coverRatio ?? 16 / 9 } as CSSProperties}>
                  <Link
                    href={`/projects/${project.id}`}
                    className={`panel-link group ${index % 2 ? "panel-flip" : ""}`}
                  >
                    <div className="panel-media">
                      <div data-frame className="panel-frame cut">
                        <Image
                          data-shot
                          src={project.cover}
                          alt={`${project.name} preview`}
                          fill
                          sizes="(min-width: 768px) 66vw, 100vw"
                          className={`object-cover ${project.coverFocus ?? "object-top"}`}
                        />
                      </div>
                      {project.second && (
                        <div data-second className="panel-second cut">
                          <Image src={project.second} alt="" fill sizes="(min-width: 768px) 1px, 86vw" className="object-cover object-top" />
                        </div>
                      )}
                      {project.front && (
                        <Image
                          data-front
                          src={project.front}
                          alt=""
                          width={916}
                          height={1868}
                          sizes="(min-width: 768px) 20vw, 55vw"
                          className="panel-front"
                        />
                      )}
                    </div>
                    <div className="panel-copy">
                      <h3 data-name className="display panel-name">
                        {project.name}
                      </h3>
                      <div className="panel-text">
                        <p className="font-bold">{project.role}</p>
                        <p className="panel-desc">{project.desc}</p>
                        <span className="panel-cta">
                          View project
                          <ArrowRightIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}

              <div data-stop data-end className="track-end">
                <Link href="/projects" className="display end-link">
                  All
                  <br />
                  projects <ArrowRightIcon />
                </Link>
                <div data-beak-slot className="beak-slot" />
              </div>
            </div>
          </div>
        </div>

        <svg data-rig-svg className="rig" aria-hidden="true">
          <g data-rig>
            <MascotParts />
          </g>
        </svg>

        <div data-flood className="flood">
          <h2 data-flood-title className="display text-[clamp(3rem,9vw,8.5rem)] text-center">
            What I build with
          </h2>
        </div>
      </div>
    </section>
  );
}
