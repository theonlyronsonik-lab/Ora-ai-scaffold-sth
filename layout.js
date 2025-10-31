import './globals.css'
import Link from 'next/link'
export const metadata = { title: 'Ora AI', description: 'Ora AI scaffold' }
export default function RootLayout({children}){ return (<html lang='en'><body><header className='header'><div className='container header-inner'><div className='brand'><Link href='/'><img src='/logo.svg' alt='Ora-AI' className='logo'/></Link><span>Ora‑AI</span></div><nav className='nav'><Link href='/'><a>Home</a></Link><Link href='/writing'><a>Writing</a></Link><Link href='/dashboard'><a>Dashboard</a></Link></nav></div></header>{children}<footer className='footer'><div className='container'>© 2025 Ora‑AI (scaffold)</div></footer></body></html>) }
