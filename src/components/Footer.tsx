import Link from "next/link";
export default function Footer(){return <footer className="footer"><div className="container"><div className="footer-grid">
  <div><div className="brand footer-brand">Arriendos <b>Pereira</b></div><p>Un punto de encuentro entre quienes buscan vivienda y quienes tienen un inmueble para arrendar en Pereira y alrededores.</p></div>
  <div><h4>Explorar</h4><Link href="/buscar">Inmuebles disponibles</Link><Link href="/publicar">Publicar inmueble</Link><Link href="/ingresar">Mi cuenta</Link></div>
  <div><h4>Información</h4><Link href="/como-funciona">Cómo funciona</Link><Link href="/terminos">Términos y condiciones</Link><Link href="/privacidad">Política de privacidad</Link></div>
  <div><h4>Contacto</h4><p>Atención digital para Pereira y Dosquebradas.</p><p>Canal de contacto oficial pendiente de definir.</p></div>
 </div><div className="footer-bottom">© {new Date().getFullYear()} Arriendos Pereira · Nombre comercial provisional. Todos los derechos reservados.</div></div></footer>}
