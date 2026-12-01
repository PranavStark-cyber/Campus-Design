import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1>Page not found</h1>
      <p className="lede mt-4">The address may have changed. Look through the programs or contact the campus.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/programs" className="btn btn-solid">Explore programs</Link><Link href="/contact" className="btn btn-line text-brand">Contact us</Link></div>
    </div>
  );
}
