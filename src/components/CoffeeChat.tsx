import { useEffect, useId, useRef, useState } from "react";
import {
  coffeeChatById,
  coffeeChatCopy,
  coffeeChatMainIds,
  coffeeChatOpeningIds,
} from "../data/coffeeChat";

type ChatStatus = "open" | "ended";

const openingIdSet = new Set<string>(coffeeChatOpeningIds);

export default function CoffeeChat() {
  const headingId = useId();
  const transcriptRef = useRef<HTMLDivElement>(null);
  const latestTurnRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<ChatStatus>("open");
  const [askedIds, setAskedIds] = useState<string[]>([]);

  const asked = new Set(askedIds);
  const lastAskedId = askedIds[askedIds.length - 1];

  const followUpIds = askedIds.flatMap(
    (id) => coffeeChatById[id]?.followUpIds ?? [],
  ).filter((id) => !asked.has(id));

  const remainingMainIds = coffeeChatMainIds.filter((id) => !asked.has(id));
  const openingIds = remainingMainIds.filter((id) => openingIdSet.has(id));
  const laterMainIds = remainingMainIds.filter((id) => !openingIdSet.has(id));

  useEffect(() => {
    if (!lastAskedId) return;
    latestTurnRef.current?.focus();
  }, [lastAskedId, status]);

  function ask(id: string) {
    if (status === "ended" || asked.has(id) || !coffeeChatById[id]) return;
    setAskedIds((current) => [...current, id]);
  }

  function startOver() {
    setAskedIds([]);
    setStatus("open");
    transcriptRef.current?.focus();
  }

  function endConversation() {
    setStatus("ended");
  }

  return (
    <section className="coffee-chat" id="coffee-chat" aria-labelledby={headingId}>
      <div className="split">
        <h2 id={headingId}>
          {coffeeChatCopy.title} <em>{coffeeChatCopy.titleAccent}</em>
        </h2>
        <small>{coffeeChatCopy.kicker}</small>
      </div>

      <div className="coffee-chat-panel">
        <p className="coffee-chat-disclosure">{coffeeChatCopy.disclosure}</p>
        <p className="coffee-chat-intro">{coffeeChatCopy.intro}</p>

        <div
          className="coffee-chat-transcript"
          ref={transcriptRef}
          tabIndex={-1}
          aria-live="polite"
          aria-relevant="additions"
          aria-label={coffeeChatCopy.transcriptLabel}
        >
          {askedIds.map((id, index) => {
            const entry = coffeeChatById[id];
            const isLatest = index === askedIds.length - 1;
            return (
              <div
                className="coffee-chat-turn"
                key={id}
                ref={isLatest ? latestTurnRef : undefined}
                tabIndex={isLatest ? -1 : undefined}
              >
                <p className="coffee-chat-question">
                  <span>Question</span>
                  {entry.question}
                </p>
                <div className="coffee-chat-answer">
                  <span>Michael</span>
                  {entry.answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {status === "ended" ? (
          <p className="coffee-chat-ended">{coffeeChatCopy.ended}</p>
        ) : (
          <div className="coffee-chat-prompts">
            {followUpIds.length > 0 && (
              <QuestionGroup
                label={coffeeChatCopy.followUpLabel}
                ids={followUpIds}
                onAsk={ask}
              />
            )}
            {askedIds.length === 0 && openingIds.length > 0 && (
              <QuestionGroup
                label={coffeeChatCopy.openingLabel}
                ids={openingIds}
                onAsk={ask}
              />
            )}
            {askedIds.length > 0 && remainingMainIds.length > 0 && (
              <QuestionGroup
                label={coffeeChatCopy.remainingLabel}
                ids={remainingMainIds}
                onAsk={ask}
              />
            )}
            {askedIds.length === 0 && laterMainIds.length > 0 && (
              <QuestionGroup
                label={coffeeChatCopy.remainingLabel}
                ids={laterMainIds}
                onAsk={ask}
              />
            )}
          </div>
        )}

        <div className="coffee-chat-actions">
          <button
            type="button"
            className="coffee-chat-secondary"
            onClick={startOver}
          >
            {coffeeChatCopy.startOver}
          </button>
          <button
            type="button"
            className="coffee-chat-secondary"
            onClick={endConversation}
            disabled={status === "ended"}
          >
            {coffeeChatCopy.endConversation}
          </button>
          <a className="cta" href={coffeeChatCopy.contactHref}>
            {coffeeChatCopy.contact} ↘
          </a>
        </div>
      </div>
    </section>
  );
}

function QuestionGroup({
  label,
  ids,
  onAsk,
}: {
  label: string;
  ids: string[];
  onAsk: (id: string) => void;
}) {
  return (
    <div className="coffee-chat-group">
      <small>{label}</small>
      <div className="coffee-chat-questions">
        {ids.map((id) => (
          <button type="button" key={id} onClick={() => onAsk(id)}>
            {coffeeChatById[id].question}
          </button>
        ))}
      </div>
    </div>
  );
}
