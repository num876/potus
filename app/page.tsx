import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/seal.svg')] bg-center bg-no-repeat opacity-5 pointer-events-none" />
      
      <div className="z-10 text-center max-w-2xl">
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-4 text-primary tracking-tight">POTUS Sim</h1>
        <p className="font-mono text-secondary mb-12 uppercase tracking-widest text-sm md:text-base">
          Narrative Simulation Engine • Alpha Build
        </p>
        
        <div className="space-y-6">
          <div className="border border-border bg-surface p-8 text-left hover:border-accent/50 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <h2 className="font-display text-2xl font-bold mb-2 text-primary">Scenario: The Files</h2>
            <p className="text-secondary font-body mb-6 text-sm">
              The Attorney General has informed you privately that the full Epstein client files are ready for declassification. Several names are prominent Republicans. Several are foreign nationals with active diplomatic relationships. The press has caught wind. You have 72 hours before a leak.
            </p>
            <Link 
              href="/oval/test-session-1" 
              className="inline-block bg-accent text-background font-bold px-6 py-3 font-mono text-sm uppercase hover:bg-accent/90 transition-colors"
            >
              Enter the Oval
            </Link>
          </div>

          <div className="border border-border bg-surface p-8 text-left opacity-50 relative">
            <h2 className="font-display text-2xl font-bold mb-2 text-primary">Scenario: The Israel Question</h2>
            <p className="text-secondary font-body mb-4 text-sm">
              A ceasefire in Gaza is collapsing. Netanyahu is on the line. The Arab League has issued an ultimatum.
            </p>
            <span className="font-mono text-xs uppercase text-alert font-bold">Classified (Coming Soon)</span>
          </div>
        </div>
      </div>
    </main>
  );
}
