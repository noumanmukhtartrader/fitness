import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-red-800 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-extrabold tracking-wide text-red-600 animate-extreme-glow-rotate">
  PowerGym
</h1>

      <div className="space-x-6 text-lg">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/programs">Programs</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
