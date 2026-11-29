import Image from "next/image";
import type { PortfolioPiece } from "@/lib/portfolio-media";

export function PortfolioMedia({
  piece,
  className,
  controls = false,
}: {
  piece: Pick<PortfolioPiece, "kind" | "media" | "name">;
  className: string;
  controls?: boolean;
}) {
  if (piece.kind === "video") {
    return <video src={piece.media} className={className} controls={controls} muted playsInline loop preload="metadata" />;
  }
  if (piece.media.startsWith("/")) {
    return <Image src={piece.media} alt={piece.name} width={1200} height={760} className={className} />;
  }
  return <img src={piece.media} alt={piece.name} className={className} />;
}
