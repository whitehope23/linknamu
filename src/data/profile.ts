export type Profile = {
  name: string;
  bio: string;
  /** public 폴더 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시한다. */
  image?: string;
};

export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  url: string;
};

// TODO: 아래 이름, 소개, 사진, 링크 주소는 모두 더미 값이므로 실제 내용으로 바꾼다.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
