import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, CtaLinks, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Things to Do in Central Florida | Sanjeev Malik",
  description:
    "Real parks and downtowns around Orlando, Sanford, Winter Park, DeBary, DeLand, and Oviedo. Hours and fees change. Call (321) 297-3009.",
  path: "/things-to-do",
  absolute: true,
});

const places = [
  {
    name: "Lake Eola Park, Orlando",
    text: "A downtown Orlando park around Lake Eola, with a walking path and the fountain in the lake. It sits in the middle of the city, not in a suburb.",
  },
  {
    name: "Sanford RiverWalk and historic downtown",
    text: "The RiverWalk follows Lake Monroe beside downtown Sanford. The downtown blocks have shops and restaurants in older buildings. Confirm what is open before you go.",
  },
  {
    name: "Park Avenue and the Scenic Boat Tour, Winter Park",
    text: "Park Avenue is Winter Park’s main shopping street. The Scenic Boat Tour rides the chain of lakes through Winter Park. Winter Park is next to the cities Sanjeev serves. Tickets and times are set by the tour, not by this site.",
  },
  {
    name: "Gemini Springs Park and Blue Spring State Park",
    text: "Gemini Springs Park is in DeBary, with spring water and paths. Blue Spring State Park is in Orange City, along the St. Johns River, and is known for manatees in the colder months. Park rules and fees are posted by Volusia County and Florida State Parks.",
  },
  {
    name: "Wekiwa Springs State Park",
    text: "A state park north of Orlando, near Longwood and Apopka, with a spring, swimming, and trails. Hours and fees are set by Florida State Parks.",
  },
  {
    name: "Downtown DeLand and Stetson University",
    text: "DeLand’s downtown is a walkable set of blocks. Stetson University’s campus is in the city. This is a place to see, not a claim about schools for a particular house.",
  },
  {
    name: "Oviedo on the Park",
    text: "A city park in Oviedo. Check the City of Oviedo for what is open, including trails and sports fields, before you plan a visit.",
  },
];

export default function ThingsToDoPage() {
  return (
    <>
      <PageHero
        agent
        eyebrow="Local living"
        title="Things to do around the cities Sanjeev serves."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Things to do", path: "/things-to-do" }]} />}
      >
        <p>
          A short list of real parks and downtowns in and next to Orlando, Sanford, Winter Park, DeBary, DeLand, and Oviedo. Hours, fees, and what is open change. Check the park or the city before you go. Nothing here describes a place by who lives there.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-4 md:grid-cols-2">
          {places.map((place) => (
            <li key={place.name} className="rounded-3xl border border-line bg-white p-6">
              <h2 className="text-2xl text-navy">{place.name}</h2>
              <p className="mt-3 leading-relaxed text-slate">{place.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl leading-relaxed text-slate">
          Community notes for the cities Sanjeev serves are on the{" "}
          <Link href="/communities" className="font-semibold text-navy underline decoration-orange underline-offset-4">
            communities
          </Link>{" "}
          pages. Local gatherings are on the{" "}
          <Link href="/events" className="font-semibold text-navy underline decoration-orange underline-offset-4">
            events
          </Link>{" "}
          page.
        </p>
        <CtaLinks className="mt-8" />
        <RelatedPages exclude="/things-to-do" />
      </Container>
    </>
  );
}
