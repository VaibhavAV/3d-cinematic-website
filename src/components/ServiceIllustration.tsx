import { useId } from 'react'

function BrowserScene() {
  return <g transform="translate(92 48) matrix(1 -.08 .13 1 0 0)">
    <rect x="18" y="-13" width="252" height="144" rx="9" fill="var(--art-detail)" />
    <rect width="252" height="144" rx="9" />
    <path d="M0 23h252" />
    {[12,22,32].map(x => <circle key={x} cx={x} cy="12" r="2" fill="currentColor" />)}
    <path d="M18 48h64m-64 10h41m-41 22h48" opacity=".7" />
    <g transform="translate(165 78)" fill="none">
      {[0,35,70,105,140].map(a => <ellipse key={a} rx="48" ry="18" transform={`rotate(${a})`} />)}
    </g>
    <g transform="translate(-31 94)" className="svc-float">
      <rect width="124" height="56" rx="6" fill="var(--art-detail)" />
      <text x="12" y="22" stroke="none" fill="currentColor" fontFamily="monospace" fontSize="14">{' <main>'}</text>
      <path d="M17 33h26m6 0h41m-65 9h47" />
    </g>
  </g>
}

function PhoneScene() {
  return <g transform="translate(117 35) rotate(-12 100 82) skewY(3)">
    {[false,true].map(front => <g key={String(front)} transform={front ? 'translate(96 6)' : 'translate(0 1)'} className={front ? 'svc-phone' : undefined}>
      <rect x="4" y="4" width="93" height="163" rx="16" fill="var(--art-detail)" />
      <rect width="93" height="163" rx="16" />
      <path d="M34 9h24m-19 145h15" strokeWidth="3" strokeLinecap="round" />
      {front ? <g><circle cx="46" cy="61" r="24" fill="none" strokeWidth="7" opacity=".3" />
        <path d="M46 37a24 24 0 1 1-22 32" fill="none" strokeWidth="7" />
        <path d="M20 106h53m-53 11h36m-36 10h46" /></g> :
        <g><path d="M13 38h44m-44 10h27" />
          <path d="m13 94 17-18 11 9 16-25 20 7" fill="none" strokeWidth="3" />
          {[0,1,2].map(i => <rect key={i} x={14+i*23} y="112" width="17" height="20" rx="4" />)}</g>}
    </g>)}
  </g>
}

function SearchScene() {
  return <g transform="translate(84 47) skewY(-4)">
    <rect x="14" y="22" width="232" height="127" rx="8" />
    <path d="M33 65h188m-188 26h188m-188 26h188" opacity=".2" />
    <path d="m34 126 36-13 29 4 35-31 22 6 54-48" strokeWidth="3" fill="none" />
    <rect x="-8" y="0" width="194" height="35" rx="17" fill="var(--art-detail)" />
    <circle cx="10" cy="16" r="5" /><path d="m14 20 4 4m13-7h94" />
    <g className="svc-float">
      <path d="m232 105 22 24" strokeWidth="10" strokeLinecap="round" />
      <circle cx="209" cy="82" r="33" fill="var(--art-detail)" strokeWidth="5" />
      <path d="m186 95 15-16 10 4 17-22m-12 1 12-1-1 12" fill="none" strokeWidth="3" />
    </g>
  </g>
}

function CampaignScene() {
  return <g transform="translate(69 53) skewY(4)">
    <rect x="20" y="8" width="209" height="125" rx="8" />
    <path d="M20 32h209m-194-12h45" />
    {[27,42,34,55,68].map((h,i) => <rect key={i} x={42+i*18} y={115-h} width="10" height={h} rx="2" fill="currentColor" opacity={.36+i*.13} />)}
    <g fill="none"><circle cx="178" cy="79" r="21" opacity=".3" strokeWidth="8" />
      <path d="M178 58a21 21 0 1 1-20 27" strokeWidth="8" />
      <path d="M230 70h16q10 0 10-10v-33q0-10 10-10h10m-46 53h46m-46 0h16q10 0 10 10v32q0 10 10 10h10" strokeDasharray="3 3" /></g>
    {[17,70,122].map((y,i) => <g key={y} transform={`translate(286 ${y})`}>
      <circle r="15" /><path d={['m-7-4 7 5 7-5m-14-1h14v10h-14z','m-4-6 10 6-10 6z','M-7-5h14v8H0l-4 4V3h-3z'][i]} fill="none" />
    </g>)}
  </g>
}

const scenes = [BrowserScene, PhoneScene, SearchScene, CampaignScene] as const

export function ServiceIllustration({ index }: { index: number }) {
  const gradient = useId()
  const Scene = scenes[index]
  return <svg className="svc-art" viewBox="0 0 440 226" aria-hidden="true" focusable="false">
    <defs><linearGradient id={gradient} x2="1" y2="1" gradientUnits="objectBoundingBox">
      <stop stopColor="var(--art-start)" /><stop offset="1" stopColor="var(--art-end)" />
    </linearGradient></defs>
    <g fill="none" stroke="currentColor" opacity=".19" transform="rotate(-12 220 120)">
      <ellipse cx="220" cy="125" rx="195" ry="64" strokeDasharray="2 6" />
      <path d="M29 125h12m-6-6v12m359-11h12m-6-6v12" />
    </g>
    <g className="svc-model" fill={`url(#${gradient})`} stroke="currentColor" strokeLinejoin="round"><Scene /></g>
  </svg>
}
