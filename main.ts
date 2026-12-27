// The router's excuse, delivered at the exact moment it matters: 99%.
// Node 22, standard library only. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PERCENT_AT_DROP = 99;
const MAX_CHARS = 180;

interface ExcuseParts {
  denial: string;
  moment: string;
  cause: string;
  verdict: string;
}

function buildExcuse(parts: ExcuseParts): string {
  const clauses: string[] = [];
  clauses.push(parts.denial);
  clauses.push(parts.moment);
  clauses.push(parts.cause);
  clauses.push(parts.verdict);
  return clauses.join(", ") + ".";
}

const excuse = buildExcuse({
  denial: "I didn't drop it — at " + PERCENT_AT_DROP + "%",
  moment: "your download's DHCP lease came up for renewal",
  cause: "it saw the new rent",
  verdict: "and moved out without a forwarding address",
});

function assertFitsTheGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the excuse must not be empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("the excuse must stay on one line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      "the excuse is " + text.length + " characters, over the " + MAX_CHARS + " cap",
    );
  }
}

assertFitsTheGate(excuse);

const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse, "utf8");
console.log(excuse);
console.log("(" + excuse.length + " characters, written to " + target + ")");
