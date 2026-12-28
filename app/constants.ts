/** Landscape vs portrait slot behavior in showroom and grid. */
export type Orientation = "horizontal" | "vertical"

/** One image record: full + thumbnail URLs, layout role, and EXIF for overlays. */
export interface Photo {
  /** Full-resolution asset (showroom, grid lightbox). */
  url: string
  /** Smaller asset for grid thumbnails. */
  urlLowQuality: string
  orientation: Orientation
  title: string
  camera: {
    iso: number
    aperture: string
    shutterSpeed: string
    focalLength: string
  }
}

/**
 * `sizes` value for grid thumbnails in `PhotoCard` (Next.js image optimization).
 * The last length (large viewports, 3-column row) is the main sharpness/bandwidth knob;
 * raise it for crisper tiles, lower for smaller `_next/image` payloads. Smaller viewports
 * use a share of the viewport per column (`34vw` ≈ one of three grid cells).
 */
export const GRID_IMAGE_SIZES =
  "(max-width: 1024px) 34vw, 900px"

const DOMAIN = "https://pub-5958fc211cfb4fe3b82f038c6d7b08b7.r2.dev/"

/**
 * Canonical photo buckets by category key. Keys drive {@link Navbar} tabs
 * `"todos"` is synthetic and built in `page.tsx` from `Object.values(photos).flat()`.
 */
export const photos: Record<string, Photo[]> = {
  sur: [
    {
      url: DOMAIN + "PIC03277.webp",
      urlLowQuality: DOMAIN + "PIC03277-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Lago Lácar desde Cerro Colorado",
      camera: {
        iso: 500,
        aperture: "f/9",
        shutterSpeed: "1/800s",
        focalLength: "16mm"
      }
    },
    {
      url: DOMAIN + "PIC04257.webp",
      urlLowQuality: DOMAIN + "PIC04257-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Lago Lolog",
      camera: {
        iso: 1000,
        aperture: "f/9",
        shutterSpeed: "1/200s",
        focalLength: "16mm"
      }
    },
    {
      url: DOMAIN + "PIC03152.webp",
      urlLowQuality: DOMAIN + "PIC03152-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Pozones De Caleufú",
      camera: {
        iso: 500,
        aperture: "f/9",
        shutterSpeed: "1/640s",
        focalLength: "16mm"
      }
    },
    {
      url: DOMAIN + "PIC03215.webp",
      urlLowQuality: DOMAIN + "PIC03215-sm.webp",
      orientation: "vertical" as Orientation,
      title: "Lago Lácar desde ruta 40",
      camera: {
        iso: 125,
        aperture: "f/5.6",
        shutterSpeed: "1/250s",
        focalLength: "28mm"
      }
    },
    {
      url: DOMAIN + "PIC03308.webp",
      urlLowQuality: DOMAIN + "PIC03308-sm.webp",
      orientation: "vertical" as Orientation,
      title: "Ruta 40",
      camera: {
        iso: 160,
        aperture: "f/10",
        shutterSpeed: "1/200s",
        focalLength: "43mm"
      }
    },
    {
      url: DOMAIN + "PIC03122.webp",
      urlLowQuality: DOMAIN + "PIC03122-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Ruta del desierto",
      camera: {
        iso: 2000,
        aperture: "f/5.6",
        shutterSpeed: "1/1250s",
        focalLength: "37mm"
      }
    },
    {
      url: DOMAIN + "PIC02099.webp",
      urlLowQuality: DOMAIN + "PIC02099-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Cerro Curruhuinca",
      camera: {
        iso: 100,
        aperture: "f/5",
        shutterSpeed: "1/1600s",
        focalLength: "32mm"
      }
    },
  ],
  bariloche: [
    {
      url: DOMAIN + "cumbre-este-cerro-catedral.webp",
      urlLowQuality: DOMAIN + "cumbre-este-cerro-catedral-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Cumbre Este del Cerro Catedral",
      camera: {
        iso: 125,
        aperture: "f/3.5",
        shutterSpeed: "1/500s",
        focalLength: "28mm"
      }
    },
    {
      url: DOMAIN + "pico-d-agostini.webp",
      urlLowQuality: DOMAIN + "pico-d-agostini-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Pico D'Agostini",
      camera: {
        iso: 4000,
        aperture: "f/11",
        shutterSpeed: "1/2500s",
        focalLength: "40mm"
      }
    },
    {
      url: DOMAIN + "frey-desde-laguna.webp",
      urlLowQuality: DOMAIN + "frey-desde-laguna-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "Refugio Frey desde Laguna Toncek",
      camera: {
        iso: 125,
        aperture: "f/9",
        shutterSpeed: "1/320s",
        focalLength: "70mm"
      }
    },
    {
      url: DOMAIN + "sendero-frey.webp",
      urlLowQuality: DOMAIN + "sendero-frey-sm.webp",
      orientation: "vertical" as Orientation,
      title: "Sendero Frey",
      camera: {
        iso: 400,
        aperture: "f/13",
        shutterSpeed: "1/160s",
        focalLength: "70mm"
      }
    },
    {
      url: DOMAIN + "laguna-toncek.webp",
      urlLowQuality: DOMAIN + "laguna-toncek-sm.webp",
      orientation: "vertical" as Orientation,
      title: "Laguna Toncek",
      camera: {
        iso: 125,
        aperture: "f/10",
        shutterSpeed: "1/500s",
        focalLength: "28mm"
      }
    },
  ],
  bsas: [
    {
      url: DOMAIN + "PIC02406-Pano.webp",
      urlLowQuality: DOMAIN + "PIC02406-Pano-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "",
      camera: {
        iso: 400,
        aperture: "f/5.6",
        shutterSpeed: "1/100s",
        focalLength: "50mm"
      }
    },
    {
      url: DOMAIN + "PIC02307-Pano.webp",
      urlLowQuality: DOMAIN + "PIC02307-Pano-sm.webp",
      orientation: "horizontal" as Orientation,
      title: "",
      camera: {
        iso: 100,
        aperture: "f/8",
        shutterSpeed: "0.8s",
        focalLength: "50mm"
      }
    },
  ]
}

export const photosDev: Record<string, Photo[]> = {
  bsas: new Array(8).fill({
    url: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2070&auto=format&fit=crop",
    urlLowQuality: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2070&auto=format&fit=crop",
    orientation: "horizontal" as Orientation,
    camera: {
      iso: 500,
      aperture: "f/9",
      shutterSpeed: "1/800s",
      focalLength: "16mm"
    }
  })
}

/** Navbar selection: aggregate tab or a key of {@link photos}. */
export type Category = "todos" | keyof typeof photos