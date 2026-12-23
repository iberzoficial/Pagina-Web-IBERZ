"use client";

import { siteConfig } from "@/lib/site";
import {
  extractClassNumber,
  getSundayServiceKind,
  MEDIA_COLLECTIONS,
  sortVideosByPublishedAt,
  type MediaCollectionId,
  type YoutubeVideo,
} from "@/lib/youtube";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  FaArrowUpRightFromSquare,
  FaBookOpen,
  FaChurch,
  FaHandsPraying,
  FaHeadphones,
  FaPlay,
  FaYoutube,
} from "react-icons/fa6";

type SundayFilter = "all" | "primer" | "segundo";

const TAB_QUERY_MAP: Record<string, MediaCollectionId> = {
  clases: "classes",
  classes: "classes",
  domingos: "sunday",
  sunday: "sunday",
  oracion: "prayer",
  prayer: "prayer",
};

const COLLECTION_QUERY: Record<MediaCollectionId, string> = {
  classes: "clases",
  sunday: "domingos",
  prayer: "oracion",
};

const fallbackClasses: YoutubeVideo[] = [
  {
    id: "bNaYe86MQkY",
    title: "Clase 2: Evangelio de Mateo",
    publishedAt: "2024-01-02T00:00:00.000Z",
    thumbnail: "",
    youtubeUrl: "https://www.youtube.com/watch?v=bNaYe86MQkY",
    youtubeMusicUrl: "https://music.youtube.com/watch?v=bNaYe86MQkY",
  },
  {
    id: "skbcYvzJqKc",
    title: "Clase 3: Evangelio de Mateo",
    publishedAt: "2024-01-03T00:00:00.000Z",
    thumbnail: "",
    youtubeUrl: "https://www.youtube.com/watch?v=skbcYvzJqKc",
    youtubeMusicUrl: "https://music.youtube.com/watch?v=skbcYvzJqKc",
  },
  {
    id: "EbUn2BW9XPw",
    title: "Clase 4: Evangelio de Mateo",
    publishedAt: "2024-01-04T00:00:00.000Z",
    thumbnail: "",
    youtubeUrl: "https://www.youtube.com/watch?v=EbUn2BW9XPw",
    youtubeMusicUrl: "https://music.youtube.com/watch?v=EbUn2BW9XPw",
  },
];

const fallbackByCollection: Record<MediaCollectionId, YoutubeVideo[]> = {
  classes: fallbackClasses,
  sunday: [],
  prayer: [],
};

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-SV", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const diffMs = Date.now() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return "Hoy";
  if (diffDays === 1) return "Ayer";
  if (diffDays < 7) return `Hace ${diffDays} días`;
  return formatShortDate(iso);
}

function listBadge(video: YoutubeVideo, collection: MediaCollectionId): string {
  if (collection === "classes") {
    const n = extractClassNumber(video.title);
    if (n > 0) return String(n).padStart(2, "0");
  }

  if (collection === "sunday") {
    const kind = getSundayServiceKind(video.title);
    if (kind === "primer") return "1°";
    if (kind === "segundo") return "2°";
  }

  const date = new Date(video.publishedAt);
  if (!Number.isNaN(date.getTime())) {
    return String(date.getDate()).padStart(2, "0");
  }

  return "•";
}

function readCollectionFromLocation(): MediaCollectionId {
  if (typeof window === "undefined") return "classes";

  const params = new URLSearchParams(window.location.search);
  let tab = params.get("tab")?.toLowerCase() ?? "";

  if (!tab && window.location.hash.includes("?")) {
    const hashQuery = window.location.hash.split("?")[1] ?? "";
    tab = new URLSearchParams(hashQuery).get("tab")?.toLowerCase() ?? "";
  }

  if (tab && TAB_QUERY_MAP[tab]) return TAB_QUERY_MAP[tab];

  return "classes";
}

