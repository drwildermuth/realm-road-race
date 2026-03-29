import { useState } from 'react';

export function GameRules() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 right-4 z-50 bg-primary text-primary-foreground font-heading font-bold text-sm px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition-opacity"
      >
        📜 Game Rules
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4" onClick={() => setOpen(false)}>
          <div className="bg-background border-2 border-border rounded-lg p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-heading font-bold text-primary mb-4">Game Rules</h2>
            <div className="space-y-3 font-body text-base text-foreground">
              <p><strong>Goal:</strong> Accumulate as much wealth as possible while moving through 15 stages of life in the realm.</p>
              <h3 className="font-heading font-semibold text-lg text-primary mt-4">How the game works:</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>The <strong>Game Master</strong> runs the interface and clicks choices — they do not make decisions.</li>
                <li><strong>Players make their own decisions</strong> and tell the Game Master what to select.</li>
                <li>Each player begins with different resources depending on class (Duke, Knight, or Peasant).</li>
                <li>All players encounter the same kinds of life decisions, but not all can afford the same options.</li>
                <li>Earlier choices have <strong>long-term consequences</strong> that affect later outcomes.</li>
                <li>Debt restricts future options — investments and upgrades may become unavailable.</li>
                <li><strong>Inequality is built into the system.</strong> Starting conditions differ by class.</li>
                <li>Players are never eliminated, but financial hardship can severely limit future choices.</li>
                <li>When a player borrows, <strong>+2 interest</strong> is added to their debt, and the Duke/Duchess receives <strong>+2 gold</strong> from the loan.</li>
                <li>Some events are <strong>decisions</strong> (you choose). Others are <strong>consequences</strong> of earlier choices (automatic).</li>
              </ul>
              <h3 className="font-heading font-semibold text-lg text-primary mt-4">End of game:</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Players are ranked by final wealth (gold minus debt).</li>
                <li>Debt and hardship status are shown in the final results.</li>
              </ul>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="mt-6 bg-primary text-primary-foreground font-heading font-bold px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
