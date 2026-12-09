import React, { useRef, useState } from "react";

import style from "./Tooling.module.scss";
import accent from "../../styles/accent.module.scss";
import lanes from "../../data/tooling.json";
// Written by scripts/sync-tooling.mjs from github.com/PlatypusIV/AI-tooling; don't edit by hand.
import synced from "../../data/tooling.generated.json";
import { countLabel } from "../../utils";
import Tags from "../Tags/Tags";
import ToolModal, { type Card, type OpenTool } from "./ToolModal";

const cardsByLane = synced.lanes as Record<string, Card[]>;

const accentNode = { color: "var(--acc)" };

const art: Record<string, JSX.Element> = {
  skills: <><rect x="34" y="14" width="72" height="62"/><path d="M46 30h48M46 42h48M46 54h30"/><path d="M106 45h44M144 39l6 6-6 6"/><circle cx="182" cy="45" r="22"/><circle cx="182" cy="45" r="7" fill="currentColor" stroke="none" style={accentNode}/></>,
  agents: <><polygon points="120,19 142.5,32 142.5,58 120,71 97.5,58 97.5,32"/><circle cx="120" cy="45" r="7" fill="currentColor" stroke="none" style={accentNode}/><path d="M56 26L97 37M184 30L143 38M172 76L140 60" strokeDasharray="4 5"/><circle cx="50" cy="25" r="6"/><circle cx="190" cy="29" r="6"/><circle cx="177" cy="78" r="6"/></>,
  mcp: <><rect x="26" y="16" width="64" height="16"/><rect x="26" y="37" width="64" height="16"/><rect x="26" y="58" width="64" height="16"/><path d="M36 24h.01M36 45h.01M36 66h.01" strokeWidth="4" strokeLinecap="round"/><path d="M90 45h30M120 45L170 20M120 45h52M120 45l50 25"/><rect x="170" y="12" width="16" height="16"/><rect x="172" y="37" width="16" height="16"/><rect x="170" y="62" width="16" height="16"/></>,
  pipes: <><circle cx="30" cy="45" r="13"/><circle cx="90" cy="45" r="13"/><circle cx="150" cy="45" r="13"/><circle cx="210" cy="45" r="13" fill="currentColor" style={accentNode}/><path d="M44 45h30M68 39l6 6-6 6M104 45h30M128 39l6 6-6 6M164 45h30M188 39l6 6-6 6"/><path d="M150 59v14H90V59" strokeDasharray="4 5"/></>,
};

// Collapsed until its card is hovered or focused (see .reveal in the stylesheet).
function Reveal({ text }: { text: string }): JSX.Element {
  return <div className={style.reveal}><div><p>{text}</p></div></div>;
}

const countWord: Record<string, string> = { skills: "skill", agents: "agent", mcp: "server", pipes: "pipeline" };
const laneLabel: Record<string, string> = { skills: "Skill", agents: "Agent", mcp: "MCP server", pipes: "Agentic pipeline" };

export default function Tooling(): JSX.Element {
  const [open, setOpen] = useState<OpenTool | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  // A click anywhere on a card except its links opens the details; this also catches the title
  // button (mouse, Enter/Space). On a grouped card a click on a member row opens that member's tab.
  function onCardClick(e: React.MouseEvent<HTMLDivElement>, card: Card, laneKey: string, accentClass: string): void {
    const target = e.target as HTMLElement;
    if (target.closest("a")) return;
    const row = target.closest<HTMLElement>("[data-m]");
    opener.current = e.currentTarget.querySelector("h4 button");
    setOpen({ card, kind: laneLabel[laneKey], accent: accentClass, tab: row ? Number(row.dataset.m) : 0 });
  }

  return (
    <section className={style.tooling} id="tooling">
      <div className={style.wrap}>
        <h2 className="rv">AI <span>tooling</span></h2>
        <p className={`${style.lead} rv`}>
          The skills and agents I build to make AI-assisted development faster and more reliable.{" "}
          All of them are open source in my <a href={synced.repo} target="_blank" rel="noopener noreferrer">AI-tooling repo ↗</a>
        </p>
        <div className={style.lanes}>
          {/* Lanes with no entries yet (MCP servers, Agentic pipelines) appear once the AI-tooling repo has some. */}
          {lanes.map((lane) => ({ lane, cards: cardsByLane[lane.key] ?? [] })).filter(({ cards }) => cards.length).map(({ lane, cards }) => {
            const toolCount = cards.reduce((n, card) => n + card.members.length, 0);
            return (
              <div key={lane.key} className={`${style.lane} ${accent[lane.accent]} rv`}>
                <div className={style.art}><div className={style.cut}><div className={style.in}>
                  <svg viewBox="0 0 240 90" aria-hidden="true">{art[lane.key]}</svg>
                </div></div></div>
                <h3>{lane.title}<span className={accent.count}>{countLabel(toolCount, countWord[lane.key])}</span></h3>
                <p>{lane.desc}</p>
                {cards.map((card) => (
                  // Compact by default; hover, or focus on the title button, reveals the descriptions.
                  <div key={card.title} className={style.tool} onClick={(e): void => onCardClick(e, card, lane.key, accent[lane.accent])}>
                    <div className={style.cut}><div className={style.in}>
                      {card.members.length === 1 ? (
                        <>
                          <div className={style.top}>
                            <h4><button type="button" aria-haspopup="dialog">{card.title}</button></h4>
                            <a href={card.members[0].url} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                          </div>
                          <Tags tags={card.tags} className={style.tags} />
                          <Reveal text={card.members[0].summary} />
                        </>
                      ) : (
                        <>
                          <div className={style.top}>
                            <h4><button type="button" aria-haspopup="dialog">{card.title}</button></h4>
                            <svg className={style.chev} viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                          </div>
                          <ul className={style.members}>
                            {card.members.map((m, i) => (
                              <li key={m.name} data-m={i}>
                                <a href={m.url} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`}>{m.name} ↗</a>
                                <Reveal text={m.summary} />
                              </li>
                            ))}
                          </ul>
                          <Tags tags={card.tags} className={style.tags} />
                        </>
                      )}
                    </div></div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <ToolModal
        open={open}
        repo={synced.repo}
        onTab={(tab): void => setOpen((o) => o && { ...o, tab })}
        onClose={(): void => opener.current?.focus()}
      />
    </section>
  );
}
