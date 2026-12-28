export type Profile = {
  name: string;
  bio: string;
  /** public 폴더 기준 경로(예: "/profile.jpg") 또는 외부 이미지 URL. 없으면 이름 첫 글자를 표시한다. */
  image?: string;
};

export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  url: string;
};

// TODO: 아래 사진은 더미 값이므로 실제 내용으로 바꾼다.
export const profile: Profile = {
  name: "장개발",
  bio: "풀스택 개발자| 요즘에는 AI 개발에 관심이 많아요",
  image: "https://placehold.co/150x150/orange/white",
};

export const links: LinkItem[] = [
  { id: "github", title: "🐳 깃 허브", url: "https://github.com/whitehope23" },
  { id: "blog", title: "🐤 블로그", url: "https://blog.naver.com/jhk2307" },
];
