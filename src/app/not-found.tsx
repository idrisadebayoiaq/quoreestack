import Link from "next/link";
export default function NotFound(){return <section className="page-hero"><div className="wrap"><p className="eyebrow">Not found</p><h1>Page not found</h1><p className="lead">That page does not exist.</p><div className="cta-row"><Link className="btn" href="/">Go home</Link><Link className="btn secondary" href="/projects">See projects</Link></div></div></section>}
