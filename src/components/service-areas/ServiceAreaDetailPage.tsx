import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { ServiceAreaDetail } from "@/data/serviceAreaDetails";
import { getServiceAreaRegion, type ServiceAreaLocation } from "@/data/serviceAreas";
import styles from "./ServiceAreaDetail.module.css";

const services = [
  ["Monthly to yearly", "Hood and duct", "We inspect and clean the hood, filters, accessible grease duct and rooftop fan. Your cooking sets the timing."],
  ["Monthly and yearly", "Fire extinguishers", "Quick monthly checks and full yearly maintenance, with fresh tags on every portable unit."],
  ["Every 6 months", "Suppression system", "ANSUL and other wet chemical systems, inspected by our approved, contracted suppression company. We arrange it."],
  ["Always current", "Your tracker and records", "Due dates, reports and tags in one file. We update it after every visit and tell you what is next."],
];

const inspections = [
  ["Solid fuel (wood, charcoal)", "Monthly"],
  ["High volume (24-hour, charbroiling, wok)", "Every 3 months"],
  ["Moderate volume", "Every 6 months"],
  ["Low volume (seasonal, churches, senior centers)", "Yearly"],
];

function ContactActions() {
  return (
    <div className={styles.btns}>
      <Link className={styles.button} href="/contact/#contact-form">Get a free quote</Link>
      <a className={[styles.button, styles.secondary].join(" ")} href="tel:+18578000890">Call (857) 800-0890</a>
    </div>
  );
}

function ExampleTracker() {
  return (
    <div className={styles.tint}>
      <section className={styles.two}>
        <div>
          <h2>We keep track, so you don’t have to</h2>
          <p>No more hunting for old tags before an inspection. Each visit goes into your tracker with its report and next due date.</p>
          <p>Need proof for the fire department, landlord or insurer? Ask, and we will send the latest records.</p>
        </div>
        <div>
          <table>
            <caption>Example tracker</caption>
            <thead><tr><th scope="col">Item</th><th scope="col">Next step</th></tr></thead>
            <tbody>
              {["Hood and duct inspection", "Extinguishers, monthly check", "Extinguishers, yearly maintenance"].map(item => (
                <tr key={item}><td>{item}</td><td className={styles.ok}>Current</td></tr>
              ))}
              <tr><td>Suppression system, 6 months</td><td className={styles.soon}>Due soon: visit booked</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function ServiceAreaDetailPage({ location, detail }: {
  location: ServiceAreaLocation;
  detail: ServiceAreaDetail;
}) {
  const region = getServiceAreaRegion(location.regionSlug);
  const { image, rules } = detail;
  const url = "/service-areas/" + location.slug + "/";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: detail.heading,
        url: "https://bostonhoodandduct.com" + url,
        areaServed: { "@type": "Place", name: location.name + ", MA" },
        serviceType: services.slice(0, 3).map(([, name]) => name),
        provider: { "@type": "LocalBusiness", name: "Boston Hood & Duct", url: "https://bostonhoodandduct.com/", telephone: "+18578000890" },
      },
      {
        "@type": "FAQPage",
        mainEntity: detail.faq.map(({ title, body }) => ({
          "@type": "Question", name: title, acceptedAnswer: { "@type": "Answer", text: body },
        })),
      },
    ],
  };

  return (
    <article className={styles.detail}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={styles.hero}>
        <section className={styles.layout}>
          <div>
            <nav className={styles.crumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/service-areas/">Areas we serve</Link> /{" "}
              {region && <><Link href={"/service-areas/" + region.slug + "/"}>{region.name}</Link> / </>}
              {location.slug === "boston-ma" ? "Boston citywide" : location.name}
            </nav>
            <h1>{detail.heading}</h1>
            <p className={styles.lead}>
              <strong>One call covers your hood, extinguishers and suppression system.</strong> {detail.lead}
            </p>
            <ContactActions />
          </div>
          <figure>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} preload />
            <figcaption>
              {image.caption.map(({ text, href }, i) => href ? <a key={i} href={href}>{text}</a> : text)}
            </figcaption>
          </figure>
        </section>
      </div>
      <section>
        <h2>Your complete fire prevention package</h2>
        <p>{detail.intro}</p>
        <ul className={styles.pack}>
          {services.map(([when, title, body]) => (
            <li key={title}>
              <span className={styles.when}>{when}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </section>
      <ExampleTracker />
      <section className={styles.two}>
        <div>
          <h2>{detail.localTitle}</h2>
          {detail.paragraphs.map(text => <p key={text}>{text}</p>)}
        </div>
        <div>
          <h2>How often is hood inspection due?</h2>
          <table>
            <thead><tr><th scope="col">Type of cooking</th><th scope="col">Hood inspection</th></tr></thead>
            <tbody>
              {inspections.map(([type, frequency], index) => (
                <tr key={type}>
                  <td>{type}{detail.highlightRow === index && <span className={styles.tag}>{detail.highlight}</span>}</td>
                  <td>{frequency}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.src}>
            The result decides whether cleaning is required. Source: <a href="https://www.mass.gov/service-details/commercial-cooking-exhaust-systems">Massachusetts Department of Fire Services</a>.
          </p>
        </div>
      </section>
      {rules && (
        <div className={styles.tint}>
          <section><h2>{rules.title}</h2><p>{rules.body}</p></section>
        </div>
      )}
      <section>
        <h2>{detail.streetsTitle}</h2>
        <ul className={styles.streets}>
          {detail.streets.map(({ title, body }) => (
            <li key={title}><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ul>
      </section>
      <section className={styles.faq}>
        <h2>{detail.faqTitle}</h2>
        {detail.faq.map(({ title, body }) => (
          <Fragment key={title}><h3>{title}</h3><p>{body}</p></Fragment>
        ))}
      </section>
    </article>
  );
}
