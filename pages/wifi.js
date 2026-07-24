import Head from 'next/head'
import Link from 'next/link'

export default function Wifi() {
  return (
    <>
      <Head>
        <title>WiFi QR Code Generator — Create WiFi Login QR Codes (PNG, JPG)</title>
        <meta name="description" content="Generate a WiFi QR code that connects devices automatically. Create PNG/JPG QR codes for SSID, password, and encryption. Free and easy." />
      </Head>

      <main className="container">
        <header className="header">
          <h1 className="logo">Website-QR</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/vcard">vCard QR</Link>
          </nav>
        </header>

        <section className="hero">
          <h2>WiFi QR Code Generator — Connect in One Scan</h2>
          <p>Enter SSID, password, and encryption to generate a WiFi QR code. Download PNG or JPG for printing on guest cards and signs.</p>
          <div className="note">(WiFi QR generation UI coming soon — this is a placeholder page with SEO content.)</div>
        </section>

        <section className="content">
          <h3>How it works</h3>
          <ol>
            <li>Enter SSID, password, encryption type.</li>
            <li>Preview and customize appearance.</li>
            <li>Download PNG or JPG and display for guests to scan.</li>
          </ol>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Website-QR</p>
        </footer>
      </main>
    </>
  )
}
