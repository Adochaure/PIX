"use client";

import Image from "next/image";
import { Icon } from "pix-icons-lib";
import { useState } from "react";

export default function PeerlistBadge() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-11 w-36 items-center justify-center gap-2 rounded-lg bg-black text-xs text-white sm:h-12 sm:w-52 sm:text-sm">
        <Icon name="peerlist" animated={false} className="size-6 shrink-0 sm:size-7" />
        <span>Upvote PIX <br className="sm:hidden" />on Peerlist</span>
      </span>
    );
  }

  return (
    <Image
      unoptimized
      src="https://peerlist.io/api/v1/projects/embed/PRJHEOGN8NNRJR9GMHODOJPKMAALKD?showUpvote=true&theme=dark"
      alt="PIX | Pixel Icon Library"
      width={240}
      height={72}
      className="h-auto w-36 sm:h-12 sm:w-auto"
      onError={() => setFailed(true)}
    />
  );
}
