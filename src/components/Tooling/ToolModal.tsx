import React, { useCallback, useEffect, useId, useRef } from "react";

import style from "./ToolModal.module.scss";
import hero from "../Hero/Hero.module.scss";
import NeonScrollbar from "../Scrollbar/NeonScrollbar";
import Tags from "../Tags/Tags";

export interface Member {
  name: string;
  summary: string;
  url: string;
  description?: string;
  tools?: string;
  model?: string;
  effort?: string;
  arg?: string;
  steps?: string[];
}

export interface Card {
  title: string;
  tags: string[];
  members: Member[];
}

// What the modal shows: a card, the lane it came from and the selected tab.
export interface OpenTool {
  card: Card;
  kind: string;
  accent: string;
  tab: number;
}

interface Props {
  open: OpenTool | null;
  repo: string;
  onTab: (tab: number) => void;
  onClose: () => void;
}

const ext = { target: "_blank", rel: "noopener noreferrer" };

function meta(m: Member): string[] {
  return [
    m.tools && `Tools: ${m.tools}`,
    m.model && (m.model === "inherit" ? "Inherits model" : `Model: ${m.model}`),
    m.effort && `Effort: ${m.effort}`,
    m.arg && `Args: ${m.arg}`,
  ].filter((t): t is string => !!t);
}

// Native <dialog> opened with showModal(): Esc, the close button and a backdrop click close it.
// It stays mounted with the last tool after closing so the close animation has content.
export default function ToolModal({ open, repo, onTab, onClose }: Props): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const getScroller = useCallback((): HTMLDivElement | null => scroller.current, []);

  useEffect(() => {
    const d = dialog.current;
    if (!open || !d || d.open) return;
    document.documentElement.classList.add("modal-open");
    d.showModal();
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [open]);

  const card = open?.card;
  const tabbed = !!card && card.members.length > 1;

  function selectTab(i: number): void {
    onTab(i);
    tabs.current[i]?.focus();
  }

  function onTabKey(e: React.KeyboardEvent, i: number): void {
    const n = card?.members.length ?? 0;
    const to = ({ ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault();
    selectTab(to);
  }

  return (
    <dialog
      ref={dialog}
      className={`${style.modal} ${open?.accent ?? ""}`}
      aria-labelledby={`${id}title`}
      onClick={(e): void => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onClose={(): void => { document.documentElement.classList.remove("modal-open"); onClose(); }}
    >
      {open && card && (<>
        <div className={style.cut}><div className={style.in} ref={scroller}>
          <header className={style.head}>
            <div>
              <span className={style.kind}>{open.kind}{tabbed && ` set · ${card.members.length} tools`}</span>
              <h3 id={`${id}title`}>{card.title}</h3>
            </div>
            <button className={style.x} type="button" aria-label="Close" onClick={(): void => dialog.current?.close()}>✕</button>
          </header>
          {tabbed && (
            <div className={style.tabs} role="tablist" aria-label={`Tools in ${card.title}`}>
              {card.members.map((m, i) => (
                <button
                  key={m.name}
                  ref={(el): void => { tabs.current[i] = el; }}
                  role="tab"
                  type="button"
                  id={`${id}t${i}`}
                  aria-controls={`${id}p${i}`}
                  aria-selected={i === open.tab}
                  tabIndex={i === open.tab ? 0 : -1}
                  onClick={(): void => selectTab(i)}
                  onKeyDown={(e): void => onTabKey(e, i)}
                >{m.name}</button>
              ))}
            </div>
          )}
          {card.members.map((m, i) => {
            const tags = meta(m);
            return (
              <section
                key={m.name}
                className={style.panel}
                id={`${id}p${i}`}
                hidden={i !== open.tab}
                {...(tabbed && { role: "tabpanel", "aria-labelledby": `${id}t${i}`, tabIndex: 0 })}
              >
                <p className={style.name}>{m.name}</p>
                <p className={style.sum}>{m.summary}</p>
                {m.description && <><h4>Use it when</h4><p className={style.desc}>{m.description}</p></>}
                {tags.length > 0 && <Tags tags={tags} className={style.tags} />}
                {m.steps && <><h4>How it works</h4><ol className={style.steps}>{m.steps.map((s) => <li key={s}>{s}</li>)}</ol></>}
                <div className={style.foot}>
                  <a className={`${hero.btn} ${hero.pri}`} href={m.url} {...ext}>Open this file on GitHub ↗</a>
                  <a className={`${hero.btn} ${hero.sec}`} href={repo} {...ext}>Browse the AI-tooling repo ↗</a>
                </div>
              </section>
            );
          })}
        </div></div>
        {/* Keyed by card so each card gets a fresh bar observing its own panels; the
            ResizeObserver syncs it once showModal() lays the dialog out and on tab switches. */}
        <NeonScrollbar key={card.title} target={getScroller} arrows className={style.sb} />
      </>)}
    </dialog>
  );
}
