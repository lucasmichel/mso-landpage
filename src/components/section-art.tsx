const servicePaths = {
  systems: 'M4 6h16v12H4z M8 10l-2 2 2 2m8-4 2 2-2 2m-3-5-2 6',
  automation: 'M13 2 5 13h6l-1 9 9-12h-6l1-8z',
  sites: 'M3 5h18v14H3z M3 9h18m-14 4h4m-4 3h7',
  apps: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 14h2',
};

export function ServiceIcon({ service }: { service: keyof typeof servicePaths }) {
  return (
    <span className="step__symbol" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" focusable="false">
        <path d={servicePaths[service]} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function WorkflowArt() {
  return (
    <div className="section-art section-art--workflow" aria-hidden="true">
      <svg viewBox="0 0 480 300" fill="none" focusable="false">
        <path className="section-art__orbit" d="M96 150a144 100 0 1 0 288 0 144 100 0 1 0-288 0Z" />
        <path className="section-art__route" d="M126 150h228M240 102V66m0 132v36" />
        <path className="section-art__signal" d="M126 150h228" />
        <circle cx="240" cy="64" r="4" fill="currentColor" />
        <circle cx="240" cy="236" r="4" fill="currentColor" />
        <g className="section-art__panel">
          <rect x="45" y="111" width="83" height="78" rx="18" />
          <path d="M70 138h33v20H84l-7 6v-6h-7z M78 145h17m-17 6h11" />
        </g>
        <g className="section-art__panel section-art__panel--core">
          <rect x="188" y="98" width="104" height="104" rx="26" />
          <path className="section-art__sparkle" d="M240 122c0 17 11 28 28 28-17 0-28 11-28 28 0-17-11-28-28-28 17 0 28-11 28-28Z" />
        </g>
        <g className="section-art__panel">
          <rect x="352" y="111" width="83" height="78" rx="18" />
          <path d="M374 136h39v29h-39z M374 143h39m-25 7-4 3 4 3m10-6 4 3-4 3m-4-7-3 8" />
        </g>
      </svg>
    </div>
  );
}

export function AudienceArt() {
  return (
    <div className="section-art section-art--audience" aria-hidden="true">
      <svg viewBox="0 0 480 300" fill="none" focusable="false">
        <path className="section-art__orbit" d="M88 155a152 97 0 1 0 304 0 152 97 0 1 0-304 0Z" />
        <path className="section-art__route" d="M49 226h382M90 242h300" />
        <g className="section-art__pin">
          <path d="M240 121s-23-22-23-36a23 23 0 0 1 46 0c0 14-23 36-23 36Z" />
          <circle cx="240" cy="85" r="7" />
        </g>
        <g className="section-art__panel">
          <path d="M70 166h96v60H70z M63 169l13-24h83l14 24z M92 180h24v18H92z M128 184h19v42h-19z" />
          <path d="M97 145l-5 24m26-24v24m21-24 5 24" />
        </g>
        <g className="section-art__panel section-art__panel--core">
          <path d="M184 145h112v81H184z M177 146l63-24 63 24z M200 161h17v16h-17z m63 0h17v16h-17z M227 188h26v38h-26z" />
        </g>
        <g className="section-art__panel">
          <path d="M314 158h96v68h-96z M319 142h86v16h-86z M330 180h24v19h-24z m37 0h22v46h-22z" />
          <path d="M357 150h10m-5-5v10" />
        </g>
        <path className="section-art__signal" d="M74 242h332" />
      </svg>
    </div>
  );
}
