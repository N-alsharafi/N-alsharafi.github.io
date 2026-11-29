import { useState } from "react";
import type { CSSProperties } from "react";

import ProjectPlate from "@/components/ProjectPlate";
import Prose from "@/components/Prose";
import Scene from "@/components/Scene";
import projectsData from "@/data/projects.json";
import { byEndDateDesc, formatRange, pad } from "@/lib/format";
import type { Project } from "@/types";

const selected = (projectsData as Project[]).filter((project) => project.featured).sort(byEndDateDesc);
const COUNT = selected.length;

/**
 * Where each project rides, as a share of the sheet. Newest nearest the machine,
 * oldest on the outer ring, so the years read outward from the laptop. Laid out
 * by hand, like the drawings: the rings are ellipses, so a dot is placed by eye
 * rather than by arithmetic.
 */
const ORBIT: { x: string; y: string }[] = [
  { x: "67%", y: "44%" },
  { x: "33%", y: "44%" },
  { x: "79%", y: "58%" },
  { x: "21%", y: "58%" },
  { x: "90%", y: "38%" },
  { x: "10%", y: "38%" },
];

/**
 * Act 03, the orbit. The featured projects circle the machine that turned them
 * out. Pointing at a dot turns it and names that project on the machine's
 * screen; clicking the machine opens the whole record over it. A dot clicks too,
 * for a phone, where there is no pointer to point with.
 *
 * The act pins for two screens, like the experience band: long enough to pick a
 * project and read it before the page moves on, and no longer.
 */
export default function SelectedWork() {
  // the project the machine is showing, and whether its record is up
  const [current, setCurrent] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  const project = current === null ? null : selected[current];
  const record = open ? project : null;

  return (
    <Scene id="work" act="work" num="03" title="Featured Projects" meta={`${COUNT} selected`} len="200vh">
      <div
        className="orbit"
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        {/* the sheet is the way out of a record: the machine it opens from is
            under the record once it is up */}
        <div className="orbit__field" onClick={() => setOpen(false)}>
          <div className="orbit__rings" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <button
            type="button"
            className="orbit__hub"
            disabled={current === null}
            aria-expanded={open}
            aria-controls="orbit-card"
            aria-label={project ? `Open the record for ${project.title}` : "No project picked yet"}
            onClick={(event) => {
              event.stopPropagation();
              setOpen((was) => !was);
            }}
          >
            <span className="hub__screen">
              <span className="hub__hint num">{project ? project.title : "point at a project"}</span>
            </span>
            <span className="hub__base" />
          </button>
        </div>

        <ul className="orbit__nodes">
          {selected.map((item, index) => {
            const spot = ORBIT[index] ?? ORBIT[0];

            return (
              <li
                className="node"
                key={item.id}
                data-active={current === index ? "true" : undefined}
                style={{ "--x": spot.x, "--y": spot.y } as CSSProperties}
                onMouseEnter={() => setCurrent(index)}
                onFocus={() => setCurrent(index)}
              >
                <button
                  type="button"
                  className="node__dot"
                  aria-expanded={open && current === index}
                  aria-controls="orbit-card"
                  aria-label={`Project ${pad(index + 1)}: ${item.title}`}
                  onClick={() => {
                    setCurrent(index);
                    setOpen(true);
                  }}
                >
                  <span className="node__num num">{pad(index + 1)}</span>
                  <span className="node__name">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {record ? (
          <article className="orbit__card" id="orbit-card" aria-label={`Record: ${record.title}`}>
            <div className="orbit__top">
              <p className="orbit__count num">
                {pad((current ?? 0) + 1)} / {pad(COUNT)}
              </p>
              <button type="button" className="orbit__close num" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>

            <div className="orbit__head">
              {/* keyed, so the next project's drawing is drawn rather than
                  inherited from the one before it */}
              <span className="orbit__art fig-frame" key={record.id} aria-hidden="true">
                <ProjectPlate project={record} />
              </span>

              <div className="orbit__id">
                <h3 className="orbit__title">{record.title}</h3>
                <p className="orbit__meta num">{formatRange(record.startDate, record.endDate)}</p>
                <ul className="tags">
                  {record.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Prose text={record.description} />

            {record.github || record.demo ? (
              <p className="out-links">
                {record.github ? (
                  <a className="link link--out" href={record.github} target="_blank" rel="noopener noreferrer">
                    Repository
                  </a>
                ) : null}
                {record.demo ? (
                  <a className="link link--out" href={record.demo} target="_blank" rel="noopener noreferrer">
                    Live
                  </a>
                ) : null}
              </p>
            ) : null}
          </article>
        ) : null}
      </div>
    </Scene>
  );
}
