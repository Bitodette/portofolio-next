import { beak, goggles, shards } from "../data/mascot";

export default function MascotParts() {
  return (
    <>
      {shards.map((shard) => (
        <polygon
          key={shard.points}
          data-shard=""
          points={shard.points}
          className={shard.tone === "ink" ? "fill-ink" : "fill-frost"}
        />
      ))}
      <g data-goggles="">
        {goggles.map((points) => (
          <polygon key={points} points={points} className="fill-ink" />
        ))}
      </g>
      <g data-beak="">
        {beak.map((points) => (
          <polygon key={points} points={points} className="fill-beak" />
        ))}
      </g>
    </>
  );
}
