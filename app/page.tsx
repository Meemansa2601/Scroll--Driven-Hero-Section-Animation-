import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 font-sans cursor-default">
      <Hero />

      {/* Filler content to allow extra scrolling below the hero to see the ScrollTrigger complete */}
      <section className="h-screen bg-zinc-900 flex flex-col items-center justify-center border-t border-zinc-800 px-6 relative z-10">
        <div className="text-center max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-light text-zinc-300 mb-8 font-heading tracking-wide">Ready for the Future.</h2>
          <p className="text-lg md:text-xl text-zinc-500 mx-auto leading-relaxed">
            Keep scrolling back up to see the GSAP ScrollTrigger seamlessly reverse the animation. This fluid scroll behavior avoids layout thrashing by using will-change and transform properties directly.
          </p>
        </div>
      </section>

      {/* Another section for extra scroll room */}
      <section className="h-[50vh] bg-zinc-950 flex shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border-t border-zinc-900 relative z-20"></section>
    </main>
  );
}