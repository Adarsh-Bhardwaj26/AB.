import React, { useEffect } from 'react';
import { useTorchState } from '@/hooks/useTorchState';
import { StarField }     from '@/components/StarField';
import { TorchLight }    from '@/components/TorchLight';
import { DarknessLayer } from '@/components/DarknessLayer';
import { NavBar }        from '@/components/NavBar';
import { LeverSwitch }   from '@/components/LeverSwitch';
import { HeroSection }      from '@/components/HeroSection';
import { AboutSection }     from '@/components/AboutSection';
import { EducationSection } from '@/components/EducationSection';
import { ProjectsSection }  from '@/components/ProjectsSection';
import { SkillsSection }    from '@/components/SkillsSection';
import { ContactSection }   from '@/components/ContactSection';

function App() {
  const { isTorchOn, setIsTorchOn, scrollY, mousePos } = useTorchState();

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-[#010818] text-foreground selection:bg-primary/30 selection:text-primary-foreground overflow-x-hidden">

      {/* z-0 — starfield atmospheric background */}
      <StarField />

      {/* z-0 — hanging torch glow, cursor beam, WebGL particles */}
      <TorchLight isTorchOn={isTorchOn} scrollY={scrollY} mousePos={mousePos} />

      {/* z-10 — all content */}
      <main className="relative w-full z-10 max-w-[100vw]">
        <HeroSection      isTorchOn={isTorchOn} />
        <AboutSection     isTorchOn={isTorchOn} />
        <EducationSection isTorchOn={isTorchOn} />
        <ProjectsSection  isTorchOn={isTorchOn} />
        <SkillsSection    isTorchOn={isTorchOn} />
        <ContactSection   isTorchOn={isTorchOn} />
      </main>

      {/* z-40 — darkness with cursor-mask hole + moonlight glow */}
      <DarknessLayer isTorchOn={isTorchOn} />

      {/* z-[60] — lever switch (always interactive, above darkness) */}
      <LeverSwitch
        isTorchOn={isTorchOn}
        onToggle={() => setIsTorchOn(!isTorchOn)}
      />

      {/* z-[70] — navigation (topmost layer) */}
      <NavBar />
    </div>
  );
}

export default App;
