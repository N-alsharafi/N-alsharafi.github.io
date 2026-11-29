import Prose from "@/components/Prose";
import Scene from "@/components/Scene";
import missionsData from "@/data/side-missions.json";
import { pad } from "@/lib/format";
import { seq } from "@/lib/stage";
import type { SideMission } from "@/types";

const missions = missionsData as SideMission[];

/**
 * Width of one crossfade, as a fraction of the act's pinned scroll.
 *
 * At this act's length that is ~110px - about one wheel notch, so the light
 * hands over between entries across a gesture instead of jumping between them.
 */
const STEP_FADE = 0.12;

/**
 * Act 05. Both missions stand in the frame; the scroll moves the light down
 * them. Two short entries, so the act buys half a screen per entry and no more.
 */
export default function Missions() {
  return (
    <Scene id="missions" act="missions" num="05" title="Side Missions" meta={`${missions.length} entries`} len="100vh">
      <span className="ghost ghost--tr" aria-hidden="true">
        05
      </span>

      <div className="missions">
        {missions.map((mission, index) => (
          <article
            className="mission"
            key={mission.id}
            data-step
            data-at={seq(index, missions.length, STEP_FADE)}
            data-fade={String(STEP_FADE)}
          >
            <p className="mission__num num">
              {pad(index + 1)} / {pad(missions.length)}
            </p>
            <div>
              <h3 className="mission__title">{mission.title}</h3>
              {mission.date ? <p className="mission__date num">{mission.date}</p> : null}
              {mission.description ? <Prose text={mission.description} /> : null}
              {mission.link ? (
                <p className="out-links">
                  <a className="link link--out" href={mission.link} target="_blank" rel="noopener noreferrer">
                    Learn More
                  </a>
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Scene>
  );
}
