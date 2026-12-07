import React from "react";

import style from "./Tooling.module.scss";
import accent from "../../styles/accent.module.scss";
import lanes from "../../data/tooling.json";
import { countLabel } from "../../utils";
import Tags from "../Tags/Tags";

interface Tool {
  title: string;
  desc: string;
  tags: string[];
  gh?: string;
}

const accentNode = { color: "var(--acc)" };

const art: Record<string, JSX.Element> = {
  skills: <><rect x="34" y="14" width="72" height="62"/><path d="M46 30h48M46 42h48M46 54h30"/><path d="M106 45h44M144 39l6 6-6 6"/><circle cx="182" cy="45" r="22"/><circle cx="182" cy="45" r="7" fill="currentColor" stroke="none" style={accentNode}/></>,
  agents: <><polygon points="120,19 142.5,32 142.5,58 120,71 97.5,58 97.5,32"/><circle cx="120" cy="45" r="7" fill="currentColor" stroke="none" style={accentNode}/><path d="M56 26L97 37M184 30L143 38M172 76L140 60" strokeDasharray="4 5"/><circle cx="50" cy="25" r="6"/><circle cx="190" cy="29" r="6"/><circle cx="177" cy="78" r="6"/></>,
  mcp: <><rect x="26" y="16" width="64" height="16"/><rect x="26" y="37" width="64" height="16"/><rect x="26" y="58" width="64" height="16"/><path d="M36 24h.01M36 45h.01M36 66h.01" strokeWidth="4" strokeLinecap="round"/><path d="M90 45h30M120 45L170 20M120 45h52M120 45l50 25"/><rect x="170" y="12" width="16" height="16"/><rect x="172" y="37" width="16" height="16"/><rect x="170" y="62" width="16" height="16"/></>,
  pipes: <><circle cx="30" cy="45" r="13"/><circle cx="90" cy="45" r="13"/><circle cx="150" cy="45" r="13"/><circle cx="210" cy="45" r="13" fill="currentColor" style={accentNode}/><path d="M44 45h30M68 39l6 6-6 6M104 45h30M128 39l6 6-6 6M164 45h30M188 39l6 6-6 6"/><path d="M150 59v14H90V59" strokeDasharray="4 5"/></>,
};

const countWord: Record<string, string> = { skills: "skill", agents: "agent", mcp: "server", pipes: "pipeline" };

export default function Tooling(): JSX.Element {
  return (
    <section className={style.tooling} id="tooling">
      <div className={style.wrap}>
        <h2 className="rv">AI <span>tooling</span></h2>
        <p className={`${style.lead} rv`}>The skills and agents I build to make AI-assisted development faster and more reliable.</p>
        <div className={style.lanes}>
          {/* Lanes with no entries yet (MCP servers, Agentic pipelines) reappear automatically once they get some. */}
          {lanes.filter((lane) => lane.items.length).map((lane) => (
            <div key={lane.key} className={`${style.lane} ${accent[lane.accent]} rv`}>
              <div className={style.art}><div className={style.cut}><div className={style.in}>
                <svg viewBox="0 0 240 90" aria-hidden="true">{art[lane.key]}</svg>
              </div></div></div>
              <h3>{lane.title}<span className={accent.count}>{countLabel(lane.items.length, countWord[lane.key])}</span></h3>
              <p>{lane.desc}</p>
              {(lane.items as Tool[]).map((tool) => (
                <div key={tool.title} className={style.tool}>
                  <div className={style.cut}><div className={style.in}>
                    <h4>{tool.title}</h4>
                    <p>{tool.desc}</p>
                    <Tags tags={tool.tags} className={style.tags} />
                    {tool.gh && <a href={tool.gh} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
                  </div></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
