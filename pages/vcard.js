import Head from 'next/head'
import Link from 'next/link'

export default function VCard() {
  return (
    <>
      <Head>
        <title>vCard QR Code Generator — Create Contact QR Codes (PNG, JPG)</title>
        <meta name="description" content="Generate vCard QR codes to share your contact details in one scan. Download PNG or JPG for business cards, resumes, and profiles." />
      </Head>

      <main className="container">
        <header className="header">
          <h1 className="logo">Website-QR</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/wifi">WiFi QR</Link>
          </nav>
        </header>

        <section className="hero">
          <h2>vCard QR Code Generator — Share Contact Info Instantly</h2>
          <p>Turn your contact details into a single scannable QR code that adds your info to a contact app. Perfect for business cards and resumes.</p>
          <div className="note">(vCard QR UI coming soon — this is a placeholder page with SEO content.)</div>
        </section>

        <section className="content">
          <h3>Fields typically included</h3>
          <ul>
            <li>Full name, organization, job title</li>
            <li>Phone, email, website</li>
            <li>Address and notes</li>
          </ul>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Website-QR</p>
        </footer>
      </main>
    </>
  )
}
