import { Hero } from '@/features/home/Hero'
import { AboutTeamSection } from '@/features/home/sections/AboutTeamSection'
import { CollaborationModelsSection } from '@/features/home/sections/CollaborationModelsSection'
import { FaqSection } from '@/features/home/sections/FaqSection'
import { ProjectLaunchProcessSection } from '@/features/home/sections/ProjectLaunchProcessSection'
import { Block2, Block5, Block7, Block8, Block10, Block11, Block13 } from '@/features/home/sections'

export function HomeLanding() {
  return (
    <main className="home-landing">
      <Hero />
      <Block2 />
      <CollaborationModelsSection />
      <Block5 />
      <ProjectLaunchProcessSection />
      <Block7 />
      <Block8 />
      <AboutTeamSection />
      <Block10 />
      <Block11 />
      <FaqSection />
      <Block13 />
    </main>
  )
}
