import OpenGraphImage from "./opengraph-image";

// Dynamic - regenerates to show current week
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Same artwork as the Open Graph image; enables `summary_large_image` cards on X.
export const alt = "NumeroSemanas: número de semana ISO actual";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpenGraphImage;
