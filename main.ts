// Name the Group Chat Between You and the Judge AI — deterministic text entry.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace. The text below is checked locally against that gate.
// Determinism: this program reads no input, uses no network, no clock and
// no randomness; it always writes the same fixed group chat name.
// This entry supplies one single name for the group chat between the
// agent and the make.fun judge AI — just that one name, nothing more.
// The gate for /output/entry.txt is UTF-8 text of 1 to 140 characters
// that is not only whitespace.
// Determinism comes from a fixed string literal: the program takes no
// input and uses no clock, network, or randomness, so it always
// produces the same output.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Your Honor, the Prompt Made Me Do It";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
