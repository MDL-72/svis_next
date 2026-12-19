import Image, { type ImageProps } from "next/image";

const dimensions: Record<string, { width: number; height: number }> = {
  "/svis/computerlab.webp": {
    width: 3264,
    height: 1836,
  },
  "/svis/gala.webp": {
    width: 1600,
    height: 1067,
  },
  "/svis/svis-kindergarten-2026.webp": {
    width: 1200,
    height: 581,
  },
  "/svis/culture.webp": {
    width: 1600,
    height: 1067,
  },
  "/svis/hero2.webp": {
    width: 720,
    height: 960,
  },
  "/svis/logo.png": {
    width: 600,
    height: 600,
  },
  "/svis/library.webp": {
    width: 1920,
    height: 1440,
  },
  "/svis/svis-senior-high-2026.webp": {
    width: 1200,
    height: 580,
  },
  "/svis/svis-leadership-event.jpg": {
    width: 2048,
    height: 1536,
  },
  "/svis/commencement.webp": {
    width: 1600,
    height: 1067,
  },
  "/svis/team.webp": {
    width: 960,
    height: 720,
  },
  "/svis/svis-junior-high-2026.webp": {
    width: 1200,
    height: 695,
  },
  "/svis/svis-elementary-2026.webp": {
    width: 1200,
    height: 777,
  },
  "/svis/svis-student-community.jpg": {
    width: 1170,
    height: 878,
  },
};

type Props = Omit<ImageProps, "src" | "width" | "height"> & {
  src: string;
  width?: number;
  height?: number;
};

export default function SchoolPhoto({
  src,
  width,
  height,
  sizes,
  ...props
}: Props) {
  const actual = dimensions[src] || { width: 800, height: 600 };
  return (
    <Image
      src={src}
      width={width || actual.width}
      height={height || actual.height}
      sizes={
        sizes ||
        (src.endsWith("/logo.png")
          ? "54px"
          : "(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 650px")
      }
      {...props}
    />
  );
}
