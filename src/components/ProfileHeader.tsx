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
          className="h-36 w-36 object-cover rounded-full ring-4 ring-white/80 shadow-[0_2px_6px_rgb(154_88_50/0.15),0_20px_40px_-12px_rgb(154_88_50/0.4)] dark:ring-white/10 dark:shadow-[0_20px_40px_-12px_rgb(0_0_0/0.7)]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-36 w-36 items-center justify-center bg-orange-100 text-5xl font-bold text-orange-900 dark:bg-orange-950 dark:text-orange-100 rounded-full ring-4 ring-white/80 shadow-[0_2px_6px_rgb(154_88_50/0.15),0_20px_40px_-12px_rgb(154_88_50/0.4)] dark:ring-white/10 dark:shadow-[0_20px_40px_-12px_rgb(0_0_0/0.7)]"
        >
          {profile.name.charAt(0)}
        </div>
      )}
      <h1 className="mt-8 text-[1.75rem] font-bold leading-tight tracking-tight">{profile.name}</h1>
      <p className="mt-3 text-balance break-keep text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-400">
        {profile.bio}
      </p>
    </header>
  );
}
