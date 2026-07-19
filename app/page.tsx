import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Catalog } from '@/components/catalog'
import { Historia } from '@/components/historia'
import { Contacto } from '@/components/contacto'
import { Footer } from '@/components/footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <Historia />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