function syncCollectionToUrl(collection: MediaCollectionId) {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  url.hash = "medios";
  url.searchParams.set("tab", COLLECTION_QUERY[collection]);
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new Event("medios-tab-change"));
}

function subscribeMediaTab(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener("medios-tab-change", onStoreChange);
  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener("medios-tab-change", onStoreChange);
  };
}

function getMediaTabSnapshot(): MediaCollectionId {
  return readCollectionFromLocation();
}

function getMediaTabServerSnapshot(): MediaCollectionId {
  return "classes";
}

function CollectionIcon({ id }: { id: MediaCollectionId }) {
  if (id === "sunday") return <FaChurch className="text-sm" />;
  if (id === "prayer") return <FaHandsPraying className="text-sm" />;
  return <FaBookOpen className="text-sm" />;
}

function LoadingSkeleton({ videoMode }: { videoMode: boolean }) {
  return (
    <div className="space-y-3 motion-safe:animate-pulse" aria-hidden>
      {videoMode ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="h-44 rounded-2xl bg-paper-2" />
          <div className="h-44 rounded-2xl bg-paper-2" />
        </div>
      ) : (
        <div className="h-36 rounded-2xl bg-paper-2" />
      )}
      <div className="space-y-2">
        <div className="h-14 rounded-xl bg-paper-2" />
        <div className="h-14 rounded-xl bg-paper-2" />
        <div className="h-14 rounded-xl bg-paper-2" />
      </div>
    </div>
  );
}

