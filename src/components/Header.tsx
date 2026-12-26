import Link from "next/link";
import { Building2, Search, PlusCircle, UserRound } from "lucide-react";

export default function Header() {
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>⌖ Pereira y Dosquebradas · Risaralda</span><span>Encuentra tu próximo lugar para vivir</span><Link href="/mi-cuenta"><UserRound size={14}/> Mi cuenta</Link></div></div>
    <header className="nav"><div className="container nav-inner">
      <Link href="/" className="brand-mark"><span className="brand-icon"><Building2 size={24}/></span><span className="brand">Arriendos <b>Pereira</b><small>PORTAL INMOBILIARIO</small></span></Link>
      <nav className="main-nav"><Link href="/buscar">Ver inmuebles</Link><Link href="/como-funciona">Cómo funciona</Link></nav>
      <Link className="btn-primary" href="/publicar"><PlusCircle size={18}/> Publicar inmueble</Link>
    </div></header>
  </>;
}
