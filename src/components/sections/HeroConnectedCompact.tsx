import Image from "next/image";

const channels = [
  { id: "google", path: "M330 119 C278 158 148 184 87 257", color: "#0A1F4D", x: 55, y: 253, w: 66, h: 72 },
  { id: "whatsapp", path: "M344 119 C310 158 225 188 190 257", color: "#1A9D72", x: 164, y: 253, w: 66, h: 72 },
  { id: "facebook", path: "M356 119 C344 162 317 207 306 257", color: "#4267B2", x: 272, y: 253, w: 67, h: 72 },
  { id: "instagram", path: "M368 119 C380 162 407 207 418 257", color: "#C54493", x: 381, y: 253, w: 66, h: 72 },
  { id: "insights", path: "M380 119 C414 158 499 188 526 257", color: "#6853CF", x: 489, y: 253, w: 67, h: 72 },
  { id: "phone", path: "M394 119 C446 158 577 184 636 257", color: "#6352C8", x: 598, y: 253, w: 68, h: 72 },
];

export function HeroConnectedCompact() {
  return (
    <div className="hero-ecosystem relative mx-auto aspect-video w-full max-w-[650px]">
      <Image
        src="/images/gui/saral-channel-ecosystem-clean.webp"
        alt="Saral One digital channels and automation tools"
        width={720}
        height={405}
        priority
        className="absolute inset-0 h-full w-full object-contain"
      />

      {channels.map((channel, index) => (
        <Image
          key={channel.id}
          src={`/images/gui/hero-channel-icons/${channel.id}.webp`}
          alt=""
          aria-hidden="true"
          width={channel.w}
          height={channel.h}
          className="hero-ecosystem__channel-icon"
          style={{
            left: `${(channel.x / 720) * 100}%`,
            top: `${(channel.y / 405) * 100}%`,
            width: `${(channel.w / 720) * 100}%`,
            height: `${(channel.h / 405) * 100}%`,
            animationDelay: `${index * 110}ms`,
          }}
        />
      ))}

      <div aria-hidden="true" className="hero-ecosystem__bubble">
        One dashboard. All connected.
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 720 405"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        preserveAspectRatio="none"
      >
        <circle className="hero-ecosystem__hub-wave" cx="360" cy="72" r="24" />
        {channels.map((channel, index) => (
          <g key={channel.id}>
            <path
              id={`hero-ecosystem-${channel.id}`}
              d={channel.path}
              pathLength="1"
              stroke={channel.color}
              strokeOpacity=".68"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="hero-ecosystem__connection"
              style={{ animationDelay: `${index * 90}ms` }}
            />
            <circle r="3.2" fill={channel.color} className="hero-ecosystem__bead">
              <animateMotion
                dur="8s"
                begin={`${0.45 + index * 0.08}s`}
                repeatCount="indefinite"
                keyTimes="0;0.34;0.48;1"
                keyPoints="0;1;1;0"
                calcMode="linear"
              >
                <mpath href={`#hero-ecosystem-${channel.id}`} />
              </animateMotion>
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}
