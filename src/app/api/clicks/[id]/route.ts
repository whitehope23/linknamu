import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { incrementClick } from "@/lib/mongodb";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  // 등록된 링크만 집계해 임의의 데이터가 쌓이지 않게 한다.
  if (!links.some((link) => link.id === params.id)) {
    return NextResponse.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    await incrementClick(params.id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 503 },
    );
  }
}
