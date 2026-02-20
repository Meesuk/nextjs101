import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <Image 
          src="https://res.cloudinary.com/dx6ecncex/image/upload/v1619437293/Group_11_at3idm.png"
          alt="Logo"
          width={100}
          height={100}
          className="h-6 w-auto"
          priority
        />
        <nav className="flex space-x-6">
          <Link className="text-gray-800 font-medium" href="/">Home</Link>
          <Link className="text-gray-800 font-medium" href="/posts">Posts</Link>
        </nav>
      </div>
    </header>
  );
}