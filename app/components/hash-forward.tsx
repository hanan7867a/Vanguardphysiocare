"use client";

import { useEffect } from "react";

/**
 * Old one-page links such as "/#therapy-plan" point at sections that now live on their own page.
 * The #fragment never reaches the server, so a 301 can't catch it: forward it here instead.
 * Anchors still present on the homepage (#services, #pain-relief, #faq, ...) are left alone.
 */
const moved: Record<string, string> = {
  "#therapy-plan": "/home-physiotherapy-lahore/#therapy-plan"
};

export default function HashForward() {
  useEffect(() => {
    const target = moved[window.location.hash];
    if (target) window.location.replace(target);
  }, []);
  return null;
}
