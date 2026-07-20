import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/seal.svg')] bg-center bg-no-repeat opacity-5 pointer-events-none" />
      
      <div className="z-10 text-center w-full max-w-2xl">
        <h1 className="font-display text-4xl md:text-7xl font-bold mb-3 text-primary tracking-tight text-balance">POTUS Sim</h1>
        <p className="font-mono text-secondary mb-8 uppercase tracking-widest text-xs md:text-base">
          Narrative Simulation Engine • Alpha Build
        </p>
        
        <div className="space-y-4">
          <div className="border border-border bg-surface p-5 md:p-8 text-left hover:border-accent/50 active:border-accent/50 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <h2 className="font-display text-xl md:text-2xl font-bold mb-2 text-primary">Scenario: The Files</h2>
            <p className="text-secondary font-body mb-5 text-sm leading-relaxed">
              The Attorney General has informed you privately that the full Epstein client files are ready for declassification. Several names are prominent Republicans. Several are foreign nationals with active diplomatic relationships. The press has caught wind. You have 72 hours before a leak.
            </p>
            <Link 
              href="/oval/test-session-1" 
              className="inline-block bg-accent text-background font-bold px-5 py-3 font-mono text-sm uppercase hover:bg-accent/90 active:bg-accent/80 transition-colors w-full text-center md:w-auto"
            >
              Enter the Oval
            </Link>
          </div>

          <div className="border border-border bg-surface p-5 md:p-8 text-left opacity-50 relative">
            <h2 className="font-display text-xl md:text-2xl font-bold mb-2 text-primary">Scenario: The Israel Question</h2>
            <p className="text-secondary font-body mb-4 text-sm leading-relaxed">
              A ceasefire in Gaza is collapsing. Netanyahu is on the line. The Arab League has issued an ultimatum.
            </p>
            <span className="font-mono text-xs uppercase text-alert font-bold">Classified (Coming Soon)</span>
          </div>
        </div>
      </div>
    </main>
  );
}
