import type {Metadata} from "next";
import Link from "next/link";
import {PageBand} from "@/components/PageBand";
import {ContactJourney} from "@/components/ContactJourney";
import {company,contact,getLocation,pages} from "@/content";
import {enquiryHref} from "@/lib/enquiries";
import type {Locale} from "@/lib/i18n";
import {pageHref} from "@/lib/routes";
import {pageMetadata} from "@/lib/seo";
import "@/components/feedback.css";

type Props={params:Promise<{lang:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const locale=(await params).lang as Locale;const meta=pages.contact.meta.value[locale];return pageMetadata({locale,path:"contact",title:meta.title,description:meta.description});}
export default async function ContactPage({params}:Props){
 const locale=(await params).lang as Locale;
 const text=locale==="mn"?{
  heading:"Санал хүсэлт илгээх",
  options:"Холбоо барих зорилго",
  sales:"Борлуулалтын салбарууд",
  service:"Засвар, үйлчилгээ",
  bydService:"BYD-ийн засвар, үйлчилгээ",
  feedback:"Ерөнхий санал хүсэлт",
  office:"Төв оффис",
  officeMap:"Аюуд Тауэрийг газрын зургаас хайх",
  showroom:"JETOUR C1 шоурум",
  map:"JETOUR C1 шоурум руу очих чиглэл",
 }:{
  heading:"Send us a message",
  options:"How can we help?",
  sales:"Sales showrooms",
  service:"Service and repairs",
  bydService:"BYD service and repairs",
  feedback:"General feedback",
  office:"Head office",
  officeMap:"Find Ayud Tower on the map",
  showroom:"JETOUR C1 showroom",
  map:"Directions to the JETOUR C1 showroom",
 };
 const showroom=getLocation("jetour-c1");
 const officeMap=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.officeAddress.value.en)}`;
 return <div className="contact-page feedback-page">
  <PageBand locale={locale} title={pages.contact.meta.value[locale].title} id="contact-title"/>
  <section className="feedback-section" aria-labelledby="feedback-heading">
   <ContactJourney locale={locale}>
   <nav className="feedback-options" aria-labelledby="feedback-options-heading">
    <h2 id="feedback-options-heading">{text.options}</h2>
    <ul role="list">
     <li><Link href={pageHref(locale,"locations")}>{text.sales}</Link></li>
     <li><Link href={pageHref(locale,"services")}>{text.service}</Link></li>
     <li><Link href={enquiryHref(locale,"service","byd")}>{text.bydService}</Link></li>
     <li><Link href={`${pageHref(locale,"contact")}#feedback-form`}>{text.feedback}</Link></li>
    </ul>
   </nav>
   <div className="feedback-intro">
    <h2 id="feedback-heading">{text.heading}</h2>
    <p>{pages.contact.lead.value[locale]}</p>
    <div className="feedback-place">
     <h3>{text.office}</h3>
     <address>{company.officeAddress.value[locale]}</address>
     <div className="feedback-contact-links"><a href={contact.phone.href}>{contact.phone.display}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={officeMap}>{text.officeMap}</a></div>
    </div>
    <div className="feedback-place">
     <h3>{text.showroom}</h3>
     <address>{showroom.address[locale]}</address>
     <div className="feedback-contact-links"><a href={showroom.map.url} rel="noopener">{text.map}</a></div>
    </div>
   </div>
   </ContactJourney>
  </section>
 </div>;
}
