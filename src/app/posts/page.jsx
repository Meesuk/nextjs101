import Link from "next/link";

export const metadata = {
  title: "My Posts",
  description: "Here has many good post.",
};

export default async function Page() {
  const response = await fetch("https://dummyjson.com/post");
  const data = await response.json();

  return (
    <div className="text-center pt-12">
      <h1 className="text-3xl font-bold mb-8">Posts</h1>
      <ul className="space-y-4">
        {data.posts.map(post => (
          <li key={post.id}>
            <Link
              href={`/posts/${post.id}`}
              className="text-md font-semibold text-blue-400"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
