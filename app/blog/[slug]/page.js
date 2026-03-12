import { getPostBySlug, getAllPosts } from "../../../lib/posts";

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }) {
  const { slug } = await params; // ✅ Fix for Next.js 15

  const post = await getPostBySlug(slug);

  return (
    <article className="min-h-screen bg-black text-white py-24">
      <div className="max-w-3xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-4">
          {post.title}
        </h1>

        <p className="text-gray-400 mb-10">
          {post.date}
        </p>

        <div
          className="prose prose-invert"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

      </div>
    </article>
  );
}