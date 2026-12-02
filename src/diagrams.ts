import type { Copy } from './content';

export function systemDiagram(c: Copy): string {
  return `<svg viewBox="0 0 360 330" fill="none" role="img" aria-label="${c.systemDescription}">
<g stroke="#41474b" stroke-width=".8"><path d="M180 22V306M31 163H329" stroke-dasharray="3 6"/><path d="M43 237L180 306L317 237M43 237V223M317 237V223"/><ellipse cx="180" cy="261" rx="133" ry="32" stroke-dasharray="2 5"/></g>
<g stroke="#727a7e" stroke-width="1"><path d="M65 221L180 164L295 221L180 278Z" fill="#24282c"/><path d="M65 221V237L180 294L295 237V221M180 278V294" fill="#191c1f"/><path d="M65 221L180 278L295 221M93 207L208 264M122 193L237 250M151 179L266 236M93 235L208 178M122 249L237 192M151 263L266 206" opacity=".6"/>
<path d="M65 145L180 88L295 145L180 202Z" fill="#24282c"/><path d="M65 145V161L180 218L295 161V145L180 202V218" fill="#191c1f"/>
<path d="M92 145L180 101L268 145L180 189Z"/><path d="M133 145L180 121L227 145L180 169Z" fill="#111315"/><path d="M180 101V121M268 145H227M180 189V169M92 145H133"/></g>
<g stroke="#b98560" stroke-width="1.2"><path d="M65 69L180 12L295 69L180 126Z" fill="#b98560" fill-opacity=".08"/><path d="M65 69V85L180 142L295 85V69L180 126V142" fill="#b98560" fill-opacity=".07"/><path d="M103 69L180 31L257 69L180 107Z"/><path d="M145 69L180 52L215 69L180 86Z" fill="#b98560" fill-opacity=".16"/><path d="M180 52V86M145 69H215"/><path stroke-dasharray="3 5" d="M180 142V169M180 218V248M65 85V145M295 85V145M65 161V221M295 161V221"/><circle cx="180" cy="248" r="3" fill="#b98560"/></g>
<g stroke="#b98560" stroke-width=".8"><path d="M257 49L299 28H340M268 145H335M266 250L310 272H340"/></g>
<g font-family="monospace" font-size="8" fill="#b98560"><text x="296" y="23">01 / API</text><text x="285" y="139">02 / ${c.logic}</text><text x="287" y="285">03 / ${c.data}</text></g>
<g font-family="monospace" font-size="8" fill="#969da1"><text x="13" y="117">+Z</text><path d="M23 145V121M23 145L42 155M23 145L4 155" stroke="#969da1"/></g>
</svg>`;
}

export function projectDiagram(labels: string[]): string {
  const nodes = [[42,27],[147,27],[147,83],[246,83]];
  const path = 'M78 27H111 M147 40V70 M183 83H210';
  return `<svg viewBox="0 0 290 110" role="img" aria-label="${labels.join(' → ')}">
    <path d="${path}" class="wire"/>
    ${nodes.map(([x,y],i) => `<g class="node ${i === 3 ? 'terminal' : ''}"><rect x="${x-36}" y="${y-13}" width="72" height="26"/><text x="${x}" y="${y+4}">${labels[i]}</text></g>`).join('')}
  </svg>`;
}
