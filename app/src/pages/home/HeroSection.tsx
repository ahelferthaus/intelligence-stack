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

/* ─── Particle Field ─── */
function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const { positions, speeds, sizes } = useMemo(() => {
    const count = 800;
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const sz = new Float32Array(count);
    const random = createSeededRandom();
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (random() - 0.5) * 20;
      pos[i * 3 + 1] = (random() - 0.5) * 20;
      pos[i * 3 + 2] = (random() - 0.5) * 10;
      spd[i] = 0.2 + random() * 0.8;
      sz[i] = 1 + random() * 2;
    }
    return { positions: pos, speeds: spd, sizes: sz };
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 20;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 20;
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < 800; i++) {
      arr[i * 3 + 1] += speeds[i] * delta * 0.3;
      if (arr[i * 3 + 1] > 10) arr[i * 3 + 1] = -10;

      const dx = arr[i * 3] - mouseRef.current.x;
      const dy = arr[i * 3 + 1] - mouseRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 3) {
        const force = (3 - dist) * 0.02;
        arr[i * 3] += (dx / dist) * force;
        arr[i * 3 + 1] += (dy / dist) * force;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00D4FF"
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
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

      tl.fromTo(
        '.hero-overline',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.hero-headline',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.15, ease: 'power2.out' },
          0.05
        )
        .fromTo(
          '.hero-subheadline',
          { opacity: 0, y: 30, filter: 'blur(4px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.1, ease: 'power2.out' },
          0.15
        )
        .fromTo(
          '.hero-secondary',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.1, stagger: 0.05, ease: 'power2.out' },
          0.25
        )
        .to(
          '.hero-content-group',
          { opacity: 0, y: -40, duration: 0.2, stagger: 0.02, ease: 'power2.in' },
          0.7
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

      {/* Three.js Particles */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <Particles />
        </Canvas>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[900px] mx-auto px-6 text-center"
      >
        <div className="hero-content-group">
          <p className="hero-overline font-mono text-overline uppercase text-[#00D4FF] mb-6 opacity-0">
            The AI Infrastructure Supercycle
          </p>
        </div>

        <div className="hero-content-group">
          <h1 className="hero-headline font-display text-[36px] md:text-[52px] lg:text-display-hero font-bold text-[#E8EDF5] leading-[1.05] tracking-tight opacity-0">
            Powering the
            <br />
            AI Revolution
          </h1>
        </div>

        <div className="hero-content-group">
          <p className="hero-subheadline font-body text-body-large text-[#8B9DB8] mt-6 max-w-[720px] mx-auto opacity-0">
            Artificial Intelligence doesn't run on algorithms alone. It runs on
            electricity, chips, cooling systems, fiber networks, copper, natural gas,
            nuclear power, transmission infrastructure and billions of dollars of
            industrial investment.
          </p>
        </div>

        <div className="hero-content-group">
          <p className="hero-secondary font-body text-[16px] text-[#4A5E78] mt-4 opacity-0">
            This is the story of the companies building that future.
          </p>
        </div>

        <div className="hero-content-group flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <a
            href="#ai-is-physical"
            className="hero-cta accent-sweep text-white font-body text-[14px] font-semibold px-8 py-3.5 rounded-lg hover:scale-[1.03] hover:brightness-110 transition-all duration-200 uppercase tracking-[0.08em] opacity-0"
          >
            Explore the Infrastructure
          </a>
          <Link
            to="/about-pwrx"
            className="hero-cta font-body text-[14px] font-medium text-[#00D4FF] border border-[#00D4FF]/40 px-8 py-3.5 rounded-lg hover:bg-[rgba(0,212,255,0.12)] hover:border-[#00D4FF] transition-all duration-200 opacity-0"
          >
            Why PWRX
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
