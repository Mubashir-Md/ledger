type Event = {
  id: number;
  raw_text: string;
  created_at: string;
  source: string;
};

type Commitment = {
  id: number;
  title: string;
  description: string | null;
  type: string;
  status: string;
  created_at: string;
};

export type ReflectionResult = {
  honored: string[];
  untouched: string[];
  summary: string;
};

export function reflect(events: Event[], commitments: Commitment[]): ReflectionResult {
  const honored: string[] = [];
  const untouched: string[] = [];

  // Very naive keyword matching implementation (to be replaced by Cognee/LLM later)
  const eventTexts = events.map(e => e.raw_text.toLowerCase());

  for (const commitment of commitments) {
    // Check if the commitment title appears in any event text
    const titleTokens = commitment.title.toLowerCase().split(/\s+/).filter(t => t.length > 3);
    let isHonored = false;

    // If the full title is matched directly
    if (eventTexts.some(text => text.includes(commitment.title.toLowerCase()))) {
      isHonored = true;
    } else {
      // Or if any significant token is matched
      for (const text of eventTexts) {
        if (titleTokens.length > 0 && titleTokens.some(token => text.includes(token))) {
          isHonored = true;
          break;
        }
      }
    }

    if (isHonored) {
      honored.push(commitment.title);
    } else {
      untouched.push(commitment.title);
    }
  }

  // Generate a very simple, calm summary
  let summary = "";
  if (events.length === 0) {
    summary = "The day has been quiet so far. No events have been recorded.";
  } else if (honored.length === 0) {
    summary = "You've been active, but it seems your core commitments were left untouched today.";
  } else if (untouched.length === 0) {
    summary = "A beautifully balanced day. You honored every active commitment you made to yourself.";
  } else {
    summary = `You honored ${honored.length} commitment${honored.length > 1 ? 's' : ''}, with ${untouched.length} still waiting for your attention. Progress, not perfection.`;
  }

  return { honored, untouched, summary };
}
