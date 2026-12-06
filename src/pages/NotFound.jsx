import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'

export default function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="404 · Page not found"
        title="This page has"
        accent="flown off."
        intro="The address may be outdated, or the page may not exist."
        robot={null}
      />
      <section className="container-page flex min-h-[32vh] flex-col items-center justify-center py-16 text-center">
        <Reveal>
          <p className="max-w-md text-sm leading-relaxed text-cream/60">
            Let’s get you back to the AUCIS website.
          </p>
          <Link to="/" className="btn-primary mt-8 text-[13px]">
            Back to home
          </Link>
        </Reveal>
      </section>
    </>
  )
}
