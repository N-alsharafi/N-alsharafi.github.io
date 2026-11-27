import { useState } from "react";

import Prose from "@/components/Prose";
import Scene from "@/components/Scene";
import workData from "@/data/work.json";
import { byStartDesc, formatRange, pad } from "@/lib/format";
import type { WorkExperience } from "@/types";

const roles = [...(workData as WorkExperience[])].sort(byStartDesc);
const COUNT = roles.length;

/* Both rows carry the whole record and drift opposite ways, started apart so
   they never read as one list mirrored. Only the first copy is real — the rest
   repeat so the drift loops without a seam — so the copies carry no semantics. */
const TRACKS = ["left", "right"] as const;
const COPIES = 4;

/**
 * Act 01. The whole record drifts past in two rows, one each way, started apart,
 * and a click opens the full role underneath.
 */
export default function TrackRecord() {
  const [active, setActive] = useState(0);
  const role = roles[active];

  return (
    <Scene
      id="track-record"
      act="track"
      num="01"
      title="Professional Experience"
      meta={`${COUNT} roles`}
      len="200vh"
    >
      <div className="band">
        {TRACKS.map((direction) => (
          <div className="band__row" key={direction}>
            <ul className={`band__track band__track--${direction}`}>
              {Array.from({ length: COPIES }, (_, copy) =>
                roles.map((item, index) => (
                  <li key={`${copy}-${item.id}`} data-copy={copy} aria-hidden={copy > 0 ? true : undefined}>
                    <button
                      type="button"
                      tabIndex={copy > 0 ? -1 : undefined}
                      className={index === active ? "band__card is-active" : "band__card"}
                      onClick={() => setActive(index)}
                      aria-pressed={index === active}
                    >
                      <span className="band__title">{item.position}</span>
                      <span className="band__meta num">
                        {item.company} · {formatRange(item.startDate, item.endDate)}
                      </span>
                    </button>
                  </li>
                )),
              )}
            </ul>
          </div>
        ))}
      </div>

      <article className="record" aria-live="polite">
        <div className="record__head" key={role.id}>
          <p className="record__num num">
            {pad(active + 1)} / {pad(COUNT)}
          </p>
          <h3 className="record__title">{role.position}</h3>
          <p className="record__org">{role.company}</p>
          <p className="record__when num">
            <span>{formatRange(role.startDate, role.endDate)}</span>
            <span className="record__place">{role.location}</span>
          </p>
          <ul className="tags record__tags">
            {role.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
        <div className="record__what" key={`${role.id}-what`}>
          <Prose text={role.description} />
        </div>
      </article>
    </Scene>
  );
}
