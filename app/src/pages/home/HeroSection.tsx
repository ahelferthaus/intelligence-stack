import { useRef, useMemo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

function createSeededRandom(seed = 123456789) {
  return () => {
    seed = (1664525 * seed + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/* ─── Rotating Spiral Galaxy ─── */
function SpiralGalaxy() {
  const galaxyRef = useRef<THREE.Points>(null);
  const haloRef = useRef<THREE.Points>(null);

  const { galaxyPositions, galaxyColors, haloPositions } = useMemo(() => {
    const particleCount = 2600;
    const haloCount = 700;
    const arms = 4;
    const pos = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const halo = new Float32Array(haloCount * 3);
    const random = createSeededRandom(20372030);

    for (let i = 0; i < particleCount; i++) {
      const radius = Math.pow(random(), 0.62) * 8.2;
      const arm = i % arms;
      const armAngle = (arm / arms) * Math.PI * 2;
      const spin = radius * 0.92;
      const scatter = (random() - 0.5) * (0.35 + radius * 0.13);
      const angle = armAngle + spin + scatter;
      const verticalScatter = (random() - 0.5) * (0.18 + radius * 0.035);

      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = verticalScatter;
      pos[i * 3 + 2] = Math.sin(angle) * radius * 0.72;

      const coreBlend = Math.max(0, 1 - radius / 8.2);
      colors[i * 3] = 0.12 + coreBlend * 0.95;
      colors[i * 3 + 1] = 0.64 + coreBlend * 0.3;
      colors[i * 3 + 2] = 1;
    }

    for (let i = 0; i < haloCount; i++) {
      const radius = 1.5 + random() * 8.5;
      const angle = random() * Math.PI * 2;
      halo[i * 3] = Math.cos(angle) * radius;
      halo[i * 3 + 1] = (random() - 0.5) * 1.5;
      halo[i * 3 + 2] = Math.sin(angle) * radius * 0.74;
    }

    return { galaxyPositions: pos, galaxyColors: colors, haloPositions: halo };
  }, []);

  useFrame((_state, delta) => {
    if (galaxyRef.current) {
      galaxyRef.current.rotation.y += delta * 0.12;
      galaxyRef.current.rotation.z += delta * 0.025;
    }
    if (haloRef.current) {
      haloRef.current.rotation.y -= delta * 0.035;
    }
  });

  return (
    <group rotation={[0.32, 0, -0.2]} scale={1.08}>
      <points ref={haloRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[haloPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.018}
          color="#8B9DB8"
          transparent
          opacity={0.3}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
      <points ref={galaxyRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[galaxyPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[galaxyColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          transparent
          opacity={0.9}
          vertexColors
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ─── Section ─── */
export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' }, delay: 0.25 })
        .fromTo(
          '.hero-overline',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.55 },
          0
        )
        .fromTo(
          '.hero-headline',
          { opacity: 0, y: 44, filter: 'blur(8px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75 },
          0.12
        )
        .fromTo(
          '.hero-subheadline',
          { opacity: 0, y: 24, filter: 'blur(5px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.65 },
          0.34
        )
        .fromTo(
          '.hero-secondary',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.5
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          0.62
        );

      const pinDuration = isMobile ? '150vh' : '300vh';

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: pinDuration,
        pin: true,
        scrub: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: pinDuration,
          scrub: 1,
        },
      });

      tl.to(
        '.hero-content-group',
        { opacity: 0, y: -40, duration: 0.2, stagger: 0.02, ease: 'power2.in' },
        0.7
      ).to(
        '.hero-galaxy',
        { opacity: 0.35, scale: 1.12, duration: 0.25, ease: 'power2.inOut' },
        0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        style={{ mixBlendMode: 'screen' }}
      >
        <source src="/hero-bg-video.mp4" type="video/mp4" />
      </video>

      {/* Radial Glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Three.js Spiral Galaxy */}
      <div className="hero-galaxy absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <Canvas camera={{ position: [0, 1.1, 10], fov: 58 }}>
          <SpiralGalaxy />
        </Canvas>
      </div>

      {/* Contrast scrim behind the hero text for legibility over the galaxy */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 5,
          background:
            'radial-gradient(ellipse 62% 50% at 50% 46%, rgba(4,11,20,0.66) 0%, rgba(4,11,20,0) 72%)',
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[900px] mx-auto px-6 text-center"
      >
        <div className="hero-content-group">
          <p className="hero-overline font-mono text-overline uppercase text-[#00D4FF] mb-6 opacity-0">
            The Intelligence Stack
          </p>
        </div>

        <div className="hero-content-group">
          <h1 className="hero-headline font-display text-[36px] md:text-[52px] lg:text-display-hero font-bold text-[#E8EDF5] leading-[1.05] tracking-tight opacity-0">
            From electrons
            <br />
            to intelligence
          </h1>
        </div>

        <div className="hero-content-group">
          <p className="hero-subheadline font-body text-body-large text-[#8B9DB8] mt-6 max-w-[720px] mx-auto opacity-0">
            Artificial intelligence is built in layers — energy, chips, data, models, and the
            applications you use every day. This is an educational guide to the AI transformation
            and the thematic opportunities it creates, told one layer at a time.
          </p>
        </div>

        <div className="hero-content-group">
          <p className="hero-secondary font-body text-[16px] text-[#4A5E78] mt-4 opacity-0">
            An educational resource from Westwood Multi-Asset.
          </p>
        </div>

        <div className="hero-content-group flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <a
            href="#the-cake"
            className="hero-cta accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em] opacity-0"
          >
            Explore the five layers
          </a>
          <Link
            to="/thematic-framework"
            className="hero-cta font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200 opacity-0"
          >
            What is thematic investing?
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce-chevron">
        <ChevronDown className="text-[#00D4FF]/60" size={28} />
      </div>
    </section>
  );
}
