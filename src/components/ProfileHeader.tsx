import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="mt-6 flex flex-col items-center text-center">
      {profile.image ? (
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="h-36 w-36 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-36 w-36 items-center justify-center rounded-full bg-emerald-100 text-5xl font-bold text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100"
        >
          {profile.name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        {profile.bio}
      </p>
    </header>
  );
}
