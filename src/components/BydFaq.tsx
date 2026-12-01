import { brandPhone, getLocation, liveLinks } from "@/content";
import type { InternalBrand } from "@/content/types";
import { enquiryHref } from "@/lib/enquiries";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

const showroomPhoto = {
  key: "showroom-floor",
  alt: { mn: "", en: "" },
  focus: "62% 96%",
  status: "sourced",
} as const;

export function BydFaq({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const mn = locale === "mn";
  const showroom = getLocation("byd-4s");
  const darkhan = getLocation("darkhan");
  const phone = brandPhone(brand);
  const phoneLink = { href: phone.href, label: mn ? phone.display : `+976 ${phone.display}` };
  const social = liveLinks(brand).find(link => link.kind === "facebook");
  const sales = enquiryHref(locale, "sales", brand.slug);
  const service = enquiryHref(locale, "service", brand.slug);
  const salesLabel = mn ? "BYD-ийн багаас лавлах" : "Ask the BYD team";
  const mapLink = { href: showroom.map.url, label: mn ? "Газрын зураг" : "Directions" };
  const buyingQuestions = [
    {
      question: mn ? "BYD 4S шоурум хаана байдаг вэ?" : "Where is the BYD 4S showroom?",
      answer: `${showroom.city[locale]}, ${showroom.address[locale]}${showroom.landmark ? `, ${showroom.landmark[locale]}` : ""}. ${mn ? "Ирэхээсээ өмнө ажиллах цагийг утсаар лавлана уу." : "Call ahead to confirm opening hours."}`,
      links: [mapLink, phoneLink],
    },
    {
      question: mn ? "Дарханд BYD автомашин үзэх боломжтой юу?" : "Can I see a BYD vehicle in Darkhan?",
      answer: mn
        ? "Дархан дахь Сайн Моторсын шоурумаас сонирхсон BYD загвараа газар дээр нь үзэх боломж болон ажиллах цагийг урьдчилан лавлаарай."
        : "Call the Sain Motors showroom in Darkhan to confirm its opening hours and whether the BYD model you’re interested in is available to view.",
      links: darkhan.phone ? [{ href: darkhan.phone.href, label: mn ? darkhan.phone.display : `+976 ${darkhan.phone.display}` }] : [],
    },
    {
      question: mn ? "Туршилтын жолоодлогод хэрхэн бүртгүүлэх вэ?" : "How do I request a test drive?",
      answer: mn
        ? "Сонирхсон загвараа бичиж хүсэлт илгээнэ үү. Боломжтой загвар, цагийг BYD-ийн багаас лавлаарай."
        : "Send a request with the model you’d like to drive. Ask the BYD team which vehicles and times are available.",
      links: [{ href: enquiryHref(locale, "test-drive", brand.slug), label: mn ? "Туршилтын жолоодлого хүсэх" : "Request a test drive" }],
    },
    {
      question: mn ? "Загварын үнэ, бэлэн байдал болон шинэ загварын мэдээллийг хаанаас авах вэ?" : "Where can I check prices, stock and upcoming models?",
      answer: mn
        ? "Үнэ, бэлэн байгаа загвар, тоноглол, урамшууллыг BYD-ийн багаас лавлаарай. Шинэ загварын зарыг BYD-ийн албан ёсны Facebook хуудсаас харах боломжтой."
        : "Ask the BYD team about current prices, available models and trims, and any active offers. Follow the official BYD Facebook page for model announcements.",
      links: [
        { href: sales, label: salesLabel },
        ...(social ? [{ href: social.url, label: mn ? "BYD-ийн Facebook хуудас" : "BYD on Facebook" }] : []),
      ],
    },
    {
      question: mn ? "Санхүүжилтийн нөхцөлийг яаж мэдэх вэ?" : "How do I find out about financing?",
      answer: mn
        ? "Сонгосон загвараа дурдан санхүүжилтийн хүсэлт илгээнэ үү. Урьдчилгаа, хүү, хугацаа, бүрдүүлэх материалыг санхүүжүүлэгч байгууллагаас баталгаажуулаарай."
        : "Send a financing enquiry with your chosen model. Confirm the down payment, interest rate, term and required documents with the financing provider.",
      links: [{ href: enquiryHref(locale, "finance", brand.slug), label: mn ? "Санхүүжилт лавлах" : "Ask about financing" }],
    },
    {
      question: mn ? "Хуучин автомашинаа өгч BYD авах боломжтой юу?" : "Can I trade in my current vehicle?",
      answer: mn
        ? "Сонирхсон BYD загвар болон одоогийн автомашиныхаа мэдээллийг өгч, солих боломж, үнэлгээний нөхцөлийг борлуулалтын багаас тодруулна уу."
        : "Tell the sales team which BYD model you’re interested in and provide details about your current vehicle. Ask whether a trade-in is available and how the team would value it.",
      links: [{ href: sales, label: salesLabel }],
    },
    {
      question: mn ? "Захиалга өгсний дараа юуг тодруулах вэ?" : "What should I confirm after placing an order?",
      answer: mn
        ? "Хүлээлгэн өгөх хугацаа, бүртгэл, улсын дугаар болон холбогдох зардлыг борлуулалтын зөвлөхөөс лавлаарай. Захиалгыг өөрчлөх, цуцлах, захиалгын төлбөр буцаах нөхцөлийг гэрээнээсээ шалгаж, зөвлөхтэйгөө тодруулна уу."
        : "Ask your sales adviser about the handover date, registration, number plates and related costs. Check your agreement and confirm the terms for changing or cancelling your order or requesting a deposit refund.",
      links: [{ href: sales, label: salesLabel }],
    },
  ];
  const ownershipQuestions = [
    {
      question: mn ? "BYD автомашины үйлдвэрийн баталгаа ямар нөхцөлтэй вэ?" : "What does the BYD factory warranty cover?",
      answer: mn
        ? "Сайн Моторсоос борлуулсан BYD автомашин үйлдвэрийн баталгаатай. Автомашин болон өндөр хүчдэлийн батарейны баталгааны хугацаа, хамрах хүрээг загварынхаа баталгааны бичиг баримтаас шалгах эсвэл BYD-ийн багаас лавлаарай."
        : "BYD vehicles sold by Sain Motors come with a factory warranty. Check your model’s warranty documents or ask the BYD team about the coverage and duration for the vehicle and high-voltage battery.",
      links: [{ href: service, label: mn ? "Баталгаа лавлах" : "Ask about warranty" }],
    },
    {
      question: mn ? "Засвар үйлчилгээ, оригинал сэлбэгийн талаар хаана хандах вэ?" : "Where can I get service and genuine parts?",
      answer: mn
        ? "BYD 4S шоурум засвар үйлчилгээ, оригинал сэлбэг хариуцдаг. Үзлэгийн цаг, сэлбэг болон дагалдах хэрэгслийн бэлэн байдал, загварт тохирох эсэхийг урьдчилан лавлаарай."
        : "The BYD 4S showroom handles maintenance, repairs and genuine parts. Ask ahead about an appointment, or check availability and compatibility for parts and accessories.",
      links: [
        { href: service, label: mn ? "Үйлчилгээ лавлах" : "Ask about service" },
        { href: enquiryHref(locale, "parts", brand.slug), label: mn ? "Сэлбэг лавлах" : "Ask about parts" },
      ],
    },
    {
      question: mn ? "BYD App болон замын тусламжийн талаар хаанаас мэдээлэл авах вэ?" : "Who can I ask about the BYD app or roadside assistance?",
      answer: mn
        ? "BYD-ийн багт автомашиныхаа загварыг хэлж, BYD App ашиглах боломж, бүртгэлийн заавар эсвэл замд эвдрэл гарвал ямар тусламж авах боломжтойг тодруулаарай."
        : "Tell the BYD team your vehicle model and ask about app availability and setup, or what help is available if your vehicle breaks down.",
      links: [phoneLink],
    },
  ];

  return <section className="byd-section byd-faq" id="byd-faq" aria-labelledby="byd-faq-heading">
    <div className="byd-faq__backdrop" aria-hidden="true">
      <Picture photo={showroomPhoto} locale={locale} sizes="100vw" />
    </div>
    <div className="byd-shell byd-faq__inner">
      <header className="byd-faq__intro">
        <h2 id="byd-faq-heading">{mn ? "BYD-ийн түгээмэл асуултууд" : "BYD frequently asked questions"}</h2>
        <div className="byd-faq__showroom">
          <p>{showroom.name[locale]}</p>
          <div className="byd-actions">
            <a className="byd-button byd-button--primary" href={phoneLink.href}><Icon name="phone" size={16} />{phoneLink.label}</a>
            <a className="byd-button byd-button--outline" href={mapLink.href}><Icon name="directions" size={16} />{mapLink.label}</a>
          </div>
        </div>
      </header>
      <div className="byd-faq__panel">
        {[
          { title: mn ? "Шоурум ба худалдан авалт" : "Showrooms and buying", questions: buyingQuestions },
          { title: mn ? "Баталгаа ба үйлчилгээ" : "Warranty and service", questions: ownershipQuestions },
        ].map(({ title, questions }) => <div className="byd-faq__group" key={title}>
          <h3 className="byd-faq__group-title">{title}</h3>
          <div className="byd-faq__questions">
            {questions.map(({ question, answer, links }) => <details key={question}>
              <summary>{question}<span className="byd-faq__toggle" aria-hidden="true" /></summary>
              <div className="byd-faq__answer">
                <p>{answer}</p>
                {links.length > 0 && <ul className="byd-faq__links">
                  {links.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
                </ul>}
              </div>
            </details>)}
          </div>
        </div>)}
      </div>
    </div>
  </section>;
}
