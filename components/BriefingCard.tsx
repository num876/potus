const BriefingCard = ({ activeFiles }: { activeFiles: string[] }) => {
  return (
    <div className="p-4 border-t border-border flex-1 overflow-y-auto min-h-[200px]">
      <h2 className="font-mono text-xs uppercase tracking-widest text-secondary mb-4">Active Files</h2>
      <div className="space-y-3">
        {activeFiles.map(file => (
          <div key={file} className="bg-background border border-border p-3 rounded hover:border-info/50 transition-colors cursor-pointer group">
            <div className="flex justify-between items-center">
              <span className="font-mono text-xs text-primary uppercase">{file.replace('-', ' ')}</span>
              <span className="w-2 h-2 rounded-full bg-alert group-hover:animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BriefingCard;
