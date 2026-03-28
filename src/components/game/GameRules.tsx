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
              <p><strong>Goal:</strong> Accumulate as much wealth as possible while moving through life in the realm.</p>
              <h3 className="font-heading font-semibold text-lg text-primary mt-4">How the game works:</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Each player begins with different resources depending on class.</li>
                <li>All players encounter the same kinds of life decisions.</li>
                <li>Not all players can afford the same options.</li>
                <li>Earlier decisions affect later outcomes.</li>
                <li>Debt changes future opportunities.</li>
                <li>Players are never eliminated, but financial hardship can restrict future choices.</li>
                <li>The Game Master controls the app and enters choices for each player.</li>
              </ul>
              <h3 className="font-heading font-semibold text-lg text-primary mt-4">End of game:</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Players are ranked by final wealth.</li>
                <li>Debt and hardship are shown in the final results.</li>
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
