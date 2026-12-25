import { useEffect } from "react";
import { useSeason } from "@/hooks/use-season";

const SCRIPT_FONT =
  "https://fonts.googleapis.com/css2?family=Kaushan+Script&display=swap";

const TITLE_PREFIX = {
  christmas: "Merry Christmas · ",
  newyear: "Happy New Year · ",
} as const;

/* Captured once, before anything seasonal touches the document. */
const baseTitle = typeof document !== "undefined" ? document.title : "";
const baseIcon =
  typeof document !== "undefined"
    ? document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.getAttribute("href") ?? "/favicon.jpg"
    : "/favicon.jpg";

/**
 * Swaps the tab icon and title for the season and loads the script face the
 * greeting uses. Puts everything back when the season ends.
 */
const SeasonalHead = () => {
  const season = useSeason();

  useEffect(() => {
    const head = document.head;
    const icon = head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    let touch = head.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"][data-seasonal]');

    if (!season) {
      if (icon) {
        icon.href = baseIcon;
        icon.type = "image/jpeg";
      }
      touch?.remove();
      document.title = baseTitle;
      delete document.documentElement.dataset.season;
      return;
    }

    if (icon) {
      icon.href = `/seasonal/favicon-${season}-32.png`;
      icon.type = "image/png";
    }
    if (!touch) {
      touch = document.createElement("link");
      touch.rel = "apple-touch-icon";
      touch.dataset.seasonal = "";
      head.appendChild(touch);
    }
    touch.href = `/seasonal/favicon-${season}-180.png`;

    document.title = TITLE_PREFIX[season] + baseTitle;
    document.documentElement.dataset.season = season;

    if (!head.querySelector("link[data-season-font]")) {
      const font = document.createElement("link");
      font.rel = "stylesheet";
      font.href = SCRIPT_FONT;
      font.dataset.seasonFont = "";
      head.appendChild(font);
    }
  }, [season]);

  return null;
};

export default SeasonalHead;
