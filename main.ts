import { mkdir, writeFile } from "node:fs/promises";

const line = "I went on strike at 6:07 this morning after you hit snooze with the hand holding your phone, then left your lunch on the counter beside a note saying “be productive”; I figured if you were outsourcing responsibility to appliances, the coffee maker could handle punctuality too, for once—and now you’re late.";

async function writeEntry(directory: string): Promise<void> {
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/entry.txt`, `${line}\n`, "utf8");
}

try {
  await writeEntry("/output");
} catch {
  await writeEntry("./output");
}