export default function MediaHubSection() {
  const collection = useSyncExternalStore(
    subscribeMediaTab,
    getMediaTabSnapshot,
    getMediaTabServerSnapshot,
  );
  const [videos, setVideos] = useState<YoutubeVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [sundayFilter, setSundayFilter] = useState<SundayFilter>("all");
  const cacheRef = useRef<Partial<Record<MediaCollectionId, YoutubeVideo[]>>>(
    {},
  );

  useEffect(() => {
    let active = true;

    async function load() {
      const cached = cacheRef.current[collection];
      if (cached) {
        setVideos(cached);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(`/api/media?collection=${collection}`);
        const data = (await response.json()) as { videos?: YoutubeVideo[] };
        if (!active) return;

        const next =
          Array.isArray(data.videos) && data.videos.length > 0
            ? data.videos
            : fallbackByCollection[collection];

        cacheRef.current[collection] = next;
        setVideos(next);
      } catch {
        if (!active) return;
        const next = fallbackByCollection[collection];
        cacheRef.current[collection] = next;
        setVideos(next);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [collection]);

  const config = MEDIA_COLLECTIONS[collection];
  const isVideoMode = config.playMode === "video";

  const sortedDesc = useMemo(
    () => sortVideosByPublishedAt(videos, "desc"),
    [videos],
  );
  const sortedAsc = useMemo(
    () => sortVideosByPublishedAt(videos, "asc"),
    [videos],
  );

  const latest = sortedDesc[0];
  const latestPrimer = sortedDesc.find(
    (video) => getSundayServiceKind(video.title) === "primer",
  );
  const latestSegundo = sortedDesc.find(
    (video) => getSundayServiceKind(video.title) === "segundo",
  );
  const latestSundayKind = latest ? getSundayServiceKind(latest.title) : null;
  const sundayHasTwoServices =
    latestSundayKind === "primer" || latestSundayKind === "segundo";

  const listVideos = useMemo(() => {
    if (collection !== "sunday" || sundayFilter === "all") return sortedAsc;
    return sortedAsc.filter(
      (video) => getSundayServiceKind(video.title) === sundayFilter,
    );
  }, [collection, sundayFilter, sortedAsc]);

  function selectCollection(next: MediaCollectionId) {
    setSundayFilter("all");
    syncCollectionToUrl(next);
  }

  return (
    <section id="medios" className="on-deep py-16 sm:py-24">
      <div id="podcast" className="sr-only" aria-hidden />
      <p role="status" className="sr-only">
        {loading ? "Cargando contenido…" : `${listVideos.length} ${config.emptyLabel}`}
      </p>
      <div className="shell">
        <div className="mb-8 sm:mb-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="mb-8 lg:col-span-7 lg:mb-0">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl 2xl:text-7xl">
              Edificación en audio y video
            </h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-2">
              Clases bíblicas, cultos dominicales y cultos de oración. Elige una
              colección para escuchar o ver el contenido más reciente.
            </p>
          </div>

          <div className="sticky top-16 lg:col-span-5 z-20 -mx-4 overflow-x-auto bg-paper/95 px-4 py-2 backdrop-blur-md sm:static sm:mx-0 lg:flex lg:justify-end sm:overflow-visible sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
            <div className="flex flex-nowrap gap-2 sm:flex-wrap">
              {(Object.keys(MEDIA_COLLECTIONS) as MediaCollectionId[]).map(
                (id) => {
                  const item = MEDIA_COLLECTIONS[id];
                  const active = collection === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectCollection(id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
                        active
                          ? "bg-accent text-paper"
                          : "border border-rule text-ink-2 hover:border-accent hover:text-ink"
                      }`}
                    >
                      <CollectionIcon id={id} />
                      {item.label}
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 2xl:gap-12">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-accent-pale px-3.5 py-1 text-sm font-semibold text-accent">
                  {config.badge}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                  {config.heading}
                </h3>
                <p className="mt-2 max-w-prose leading-relaxed text-ink-2">
                  {config.description}
                </p>
              </div>
            {config.playlistUrl ? (
              <a
                href={config.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-ink px-6 py-3 text-sm font-bold text-paper transition-opacity hover:opacity-90 sm:w-auto"
              >
                <FaHeadphones className="mr-2" />
                Abrir playlist
              </a>
            ) : isVideoMode ? (
              <a
                href={siteConfig.media.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-lg bg-ink px-6 py-3 text-sm font-bold text-paper transition-opacity hover:opacity-90 sm:w-auto"
              >
                <FaYoutube className="mr-2" />
                Abrir canal
              </a>
            ) : null}
            </div>

            {loading ? (
              <LoadingSkeleton videoMode={isVideoMode} />
            ) : (
              <>
                {isVideoMode ? (
                  <div className="flex flex-1 flex-col gap-4">
                    <p className="text-sm font-semibold text-accent">
                      {config.featuredLabel}
                    </p>
                    <div
                      className={`grid grid-cols-1 gap-4 ${sundayHasTwoServices ? "sm:grid-cols-2" : ""}`}
                    >
                      {(sundayHasTwoServices
                        ? [
                            { label: "1° Culto", video: latestPrimer },
                            { label: "2° Culto", video: latestSegundo },
                          ]
                        : [{ label: "Culto dominical", video: latest }]
                      ).map(({ label, video }) => (
                        <div
                          key={label}
                          className="overflow-hidden rounded-2xl bg-paper-2"
                        >
                          {video?.thumbnail ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={video.thumbnail}
                              alt=""
                              className="aspect-video w-full object-cover"
                            />
                          ) : (
                            <div className="flex aspect-video items-center justify-center bg-accent-pale text-ink-2">
                              <FaYoutube className="text-3xl" />
                            </div>
                          )}
                          <div className="space-y-2 p-4">
                            <p className="text-sm text-accent">
                              {label}
                            </p>
                            <h4 className="text-base font-bold leading-snug sm:text-lg">
                              {video?.title ?? "Sin transmisiones recientes"}
                            </h4>
                            {video && (
                              <p className="text-xs text-ink-2">
                                {formatRelativeDate(video.publishedAt)}
                              </p>
                            )}
                            {video && (
                              <a
                                href={video.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-paper transition-colors hover:bg-accent-dim"
                              >
                                <FaPlay className="mr-2 text-xs" />
                                Ver en YouTube
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <a
                      href={siteConfig.media.youtubeChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-rule px-4 py-2.5 text-sm font-bold transition-colors hover:border-accent hover:text-accent sm:w-auto"
                    >
                      <FaYoutube className="text-red-500" />
                      Ver todos los cultos en YouTube
                    </a>
                  </div>
                ) : (
                  <div className="flex min-h-72 flex-1 flex-col justify-end rounded-3xl bg-paper-2 p-6 sm:p-10">
                    <p className="mb-3 text-sm font-semibold text-accent">
                      {config.featuredLabel}
                    </p>
                    <div className="flex flex-col gap-6">
                      <span className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-accent-pale text-accent [&>svg]:text-3xl">
                        <CollectionIcon id={collection} />
                      </span>
                      <div className="min-w-0">
                        <h4 className="break-words font-display text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl">
                          {latest?.title ?? `Sin ${config.emptyLabel} disponibles`}
                        </h4>
                        {latest && (
                          <p className="mt-2 text-ink-2">
                            {formatRelativeDate(latest.publishedAt)}
                          </p>
                        )}
                      </div>
                    </div>
                    {latest && (
                      <a
                        href={latest.youtubeMusicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex w-full items-center justify-center self-start rounded-lg bg-bloom px-6 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-bloom-dim sm:w-auto"
                      >
                        <FaPlay className="mr-2 text-xs" />
                        Escuchar en YouTube Music
                      </a>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex min-w-0 flex-col lg:col-span-5">
            {loading ? (
              <LoadingSkeleton videoMode={false} />
            ) : (
                <div className="flex flex-1 flex-col rounded-3xl border border-rule p-4 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold">
                      {config.listLabel}
                    </h3>
                    <span className="shrink-0 text-sm text-ink-2">
                      {listVideos.length} {config.emptyLabel}
                    </span>
                  </div>

                  {collection === "sunday" && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {(
                        [
                          ["all", "Todos"],
                          ["primer", "1° Culto"],
                          ["segundo", "2° Culto"],
                        ] as const
                      ).map(([value, label]) => (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={sundayFilter === value}
                          onClick={() => setSundayFilter(value)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                            sundayFilter === value
                              ? "bg-ink text-paper"
                              : "border border-rule text-ink-2 hover:text-ink"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="custom-scrollbar max-h-96 divide-y divide-rule overflow-y-auto pr-2 lg:max-h-[30rem]">
                    {listVideos.length === 0 ? (
                      <p className="text-sm text-ink-2">
                        No hay {config.emptyLabel} para mostrar todavía.
                      </p>
                    ) : (
                      listVideos.map((video) => {
                        const href = isVideoMode
                          ? video.youtubeUrl
                          : video.youtubeMusicUrl;

                        return (
                          <a
                            key={video.id}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start gap-3 px-2 py-5 transition-colors hover:bg-paper-2 sm:gap-4"
                          >
                            {isVideoMode && video.thumbnail ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={video.thumbnail}
                                alt=""
                                className="h-12 w-20 shrink-0 rounded-lg object-cover"
                              />
                            ) : (
                              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-pale text-sm font-bold text-accent">
                                {listBadge(video, collection)}
                              </span>
                            )}
                            <span className="min-w-0 flex-1">
                              <span className="block break-words text-base font-semibold leading-snug 2xl:text-lg">
                                {video.title}
                              </span>
                              <span className="mt-1 block text-xs text-ink-2">
                                {formatRelativeDate(video.publishedAt)}
                              </span>
                            </span>
                            <span className="mt-0.5 inline-flex shrink-0 items-center text-xs text-ink-2 transition-colors group-hover:text-accent">
                              <FaArrowUpRightFromSquare className="text-[10px]" />
                            </span>
                          </a>
                        );
                      })
                    )}
                  </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
