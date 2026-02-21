// app/post/[id]/page.js
export default async function Post({ params }) {
  // ⚠️ params 是 Promise！必须 await
  const { id } = await params;

  return (
    <div className="p-8">
      <h1>文章详情页</h1>
      <p>你正在看 ID 为 <b>{id}</b> 的文章！</p>
    </div>
  );
}


