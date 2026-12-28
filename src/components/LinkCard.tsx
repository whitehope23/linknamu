"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  function recordClick() {
    // 페이지를 떠나도 요청이 끝까지 전송되며, 링크 이동을 막지 않는다.
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(link.id)}`);
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      // 마우스 가운데 버튼으로 새 탭을 연 경우
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      className="glass glass-interactive flex min-h-16 w-full items-center justify-center rounded-3xl px-6 py-5 text-center font-semibold tracking-tight hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {link.title}
    </a>
  );
}
