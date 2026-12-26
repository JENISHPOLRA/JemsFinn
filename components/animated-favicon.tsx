"use client";

import { useEffect } from "react";

// polar bear on a bundle of notes: rest, lift paw, rest, blink
const FRAMES = [
  "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect x=\"3\" y=\"53\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#2f9e60\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"46\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#43b877\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"39\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#5fd08f\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"26\" y=\"39\" width=\"12\" height=\"22\" fill=\"#e8c87a\" stroke=\"#8a6a25\" stroke-width=\"1\"/><g fill=\"#fff\" stroke=\"#3b4a63\" stroke-width=\"1.8\"><ellipse cx=\"32\" cy=\"34\" rx=\"16\" ry=\"11\"/><circle cx=\"18\" cy=\"9\" r=\"6\"/><circle cx=\"46\" cy=\"9\" r=\"6\"/><circle cx=\"32\" cy=\"21\" r=\"17\"/><ellipse cx=\"20\" cy=\"40\" rx=\"7\" ry=\"5\"/><ellipse cx=\"44\" cy=\"40\" rx=\"7\" ry=\"5\"/></g><circle cx=\"25\" cy=\"21\" r=\"2.6\" fill=\"#141821\"/><circle cx=\"39\" cy=\"21\" r=\"2.6\" fill=\"#141821\"/><ellipse cx=\"32\" cy=\"28\" rx=\"7.5\" ry=\"5.5\" fill=\"#e6eefb\"/><ellipse cx=\"32\" cy=\"26\" rx=\"3.4\" ry=\"2.5\" fill=\"#141821\"/><path d=\"M28.5 30.5q3.5 2.5 7 0\" fill=\"none\" stroke=\"#141821\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>",
  "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect x=\"3\" y=\"53\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#2f9e60\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"46\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#43b877\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"39\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#5fd08f\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"26\" y=\"39\" width=\"12\" height=\"22\" fill=\"#e8c87a\" stroke=\"#8a6a25\" stroke-width=\"1\"/><g fill=\"#fff\" stroke=\"#3b4a63\" stroke-width=\"1.8\"><ellipse cx=\"32\" cy=\"34\" rx=\"16\" ry=\"11\"/><circle cx=\"18\" cy=\"9\" r=\"6\"/><circle cx=\"46\" cy=\"9\" r=\"6\"/><circle cx=\"32\" cy=\"21\" r=\"17\"/><ellipse cx=\"20\" cy=\"40\" rx=\"7\" ry=\"5\"/><ellipse cx=\"44\" cy=\"35\" rx=\"7\" ry=\"5\"/></g><circle cx=\"25\" cy=\"21\" r=\"2.6\" fill=\"#141821\"/><circle cx=\"39\" cy=\"21\" r=\"2.6\" fill=\"#141821\"/><ellipse cx=\"32\" cy=\"28\" rx=\"7.5\" ry=\"5.5\" fill=\"#e6eefb\"/><ellipse cx=\"32\" cy=\"26\" rx=\"3.4\" ry=\"2.5\" fill=\"#141821\"/><path d=\"M28.5 30.5q3.5 2.5 7 0\" fill=\"none\" stroke=\"#141821\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>",
  "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect x=\"3\" y=\"53\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#2f9e60\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"46\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#43b877\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"39\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#5fd08f\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"26\" y=\"39\" width=\"12\" height=\"22\" fill=\"#e8c87a\" stroke=\"#8a6a25\" stroke-width=\"1\"/><g fill=\"#fff\" stroke=\"#3b4a63\" stroke-width=\"1.8\"><ellipse cx=\"32\" cy=\"34\" rx=\"16\" ry=\"11\"/><circle cx=\"18\" cy=\"9\" r=\"6\"/><circle cx=\"46\" cy=\"9\" r=\"6\"/><circle cx=\"32\" cy=\"21\" r=\"17\"/><ellipse cx=\"20\" cy=\"40\" rx=\"7\" ry=\"5\"/><ellipse cx=\"44\" cy=\"40\" rx=\"7\" ry=\"5\"/></g><circle cx=\"25\" cy=\"21\" r=\"2.6\" fill=\"#141821\"/><circle cx=\"39\" cy=\"21\" r=\"2.6\" fill=\"#141821\"/><ellipse cx=\"32\" cy=\"28\" rx=\"7.5\" ry=\"5.5\" fill=\"#e6eefb\"/><ellipse cx=\"32\" cy=\"26\" rx=\"3.4\" ry=\"2.5\" fill=\"#141821\"/><path d=\"M28.5 30.5q3.5 2.5 7 0\" fill=\"none\" stroke=\"#141821\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>",
  "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect x=\"3\" y=\"53\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#2f9e60\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"46\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#43b877\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"3\" y=\"39\" width=\"58\" height=\"8\" rx=\"2\" fill=\"#5fd08f\" stroke=\"#14532d\" stroke-width=\"1.2\"/><rect x=\"26\" y=\"39\" width=\"12\" height=\"22\" fill=\"#e8c87a\" stroke=\"#8a6a25\" stroke-width=\"1\"/><g fill=\"#fff\" stroke=\"#3b4a63\" stroke-width=\"1.8\"><ellipse cx=\"32\" cy=\"34\" rx=\"16\" ry=\"11\"/><circle cx=\"18\" cy=\"9\" r=\"6\"/><circle cx=\"46\" cy=\"9\" r=\"6\"/><circle cx=\"32\" cy=\"21\" r=\"17\"/><ellipse cx=\"20\" cy=\"40\" rx=\"7\" ry=\"5\"/><ellipse cx=\"44\" cy=\"40\" rx=\"7\" ry=\"5\"/></g><path d=\"M22 21h6M36 21h6\" stroke=\"#141821\" stroke-width=\"2\" stroke-linecap=\"round\"/><ellipse cx=\"32\" cy=\"28\" rx=\"7.5\" ry=\"5.5\" fill=\"#e6eefb\"/><ellipse cx=\"32\" cy=\"26\" rx=\"3.4\" ry=\"2.5\" fill=\"#141821\"/><path d=\"M28.5 30.5q3.5 2.5 7 0\" fill=\"none\" stroke=\"#141821\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>"
];

export default function AnimatedFavicon() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // our own link goes last, so the browser uses it over the static icon
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    document.head.appendChild(link);
    let frame = 0;
    const show = () => {
      link.href = `data:image/svg+xml,${encodeURIComponent(FRAMES[frame++ % FRAMES.length])}`;
    };
    show();
    const timer = setInterval(show, 700);
    return () => {
      clearInterval(timer);
      link.remove();
    };
  }, []);

  return null;
}
