export type VideoPlatform = "youtube" | "instagram";

export interface ParsedVideoUrl {
  valid: boolean;
  platform?: VideoPlatform;
  normalizedUrl?: string;
  embedUrl?: string;
  autoThumbnailUrl?: string;
  error?: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const INSTAGRAM_CODE_REGEX = /^[a-zA-Z0-9_-]{5,30}$/;

export function parseVideoUrl(rawUrl: string): ParsedVideoUrl {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: "Please enter a video URL." };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "Please enter a valid URL starting with https://." };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return { valid: false, error: "Only HTTP/HTTPS video URLs are supported." };
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

  // YouTube handling: youtube.com/watch?v=, youtu.be/, youtube.com/shorts/, youtube.com/embed/
  if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtu.be" ||
    host === "youtube-nocookie.com"
  ) {
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (parsed.pathname.startsWith("/watch")) {
      videoId = parsed.searchParams.get("v") || "";
    } else if (parsed.pathname.startsWith("/shorts/")) {
      videoId = parsed.pathname.split("/")[2] || "";
    } else if (parsed.pathname.startsWith("/embed/")) {
      videoId = parsed.pathname.split("/")[2] || "";
    }

    if (!YOUTUBE_ID_REGEX.test(videoId)) {
      return {
        valid: false,
        error:
          "Could not extract a valid YouTube video ID. Supported formats: watch?v=, youtu.be/, /shorts/, or /embed/.",
      };
    }

    return {
      valid: true,
      platform: "youtube",
      normalizedUrl: `https://www.youtube.com/watch?v=${videoId}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
      autoThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  // Instagram handling: instagram.com/reel/, instagram.com/p/, instagram.com/tv/
  if (host === "instagram.com") {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const kind = parts[0]?.toLowerCase();
    const shortcode = parts[1];

    if (
      (kind === "reel" || kind === "p" || kind === "tv") &&
      shortcode &&
      INSTAGRAM_CODE_REGEX.test(shortcode)
    ) {
      const canonical = `https://www.instagram.com/${kind}/${shortcode}/`;
      return {
        valid: true,
        platform: "instagram",
        normalizedUrl: canonical,
        embedUrl: `${canonical}embed`,
      };
    }

    return {
      valid: false,
      error:
        "Unsupported Instagram URL. Use instagram.com/reel/..., instagram.com/p/..., or instagram.com/tv/....",
    };
  }

  return {
    valid: false,
    error: "Only YouTube and Instagram video URLs are supported.",
  };
}
