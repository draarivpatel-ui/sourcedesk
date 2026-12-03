import {
  DISPATCHES,
  PROBE_METADATA,
  STAMP_LABELS,
} from "./sourcedesk-engine.js";

export function buildPrintGuideHtml() {
  const rows = DISPATCHES.map((d) => {
    const findings = d.keyProbes
      .map((k) => `Simulated fixture evidence, ${PROBE_METADATA[k].title}: ${d.probes[k].findingTag}. ${d.probes[k].summary}`)
      .join(" ");
    return `<tr><td>${d.code}</td><td>${d.headline}</td><td>${STAMP_LABELS[d.correctStamp]}</td><td>${findings}</td></tr>`;
  }).join("");
  return `
    <h2 class="print-guide-heading">Lateral Reading Field Guide</h2>
    <p class="print-guide-shortcuts">Desk keys: 1-4 run the four probes, V / M / F apply verdict stamps, N advances the wire queue.</p>
    <p class="print-guide-shortcuts">Simulation boundary: every dispatch, agency reading, impact metric and diagram in this field guide is a fictional embedded training fixture.</p>
    <table class="print-guide-table">
      <thead><tr><th>Code</th><th>Dispatch</th><th>Simulated Verdict</th><th>Simulated Fixture Findings</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}
