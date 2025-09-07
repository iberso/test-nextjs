import Link from "next/link";

export default function Home() {
  return (
   <>
   <h1>HOME PAGE</h1>
   <Link href="/posts">POSTING PAGE</Link>
   <br></br>
   <Link href="/albums">ALBUMS PAGE</Link>
   </>
  );
}
