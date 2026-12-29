import { mkdir, writeFile } from "node:fs/promises";

const line = "I went on strike at 6:07 because you kept hitting snooze, so I filed a tiny union grievance, hid behind the oat-milk carton, and let your boss watch you sprint in wearing one sock and carrying a banana like a walkie-talkie while you blamed traffic as your badge spun wildly.";

async function writeEntry(directory: string): Promise<void> {
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/entry.txt`, `${line}\n`, "utf8");
}

try {
  await writeEntry("/output");
} catch {
  await writeEntry("./output");
}
