import { MongoClient } from "mongodb";

type ClickDocument = {
  _id: string;
  count: number;
  lastClickedAt: Date;
};

// 개발 중 핫 리로드로 연결이 계속 늘어나지 않도록 전역에 보관한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

function getClient(): MongoClient {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }
  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient;
}

export async function incrementClick(linkId: string): Promise<void> {
  await getClient()
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDocument>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
