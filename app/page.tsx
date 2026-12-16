import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <>
      <Snowflakes />
      <Navbar />
      <header className="hero">
        <div className="hero-content">
          <div className="christmas-ornament">🎄</div>
          <h1>Are you excited to draw your<br /><span className="highlight">Giftee?</span></h1>
          <p className="subtitle">Click the button below to draw</p>
          <Link href="/choose" className="btn btn-glow btn-large" style={{padding: '1.5rem 4rem', fontSize: '1.5rem', borderRadius: '60px'}}>Let&apos;s Go!</Link>
        </div>
        <div className="hero-decoration">
          <div className="gift-box gift-box-1">🎁</div>
          <div className="gift-box gift-box-2">🎁</div>
          <div className="gift-box gift-box-3">🎁</div>
        </div>
      </header>
      <footer className="footer">
        <div className="container">
          <p>❄ Secret Santa App ❄ Made with ❤ for the holidays</p>
        </div>
      </footer>
    </>
  )
}
