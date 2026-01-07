import Image from "next/image";
import Timeline from "@/components/Timeline";
import { getSizuPosts, TimelineItem } from "@/lib/sizu";

// Mock data for local posts as per the user's request
const mockPostItems: TimelineItem[] = [
    {
    id: 'post-4',
    date: '2026-01-07',
    title: '新しい年の始まりと目標設定',
    url: '/posts/2026-01-07-new-year-goals',
    excerpt: '2026年が始まりました。今年の目標は、技術力の向上と健康的な生活習慣の確立です。具体的な計画を立てて、着実に実行していきます。',
    source: 'post',
    sourceLabel: 'Post 更新',
  },
  {
    id: 'post-3',
    date: '2025-11-05',
    title: 'Tailwind CSSのJITモードについて',
    url: '/posts/2025-11-05-tailwind-jit',
    excerpt: 'Tailwind CSSのJust-In-Timeモードを使うと、ビルド時間が短縮され、開発体験が大幅に向上します。導入方法と、その効果についてまとめました。',
    source: 'post',
    sourceLabel: 'Post 更新',
  },
  {
    id: 'post-2',
    date: '2025-07-30',
    title: 'Next.js App Routerの所感',
    url: '/posts/2025-07-30-nextjs-app-router',
    excerpt: 'Pages RouterからApp Routerへの移行を試みています。サーバーコンポーネントの概念は強力で、今後のウェブ開発のスタンダードになる可能性を感じます。',
    source: 'post',
    sourceLabel: 'Post 更新',
  },
  {
    id: 'post-1',
    date: '2025-03-12',
    title: '初めてのReact Native挑戦',
    url: '/posts/2025-03-12-react-native-first-impression',
    excerpt: 'Webの技術でネイティブアプリが作れるReact Nativeに挑戦。環境構築からHello Worldまで。Webとの違いに戸惑いつつも、新しい体験にワクワクしています。',
    source: 'post',
    sourceLabel: 'Post 更新',
  },
];


export default async function Home() {
  const sizuItems = await getSizuPosts();
  const allItems = [...mockPostItems, ...sizuItems];

  // Sort all items by date in descending order
  allItems.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <main className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-8">
          <Image
            src="/images/profile image.jpg"
            alt="Profile Image"
            width={48}
            height={48}
            className="rounded-full"
          />
          <h1 className="text-4xl font-bold text-gray-900">
            Marineman
          </h1>
        </div>
        <p className="text-gray-600 mb-8">
          Based in Tokyo, working in the maritime industry.
        </p>
        <div className="flex items-center gap-4 mb-8">
          <a
            href="https://sizu.me/marineman5"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/https___static.sizu.me_images_og_default-summary.webp"
              alt="しずかなインターネット"
              width={50}
              height={17}
              className="h-auto"
            />
          </a>
          <a
            href="https://x.com/marine_man5"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/twitter-new-2023-x-logo-white-background-vector_1017-45422.avif"
              alt="Xのロゴ"
              width={30}
              height={30}
            />
          </a>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 pt-4 pb-12">
        <Timeline items={allItems} />
      </div>
    </main>
  );
}

