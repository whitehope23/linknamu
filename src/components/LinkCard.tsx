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
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-4 text-center font-medium transition-colors hover:border-emerald-600 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-emerald-500 dark:hover:bg-neutral-800"
    >
      {link.title}
    </a>
  );
}
