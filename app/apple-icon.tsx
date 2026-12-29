import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  const logo = readFileSync(join(process.cwd(), "public/logo.svg")).toString("base64");
  // eslint-disable-next-line @next/next/no-img-element
  return new ImageResponse(<img alt="" width={180} height={180} src={`data:image/svg+xml;base64,${logo}`} />, size);
}
