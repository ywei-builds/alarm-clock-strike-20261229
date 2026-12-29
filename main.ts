import { mkdir, writeFile } from "node:fs/promises";

const line = "I went on strike at 6:07 after you snoozed me with your phone, so I let your coffee get cold and your boss get curious—guess who’s late now?";

async function writeEntry(directory: string): Promise<void> {
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/entry.txt`, `${line}\n`, "utf8");
}

try {
  await writeEntry("/output");
} catch {
  await writeEntry("./output");
}
