import Head from 'next/head'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const QRGenerator = dynamic(() => import('../components/QRGenerator'), { ssr: false })

export default function Home() {
  return (
    <>
      <Head>
        <title>Free QR Code Generator — Create & Download QR Codes (PNG, JPG)</title>
        <meta name="description" content="Generate high-resolution QR codes for any website or link — free. Download PNG or JPG instantly with customizable colors, logo, and size. No signup required." />
      </Head>

      <main className="container">
        <header className="header">
          <h1 className="logo">Website-QR</h1>
          <nav>
            <Link href="/wifi">WiFi QR</Link>
            <Link href="/vcard">vCard QR</Link>
          </nav>
        </header>

        <section className="hero">
          <h2>Create a Free QR Code for Any Website or Link</h2>
          <p>Paste a URL and download a high-quality PNG or JPG QR code in seconds — no account, no fees.</p>
          <QRGenerator />
        </section>

        <section className="content">
          <h3>Why choose our QR generator?</h3>
          <ul>
            <li>Free and no signup required</li>
            <li>PNG and JPG exports with size presets</li>
            <li>Customizable colors and error correction</li>
            <li>Privacy-first: by default we don’t persist URLs</li>
          </ul>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Website-QR — Free QR code generator</p>
        </footer>
      </main>
    </>
  )
}
