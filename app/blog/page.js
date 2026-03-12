import Link from "next/link";
import { getAllPosts } from "../../lib/posts";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="min-h-screen bg-black text-white py-24">
      <div className="max-w-4xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-12">Blog</h1>

        <div className="space-y-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-6 bg-gray-900 rounded-xl hover:bg-gray-800 transition"
            >
              <h2 className="text-2xl font-semibold">{post.title}</h2>

              <p className="text-gray-400 text-sm mt-2">
                {post.date}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}