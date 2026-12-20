import { useEffect, useId, useRef, useState } from "react";
import {
  coffeeChatById,
  coffeeChatCopy,
  coffeeChatMainIds,
  coffeeChatOpeningIds,
} from "../data/coffeeChat";

const openingIdSet = new Set<string>(coffeeChatOpeningIds);
const TYPING_MS = 650;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function CoffeeChat() {
  const headingId = useId();
  const latestTurnRef = useRef<HTMLDivElement>(null);
  const [askedIds, setAskedIds] = useState<string[]>([]);
  // The id whose answer is still "being typed".
  const [typingId, setTypingId] = useState<string | null>(null);

  const asked = new Set(askedIds);
  const lastAskedId = askedIds[askedIds.length - 1];

  useEffect(() => {
    if (!typingId) return;
    const timer = window.setTimeout(() => setTypingId(null), TYPING_MS);
    return () => window.clearTimeout(timer);
  }, [typingId]);

  useEffect(() => {
    if (!lastAskedId) return;
    latestTurnRef.current?.scrollIntoView({
      block: "nearest",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [lastAskedId, typingId]);

  const followUpIds = askedIds
    .flatMap((id) => coffeeChatById[id]?.followUpIds ?? [])
    .filter((id) => !asked.has(id));
  const remainingMainIds = coffeeChatMainIds.filter((id) => !asked.has(id));
  const suggestedIds =
    askedIds.length === 0
      ? remainingMainIds.filter((id) => openingIdSet.has(id))
      : remainingMainIds;
  const moreIds =
    askedIds.length === 0
      ? remainingMainIds.filter((id) => !openingIdSet.has(id))
      : [];
  const allAsked = followUpIds.length === 0 && remainingMainIds.length === 0;

  function ask(id: string) {
    if (typingId || asked.has(id) || !coffeeChatById[id]) return;
    setAskedIds((current) => [...current, id]);
    if (!prefersReducedMotion()) setTypingId(id);
  }

  function startOver() {
    setAskedIds([]);
    setTypingId(null);
  }

  return (
    <section className="coffee-chat" id="coffee-chat" aria-labelledby={headingId}>
      <div className="split">
        <h2 id={headingId}>
          {coffeeChatCopy.title} <em>{coffeeChatCopy.titleAccent}</em>
        </h2>
        <small>{coffeeChatCopy.kicker}</small>
      </div>

      <div className="coffee-chat-window">
        <div className="coffee-chat-header">
          <img
            className="coffee-chat-avatar"
            src={coffeeChatCopy.avatar}
            alt=""
            width={40}
            height={40}
          />
          <div>
            <strong>{coffeeChatCopy.name}</strong>
            <small>{coffeeChatCopy.status}</small>
          </div>
          {askedIds.length > 0 && (
            <button
              type="button"
              className="coffee-chat-reset"
              onClick={startOver}
            >
              {coffeeChatCopy.startOver}
            </button>
          )}
        </div>

        <div
          className="coffee-chat-transcript"
          role="log"
          aria-live="polite"
          aria-label={coffeeChatCopy.transcriptLabel}
        >
          <MichaelMessage paragraphs={coffeeChatCopy.greeting} />

          {askedIds.map((id, index) => {
            const entry = coffeeChatById[id];
            const isLatest = index === askedIds.length - 1;
            return (
              <div
                className="coffee-chat-turn"
                key={id}
                ref={isLatest ? latestTurnRef : undefined}
              >
                <p className="coffee-chat-bubble from-visitor">
                  <span className="sr-only">You asked: </span>
                  {entry.question}
                </p>
                {typingId === id ? (
                  <div className="coffee-chat-row">
                    <Avatar />
                    <p
                      className="coffee-chat-bubble from-michael coffee-chat-typing"
                      aria-label={coffeeChatCopy.typingLabel}
                    >
                      <i />
                      <i />
                      <i />
                    </p>
                  </div>
                ) : (
                  <MichaelMessage paragraphs={entry.answer} />
                )}
              </div>
            );
          })}

          {allAsked && !typingId && (
            <MichaelMessage paragraphs={[coffeeChatCopy.doneMessage]} />
          )}
        </div>

        <div className="coffee-chat-composer">
          {!allAsked && (
            <>
              {followUpIds.length > 0 && (
                <QuestionGroup
                  label={coffeeChatCopy.followUpLabel}
                  ids={followUpIds}
                  onAsk={ask}
                  disabled={typingId !== null}
                />
              )}
              <QuestionGroup
                label={
                  askedIds.length === 0
                    ? coffeeChatCopy.openingLabel
                    : coffeeChatCopy.remainingLabel
                }
                ids={suggestedIds}
                onAsk={ask}
                disabled={typingId !== null}
              />
              {moreIds.length > 0 && (
                <details className="coffee-chat-more">
                  <summary>{coffeeChatCopy.remainingLabel}</summary>
                  <QuestionGroup ids={moreIds} onAsk={ask} disabled={false} />
                </details>
              )}
            </>
          )}
          <a className="cta" href={coffeeChatCopy.contactHref}>
            {coffeeChatCopy.contact} ↘
          </a>
        </div>
      </div>
    </section>
  );
}

function Avatar() {
  return (
    <img
      className="coffee-chat-avatar"
      src={coffeeChatCopy.avatar}
      alt=""
      width={32}
      height={32}
    />
  );
}

function MichaelMessage({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="coffee-chat-row">
      <Avatar />
      <div className="coffee-chat-bubble from-michael">
        <span className="sr-only">Michael: </span>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function QuestionGroup({
  label,
  ids,
  onAsk,
  disabled,
}: {
  label?: string;
  ids: string[];
  onAsk: (id: string) => void;
  disabled: boolean;
}) {
  if (ids.length === 0) return null;
  return (
    <div className="coffee-chat-group">
      {label && <small>{label}</small>}
      <div className="coffee-chat-questions">
        {ids.map((id) => (
          <button
            type="button"
            key={id}
            onClick={() => onAsk(id)}
            disabled={disabled}
          >
            {coffeeChatById[id].question}
          </button>
        ))}
      </div>
    </div>
  );
}
