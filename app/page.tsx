import { About } from '@/components/about'
import { Community } from '@/components/community'
import { Hero } from '@/components/hero'
import { ImageBand } from '@/components/image-band'
import { Offerings } from '@/components/offerings'
import { SideNav } from '@/components/side-nav'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SideNav />
      <SiteHeader />
      <main>
        <Hero />
        <Offerings />
        <Community />
        <ImageBand />
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
