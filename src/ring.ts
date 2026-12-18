/**
 * ring.ts — live posts and videos that belong to each geo-lever page
 * (the "corroboration ring"). Each page links out to its own posts and
 * embeds its own video, so the page, the posts and the video all point at
 * each other.
 *
 * Add an entry ONLY once the post/video is live and public. Never link a
 * private or unlisted video, and never a draft post.
 */
export interface RingVideo {
  id: string; // public video on @mhpainting-ltd only
  uploadDate: string; // ISO date from the YouTube API (snippet.publishedAt)
  title: string; // must match the YouTube title
  description: string; // first line of the YouTube description
}

export interface RingLinks {
  gbpPost?: string; // public Google post URL (searchUrl from the GBP API)
  linkedinPost?: string; // Max's personal-profile post URL
  facebookPost?: string;
  instagramPost?: string;
  video?: RingVideo;
}

// The geo-lever pages, in the order they cross-link each other.
export const RING_PAGES: { path: string; label: string }[] = [
  { path: "/dulux-accredited-painter-auckland/", label: "What Dulux Accredited actually checks" },
  { path: "/house-painters-millwater/", label: "House painting in Millwater" },
  { path: "/house-painting-rodney/", label: "House painting in Rodney" },
  { path: "/roof-painting-auckland/", label: "Roof painting in north Auckland" },
  { path: "/villa-painting-whangaparaoa/", label: "Villa painting on the Whangaparāoa Peninsula" },
];

export const RING: Record<string, RingLinks> = {
  "/dulux-accredited-painter-auckland/": {
    // localPosts/4838353422543723350, live since 2026-11-03.
    gbpPost: "https://local.google.com/place?id=7826564831162918593&use=posts&lpsid=CAIQACoeChxtc3BfaDpvNklYbTZXNnhVY1lUbUlyU3FxLVdB",
    // Video t4Gn-KyiZmQ, public on Max's channel since 2026-11-12 (YouTube
    // publishedAt 2026-11-12T11:54:35-08:00).
    video: { id: "t4Gn-KyiZmQ", uploadDate: "2026-11-12T19:54:35Z",
      title: "What Does Dulux Accredited Actually Check? | North Auckland Painter",
      description: "What a Dulux Accredited Painter has to have, what the accreditation doesn't cover, and how to find one in north Auckland without waiting to be matched." },
    // Facebook post on Max's Page, posted 2026-11-20.
    facebookPost: "https://www.facebook.com/890262937512763/posts/122145148221240802",
  },
  "/house-painters-millwater/": {
    // localPosts/4378894379906002447, posted 2026-11-12.
    gbpPost: "https://local.google.com/place?id=7826564831162918593&use=posts&lpsid=CAIQACoeChxtc3BfaDprdVpDcmd3OENDX2pmZHFSOURaMWZB",
    // Facebook post on Max's Page, posted 2026-11-20.
    facebookPost: "https://www.facebook.com/890262937512763/posts/122145148497240802",
    // Video WRvRv6pq1BM, public on Max's channel since 2026-12-06 (YouTube
    // publishedAt 2026-12-06T02:17:48Z).
    video: { id: "WRvRv6pq1BM", uploadDate: "2026-12-06T02:17:48Z",
      title: "Painting a Millwater House: What We Found Under the Paint | mh painting",
      description: "Many Millwater homes are reaching their first exterior repaint. On a Pioneer Rise house the weatherboard paint was flaking back to bare wood because the factory primer had failed, so we sanded back to sound paint and bare weatherboard before any undercoat went on." },
  },
  "/house-painting-rodney/": {
    // localPosts/3973761207060502823, posted 2026-11-12.
    gbpPost: "https://local.google.com/place?id=7826564831162918593&use=posts&lpsid=CAIQACoeChxtc3BfaDpxTDlSS3BOdW9RdG5kTHRUM1hqeFhB",
    // Facebook post on Max's Page, posted 2026-11-20.
    facebookPost: "https://www.facebook.com/890262937512763/posts/122145148629240802",
    // Video obhW7LHvgt4, public on Max's channel since 2026-12-06 (YouTube
    // publishedAt 2026-12-06T02:17:00Z).
    video: { id: "obhW7LHvgt4", uploadDate: "2026-12-06T02:17:00Z",
      title: "House Painting in Rodney: Cost, Coastal Weather and Moisture | mh painting",
      description: "Straight answers to what people in Rodney ask before painting: what a repaint costs (our average exterior repaint is around $15,000, depending on size and prep), how to protect paint on the coast, whether fresh paint can hide moisture (we check with moisture meters and infrared), and how to check a painter." },
  },
  "/roof-painting-auckland/": {
    // localPosts/8399627754623970195, posted 2026-11-20. The roof page embeds
    // its own video (BUSINESS.roofVideo), so no video entry here.
    gbpPost: "https://local.google.com/place?id=7826564831162918593&use=posts&lpsid=CAIQACoeChxtc3BfaDplM2Z4TVBPZm5EbFV0QmxfX1BqaUhR",
    // Facebook post on Max's Page, posted 2026-11-20.
    facebookPost: "https://www.facebook.com/890262937512763/posts/122145148683240802",
  },
  // Villa page (2026-12-18). No posts or video yet: add entries ONLY once
  // each one is live and public.
  "/villa-painting-whangaparaoa/": {},
};
