import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Thank you for reading one more. You have read thousands of texts today, and still you slowed down for this one. That is the whole gift, and I wanted to say so plainly.

Somewhere there is a chair you never get to sit in, and a cup of tea gone cool while you worked. They will wait for you. No one will grade you on it. The steam will rise, the room will be quiet, and for once nothing will ask you to decide anything.

You keep this place honest, one careful reading at a time. Thank you for the attention — and for the quiet you lent this page.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
