// app/page.js
// import Button from '@/components/Button'

// export default function Home() {
//   return (
//     <div>
//       <h1>主页</h1>
//       <Button />
//     </div>
//   )
// }


// // app/page.js
// export default function Home() {
//   return (
//     <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600">
//       点我变美 💅
//     </button>
//   )
// }


// // app/page.js
// export default async function Home() {
//   let quote = "加载名言失败，请稍后再试。";

//   try {
//     const res = await fetch('https://zenquotes.io/api/random', {
//       next: { revalidate: 60 }, // ⏱️ 每60秒自动更新一次（ISR）
//     });

//     if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    
//     const data = await res.json();
//     if (Array.isArray(data) && data.length > 0) {
//       quote = data[0].q; // ✅ ZenQuotes 返回数组，取第一条
//     }
//   } catch (error) {
//     console.error('拉名言翻车了:', error);
//     // 出错也不崩，优雅降级 👗
//   }

//   return (
//     <main style={{ padding: '2rem', fontFamily: 'system-ui' }}>
//       <h1>每日一句</h1>
//       <p>{quote}</p>
//     </main>
//   );
// }


// app/page.js
import Link from 'next/link'

export default function Home() {
  return (
    <div className="p-8">
      <h1>首页</h1>
      {/* ❌ 别用这个（会整页刷新） */}
      {/* <a href="/about">去关于页</a> */}

      {/* ✅ 用这个！丝滑预加载 + 无刷新跳转 */}
      <Link href="/about" className="text-blue-500 underline">
        去关于页（闪电版⚡）
      </Link>
    </div>
  )
}