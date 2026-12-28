import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function Icon() {
  const dot = (left: number, top: number, d: number, bg: string) => <div style={{ position: "absolute", left, top, width: d, height: d, borderRadius: d, background: bg }} />;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#16151e" }}>
      {dot(32, 32, 40, "#fff")}{dot(108, 32, 40, "#fff")}{dot(35, 45, 110, "#fff")}
      {dot(63, 85, 12, "#16151e")}{dot(105, 85, 12, "#16151e")}{dot(78, 108, 24, "#16151e")}
    </div>, size);
}
