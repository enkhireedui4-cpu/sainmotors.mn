import type { Locale, Localized } from "../lib/i18n";
import type { NewsArticle, OriginalGuide, Photo, PhotoKey } from "./types";
import { sitePhotos } from "./photos.ts";
import guideOriginals from "./guide-originals.json" with { type: "json" };
import mediumOriginals from "./medium-guide-originals.json" with { type: "json" };

const text = (mn: string, en: string): Localized => ({ mn, en });
const link = (href: string, mn: string, en: string) => ({ href, label: text(mn, en) });

const comparison = "https://medium.com/@batsurenby/jetour-t1-t2-g700-baw-212-%D1%85%D0%B0%D1%80%D1%8C%D1%86%D1%83%D1%83%D0%BB%D0%B0%D0%BB%D1%82-90bdba0cb8df";
const offRoad = "https://medium.com/@batsurenby/baw-212-%D0%B4%D0%BE%D1%80%D0%BD%D1%8B%D0%BD-%D1%81%D0%BE%D0%BD%D0%B3%D0%BE%D0%B4%D0%BE%D0%B3-4-4-061f5cbd8fde";
const technology = "https://medium.com/@batsurenby/%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%B0%D1%88%D0%B8%D0%BD%D1%8B-%D0%B4%D2%AF%D1%80%D0%BC%D0%B8%D0%B9%D0%B3-%D0%B4%D0%B0%D1%85%D0%B8%D0%BD-%D0%B1%D0%B8%D1%87%D1%81%D1%8D%D0%BD-%D1%85%D1%8F%D1%82%D0%B0%D0%B4%D1%8B%D0%BD-%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B9%D0%BD-%D2%AF%D1%81%D1%80%D1%8D%D0%BB%D1%82-a96306dbc360";
const manufacturers = "https://medium.com/@batsurenby/%D1%85%D1%8F%D1%82%D0%B0%D0%B4%D1%8B%D0%BD-%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%B0%D1%88%D0%B8%D0%BD-%D2%AF%D0%B9%D0%BB%D0%B4%D0%B2%D1%8D%D1%80%D0%B8%D0%B9%D0%BD-%D1%82%D2%AF%D2%AF%D1%85-b48b78a34324";
const purchase = "https://medium.com/@batsurenby/%D1%85%D1%8F%D1%82%D0%B0%D0%B4%D1%8B%D0%BD-%D1%83%D1%85%D0%B0%D0%B0%D0%BB%D0%B0%D0%B3-%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%B0%D1%88%D0%B8%D0%BD%D1%8B-%D0%BC%D0%B0%D1%81%D1%82%D0%B5%D1%80-%D0%B1%D2%AF%D1%80%D1%82%D0%B3%D1%8D%D0%BB-%D1%85%D1%8D%D1%80%D1%85%D1%8D%D0%BD-%D1%81%D0%B0%D0%B0%D1%80%D0%B0%D0%BB-%D0%B7%D0%B0%D1%85-%D0%B7%D1%8D%D1%8D%D0%BB%D0%B8%D0%B9%D0%BD-%D1%85%D1%83%D1%83%D0%BB%D1%8C-%D0%B1%D1%83%D1%81-%D0%B0%D0%B6%D0%B8%D0%BB%D0%BB%D0%B0%D0%B3%D0%B0%D0%B0-%D0%B1%D0%BE%D0%BB%D1%81%D0%BE%D0%BD-%D0%B1%D1%8D-1918d256f64d";

const sourceAuthor = text("Б. Батсүрэн", "B. Batsuren");
const original = (href: string) => link(href, "Эх нийтлэлийг Medium дээр унших", "Read the original on Medium");
const yangwangU8 = "https://www.byd.com/us/news-list/BYD-Launched-the-U8-Premium-Edition-Under-Its-High-End-Sub-Brand-Yangwang";
const xpengX2 = "https://www.xpeng.com/news/0183c70e409582358aaf2c9e2324117a";
const fawHistory = "https://www.gojilin.gov.cn/2024/01/08/c_12260.htm";
const hiphiA = "https://www.human-horizons.com/main/wap/news/526.html";

function photo(key: PhotoKey, source: string, alt: Localized, captionText?: Localized): Photo & { captionText?: Localized } {
  return { key, source, alt, captionText, status: "sourced" };
}

function textList(mn: string[], en: string[]): Localized<string[]> {
  return { mn, en };
}

const useCase = text("Тохирох хэрэглээ", "Best suited to");
const check = text("Туршиж үзэх зүйл", "On a test drive");
const power = text("Хөдөлгүүр", "Power");
const charging = text("Цэнэглэлт", "Charging");
const range = text("Туулах зай", "Range");

const guides: NewsArticle[] = [
  {
    id: "pickup-lineup-guide",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, sain-motors-pickup-lineup-mn.docx and sain-motors-pickup-lineup-en.docx, supplied 2026-12-16",
    sourceAuthor,
    title: text("Сайн Моторсын пикапууд", "Sain Motors pickups"),
    summary: text(
      "Сайн Моторс ХХК-ийн албан ёсны пикап багц: BYD Shark 6 DMO Super Hybrid, 100% цахилгаан Geely Riddara RD6 болон хүнд даацын Chery RELY R8",
      "Inside Sain Motors LLC’s official lineup: the BYD Shark 6 DMO Super Hybrid, the 100% electric Geely Riddara RD6, and the heavy-duty Chery RELY R8",
    ),
    date: { value: "2026-12-22", precision: "day" },
    cover: photo("news-guide-pickup-01", "supplied by B. Batsuren, 2026-12-16", text("Тал газар зэрэгцэн зогсож буй саарал BYD SHARK 6, цагаан RIDDARA RD6, улбар шар RELY R8 пикап", "A grey BYD SHARK 6, a white RIDDARA RD6 and an orange RELY R8 pickup parked side by side on open steppe")),
    sections: [
      { links: [link("locations", "Шоурумын хаяг, цагийн хуваарь", "Showroom addresses and hours")] },
    ],
  },
  {
    id: "byd-global-brand-story",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, Дэлхийн үйлдвэр BYD blog.docx (Mongolian and English), supplied 2026-12-14",
    sourceAuthor,
    title: text("BYD-ийн түүхэн замнал", "The BYD story"),
    summary: text(
      "20 хүнтэй батарейны үйлдвэрээс цахилгаан автомашины тэргүүлэгч болсон BYD-ийн түүх, Tesla-тай өрсөлдсөн стратеги, технологийн шинэчлэл.",
      "How BYD grew from a 20-person battery workshop into an electric vehicle leader, the strategy behind its rivalry with Tesla, and the technology that followed.",
    ),
    date: { value: "2026-12-22", precision: "day" },
    cover: photo("news-guide-byd-01", "supplied by B. Batsuren, 2026-12-14", text("Шөнийн гэрэлтүүлэгтэй Сайн Моторсын BYD 4S шоурум, үүдэнд нь BYD SHARK 6", "Sain Motors’ BYD 4S showroom lit up at night with a BYD SHARK 6 outside")),
    sections: [
      { links: [link("brands/byd", "BYD загварууд", "BYD models")] },
    ],
  },
  {
    id: "jetour-t1-t2-g700-212-buying-guide",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, Medium " + comparison + "; https://jetour.mn/models; https://jetourglobal.com/about/; https://www.212.com.cn/",
    sourceAuthor,
    sourceUrl: comparison,
    title: text("JETOUR T1, T2, G700 ба 212-ыг хэрхэн сонгох вэ?", "JETOUR T1, T2, G700 or 212? A buyer’s guide"),
    summary: text(
      "Хотын өдөр тутмын хэрэглээ, гэр бүлийн аялал, хүнд бартаанд эдгээр дөрвөн загварын аль нь тохирох вэ? Явах зам, хөтлөгч, цэнэглэх боломж, өвлийн тоноглолоор нь харьцуулъя.",
      "Compare four SUVs for city driving, family trips and rough terrain, with practical checks for drivetrain, charging and winter equipment.",
    ),
    cover: photo("news-guide-comparison-01", comparison, text("Чулуутай уулын зам дээр эгнүүлсэн дөрвөн бартаат замын автомашин", "Four off-road vehicles lined up on rocky mountain terrain")),
    coverNote: text("Эх нийтлэлд ашигласан Сайн Моторсын дүрслэл", "Sain Motors artwork from the original article"),
    sections: [
      {
        heading: text("Ихэвчлэн явах замаасаа эхэл", "Start with the roads you drive most"),
        body: text(
          "JETOUR 2018 онд аялалд чиглэсэн брэндээр гарч, T1, T2-оор шороон замд ч явах боломжтой SUV-ийн сонголтоо өргөжүүлсэн. G700 нь хүнд бартаанд чиглэсэн залгадаг хайбрид загвар. 212-ын тусдаа рам, хатуу тэнхлэг, залгаж ашигладаг дөрвөн дугуйн хөтлөгч нь өөр зориулалттай шийдэл юм.",
          "JETOUR launched in 2018 with a focus on travel. The T1 and T2 extend that idea to SUVs that spend time beyond the pavement. The G700 is a plug-in hybrid designed for more demanding off-road routes. The 212 takes a traditional approach, with a separate frame, solid axles and selectable four-wheel drive.",
        ),
      },
      {
        heading: text("Дөрвөн загварын ялгаа", "How the four models differ"),
        comparison: [
          {
            title: text("JETOUR T1", "JETOUR T1"), href: "https://jetour.mn/models/t1",
            photo: photo("news-guide-jetour-t1", "https://jetour.mn/models/t1", text("Элсэн манхнаар явж буй ногоон JETOUR T1", "A green JETOUR T1 driving on sand")),
            facts: [
              { label: useCase, value: text("Хотын өдөр тутмын хэрэглээ, амралтын өдрийн аялал", "Daily city driving and weekend trips on gravel") },
              { label: check, value: text("Зогсоолд эргэх зай, арын суудалд сууж буухад хэр эвтэйг шалгаарай.", "Check parking manoeuvres and rear-seat access.") },
            ],
          },
          {
            title: text("JETOUR T2", "JETOUR T2"), href: "https://jetour.mn/models/t2",
            photo: photo("jetour-t2-idm", "https://jetour.mn/models/t2-phev", text("Ойн зам дээрх JETOUR T2 i-DM", "A JETOUR T2 i-DM on a forest track")),
            facts: [
              { label: useCase, value: text("Асфальт, шороон зам хосолсон гэр бүлийн аялал", "Family trips on paved and unpaved roads") },
              { label: check, value: text("Хөтлөгч, замын горим, газрын зай, тээшний багтаамжийг нягтлаарай.", "Check the drivetrain, terrain modes, ground clearance and boot space.") },
            ],
          },
          {
            title: text("JETOUR G700", "JETOUR G700"), href: "https://jetour.mn/models/g700",
            photo: sitePhotos.homeCompany[0],
            facts: [
              { label: useCase, value: text("Залгадаг хайбрид SUV-ээр холын аялал, бартаат замд явах", "Long trips and off-road driving in a plug-in hybrid SUV") },
              { label: check, value: text("Цахилгаанаар туулах зай, цэнэглэх холбогч, оврын хэмжээг шалгаарай.", "Check electric-only range, the charge connector and overall size.") },
            ],
          },
          {
            title: text("212", "212"), href: "brands/212",
            photo: photo("brand-212", "brands/212", text("Уулын зам дээр зогсож буй хар 212", "A black 212 parked on a mountain track")),
            facts: [
              { label: useCase, value: text("Ховил, чулуутай замаар тогтмол явах", "Frequent driving on rutted or rocky tracks") },
              { label: check, value: text("Хүндрүүлэгчийн удирдлага, доод хамгаалалт, явдлын тав тухыг шалгаарай.", "Check low-range controls, underbody protection and ride comfort.") },
            ],
          },
        ],
      },
      {
        heading: text("Нэг нөхцөлөөр туршиж үз", "Make the test drives comparable"),
        body: text(
          "T1, T2-ын бензин болон i-DM хувилбаруудыг тус тусад нь харьцуул. Өвөл хэрэглэх бол суудал, хүрд, шилний халаалт тухайн тоноглолд багтсан эсэхийг лавла. Цэнэглэдэг загварын хувьд гэр, ажлын байр эсвэл аяллын маршрутад тохирох цэнэглэгч ашиглах боломжоо шалга.",
          "Compare the petrol and i-DM versions of the T1 and T2 separately. For winter, ask what heating is fitted for the seats, steering wheel and glass on the trim you’re considering. If you’re looking at a plug-in model, check which chargers you can use at home, at work or along your route.",
        ),
        bullets: textList(
          [
            "Туршилтаар зогсоолд эргэж, бартаатай хэсгээр удаан явж үз. Арын суудлаас харагдах орчин, явдлын тав тухыг зорчигчдоороо үнэлүүл.",
            "Суудлуудыг ашиглаж байх үеийн тээшний зайгаа хэмж. Явах замдаа таарсан дугуй, нөөц дугуй болон авах гэж буй хувилбарын баталгааг лавла.",
          ],
          [
            "On each test drive, manoeuvre into a parking space and take a rough stretch at low speed. Ask rear passengers about visibility and ride comfort.",
            "Measure the boot with the seats in use. Ask about tyres for your route, the spare wheel and the warranty for the specific trim.",
          ],
        ),
        links: [
          link("https://jetour.mn/models", "JETOUR загварууд", "JETOUR models"),
          link("brands/212", "212-ын загварууд", "Explore the 212 range"),
          link("news/212-4x4-buying-guide", "212-ын хийц, тоноглолын тухай", "A closer look at the 212 4×4"),
          original(comparison),
        ],
      },
    ],
  },
  {
    id: "212-4x4-buying-guide",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, Medium " + offRoad + "; https://www.212.com.cn/html/news/27.html; https://www.212.com.cn/t01cf.html",
    sourceAuthor,
    sourceUrl: offRoad,
    title: text("212 4×4-ийн хийц, тоноглол, жолоодлого", "The 212 4×4 in detail: chassis, equipment and ride"),
    summary: text(
      "1960-аад оны BJ212-оос улбаатай шинэ 212 нь тусдаа рам, хатуу тэнхлэгээ хадгалжээ. Уг хийц бартаанд ямар учиртай, хотод хэр мэдрэгддэгийг танилцуулъя.",
      "The modern 212 carries forward a design that dates to the BJ212 of the 1960s. Here’s what its ladder frame, solid axles and equipment mean on a rough track and around town.",
    ),
    cover: photo(
      "news-guide-baw-cover",
      "Image supplied by Sain Motors for the article",
      text("Уулын горхи гаталж буй ногоон BAW 212", "A green BAW 212 crossing a mountain stream"),
    ),
    preferArticleCover: true,
    coverNote: text("BAW 212. Танилцуулгын дүрслэл.", "BAW 212. Illustrative image."),
    sections: [
      {
        heading: text("BJ212-оос өнөөгийн T01 хүртэл", "From the BJ212 to today’s T01"),
        photos: [
          photo("news-guide-baw-17", offRoad, text("212 болон УАЗ-469 автомашинууд зэрэгцэж зогсож буй нь", "A 212 parked next to a UAZ-469"),
            text("212 ба УАЗ-469. Тусдаа үеийн хоёр бартаат замын автомашин.", "A 212 and a UAZ-469, off-road vehicles from different eras.")),
        ],
        body: text(
          "212 брэнд уг загварынхаа түүхийг 1965 оноос эхлүүлдэг. Тухайн үеийн BJ212 нь бартаат замд ажиллах зориулалттай байв. 2024 онд шинэ үеэ танилцуулахдаа дөрвөлжин их бие, дугуй гэрлээ хадгалж, салон болон удирдлагыг шинэчилсэн. Халаалт, шил арчигч, жолоодлогын горимын товчлууруудыг бээлийтэй гараар ашиглаж үзэхэд энэ машины зориулалт илүү тодорхой болно.",
          "The 212 brand traces its origins to 1965 and the BJ212, a utility vehicle built for rough roads. When the new generation arrived in 2024, it kept the upright body and round headlights while updating the cabin and controls. Try the heating, wipers and driving-mode switches with winter gloves on to see how the layout works for you.",
        ),
      },
      {
        heading: text("Рам, тэнхлэг, хүндрүүлэгчийн үүрэг", "What the frame, axles and low range do"),
        photos: [
          photo("news-guide-baw-06", offRoad, text("212-ын урд тэнхлэг болон түдгэлзүүлэлтийг доороос харсан нь", "The 212’s front axle and suspension seen from underneath"),
            text("212-ын урд хатуу тэнхлэг", "The 212’s solid front axle")),
          photo("news-guide-baw-03", offRoad, text("212-ын капот нээлттэй, хөдөлгүүрийн тасалгаа харагдана", "The 212’s engine bay with the bonnet open"),
            text("212-ын хөдөлгүүрийн тасалгаа", "The 212’s engine bay")),
        ],
        body: text(
          "Тусдаа рам дээр их биеийг суурилуулдаг. Хатуу тэнхлэг нь зүүн, баруун дугуйг нэг хатуу хийцээр холбодог. Энэ зохион байгуулалт нь ховил, овойлттой замд түгээмэл ч тэгш зам дээрх явдлын мэдрэмж нь бие даасан түдгэлзүүлэлттэй SUV-ээс өөр. Хүндрүүлэгч буюу нам арааны горим нь өгсүүр, чулуутай хэсгийг бага хурдаар туулахад хэрэгтэй. Хөтлөгчийн горимыг ямар гадаргууд ашиглахыг тухайн машины гарын авлагаас шалга.",
          "The body sits on a separate ladder frame, and a solid axle links the wheels on either side. That layout is common on vehicles built for ruts and uneven ground and gives the 212 a different ride from an SUV with independent suspension. Low range helps the driver keep a slow, controlled pace on steep or rocky sections. Check the owner’s manual for the surfaces each four-wheel-drive setting is meant for.",
        ),
      },
      {
        heading: text("Туршилтын жолоодлогоор шалгах зүйл", "What to check on a test drive"),
        photos: [
          photo("news-guide-baw-07", offRoad, text("212-ын жолооны хүрд, хянах самбар, арааны хөшүүрэг", "The 212’s steering wheel, dashboard and gear selector"),
            text("212-ын жолоочийн хэсэг", "The 212 cockpit")),
          photo("news-guide-baw-11", offRoad, text("Орчны камерын дүрсийг харуулж буй дэлгэц", "Display showing the surround camera view"),
            text("Зурагт үзүүлсэн тоноглолын орчны камер", "A surround-view camera system fitted to the vehicle shown")),
          photo("news-guide-baw-12", offRoad, text("Хажуугийн цонхны гадна бэхэлсэн тоноглолын хавтан", "An accessory mounting panel beside the rear side window"),
            text("Зурагт үзүүлсэн автомашины гадна тоноглолын бэхэлгээ", "An exterior accessory mount on the vehicle shown")),
          photo("news-guide-baw-13", offRoad, text("212-ын урд бамперт суурилуулсан лебёдка", "A winch fitted to the front bumper of a 212"),
            text("Зурагт үзүүлсэн автомашины лебёдка", "The winch on the vehicle shown")),
        ],
        bullets: textList(
          [
            "Зогсоолд эргэхдээ жолооны хүрдний хариу үйлдэл, урд булангийн харагдац, тухайн хувилбарт 360° камер байвал дүрсийг нь шалга.",
            "Эвдрэлтэй зам дээр арын суудалд сууж үз. Хурд нэмэхэд салхины болон дугуйн чимээ танд хэр мэдрэгдэхийг анзаар.",
            "Тээшний хаалга хажуу тийш нээгдэхэд шаардагдах зайг хэмж. Ихэвчлэн авч явдаг ачаагаа арын суудлыг эвхэлгүй багтаах эсэхээ шалга.",
            "Нөөц дугуй, доод хамгаалалт, дифференциалын түгжээ, лебёдка зэрэг нь яг сонгосон хувилбарт багтах эсэхийг лавла. T01 Longwind-ийн тоноглолыг үйлдвэрийн жагсаалттай нь тулга.",
          ],
          [
            "When parking, check steering response, sightlines to the front corners and the 360° camera if fitted.",
            "Ride in the back over a rough stretch and listen for tyre and wind noise at higher speeds.",
            "Allow room for the side-hinged tailgate and check that your usual gear fits with the rear seats up.",
            "Confirm which spare wheel, underbody protection, differential locks and winch are included on your trim. For the T01 Longwind, check the factory equipment list.",
          ],
        ),
        links: [
          link("brands/212", "212 брэндтэй танилцах", "Explore 212"),
          link("locations", "Шоурум олох", "Find a showroom"),
          link("https://www.212.com.cn/t01cf.html", "Үйлдвэрлэгчийн T01 Longwind танилцуулга", "Manufacturer’s T01 Longwind specifications"),
          original(offRoad),
        ],
      },
    ],
  },
  {
    id: "ev-and-phev-guide",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, Medium " + technology + "; https://www.mi.com/global/promotion/2026/about-xiaomi/; https://www.byd.com/eu/technology/byd-blade-battery; https://afdc.energy.gov/vehicles/electric-basics-phev; " + yangwangU8 + "; " + xpengX2,
    sourceAuthor,
    sourceUrl: technology,
    title: text("Цахилгаан, залгадаг хайбрид ба ухаалаг автомашин", "Electric cars, plug-in hybrids and the software behind them"),
    summary: text(
      "Батарей, цэнэглэлт, программ хангамж Хятадын автомашиныг хэрхэн өөрчилсөн бэ? Цахилгаан болон залгадаг хайбридын ялгааг Монголд өдөр тутам унах нөхцөлөөр тайлбарлав.",
      "Battery design, charging and software have reshaped China’s car industry. Here’s how to assess those changes when choosing an electric or plug-in hybrid car in Mongolia.",
    ),
    cover: photo("news-guide-technology-09", "supplied by B. Batsuren, 2026-12-14", text("Далайд явж буй BYD Zhengzhou автомашин тээврийн хөлөг онгоц", "The BYD Zhengzhou car carrier sailing at sea")),
    coverNote: text("BYD Zhengzhou, BYD-ийн автомашин тээврийн хөлөг онгоц", "BYD Zhengzhou, a BYD car carrier"),
    sections: [
      {
        heading: text("Үйлдвэрээс жолоочийн суудал хүртэл", "From the factory to the driver’s seat"),
        photos: [
          photo("news-guide-technology-02", technology, text("Бээжингийн Тяньаньмэний урд явж буй хар түүхэн автомашин", "A historic black saloon passing Tiananmen in Beijing"),
            text("Бээжин хотын түүхэн зураг", "An archival image from Beijing")),
        ],
        body: text(
          "Хятадын автомашины салбарт батарей үйлдвэрлэгчид болон хэрэглээний электроникийн компаниуд өөр өөр туршлага авчирсан. BYD батарей хөгжүүлж эхэлсэн туршлагаа автомашинд ашиглаж, Blade батарей болон DM-i залгадаг хайбридын системээ бүтээсэн. Ухаалаг утсаар танигдсан Xiaomi 2024 онд анхны цахилгаан седанаа гаргаж, автомашины үйлдвэрлэлд орсон. Утасны апп, дуут удирдлага, утасгүй программын шинэчлэлт зэрэг нь ийм хөгжлийн жолоочид шууд мэдрэгдэх хэсэг юм.",
          "Battery makers and consumer electronics companies brought different expertise to China’s car industry. BYD carried its battery experience into cars, developing the Blade Battery and its DM-i plug-in hybrid system. Xiaomi, known for its phones, launched its first electric sedan in 2024. Drivers encounter this shift through features such as phone apps, voice controls and wireless software updates.",
        ),
      },
      {
        heading: text("Хөдөлгүүрийн технологийн хоёр туршилт", "Two experiments with electric drive"),
        body: text(
          "Yangwang U8 Premium Edition-д BYD онцгой нөхцөлд усан дээр хөвөх горим суурилуулсан. Харин XPENG-ийн салбар XPENG AEROHT цахилгаанаар босоо хөөрч, буудаг X2 загвараа 2022 онд Дубайд анх олон нийтэд нисгэж үзүүлсэн. Аль аль нь цахилгаан мотор ашигласан ч нэг нь бартаат замын автомашины аюулгүйн шийдэл, нөгөө нь нисэх төхөөрөмжийн туршилт юм.",
          "The Yangwang U8 Premium Edition uses an emergency flotation system developed by BYD. XPENG’s affiliate XPENG AEROHT took electric propulsion in a different direction with the X2, a vertical take-off and landing aircraft that made its first public flight in Dubai in 2022.",
        ),
        photos: [
          photo("news-guide-technology-08", technology, text("Хотын дээгүүр нисэж буй XPENG X2 загварын дүрслэл", "A visual of the XPENG X2 over a city"),
            text("XPENG X2 туршилтын загварын дүрслэл", "The experimental XPENG X2 visual")),
        ],
        links: [
          link(yangwangU8, "BYD-ийн Yangwang U8 танилцуулга", "BYD’s introduction to the Yangwang U8"),
          link(xpengX2, "XPENG X2-ын анхны олон нийтийн нислэг", "The XPENG X2’s first public flight"),
        ],
      },
      {
        heading: text("Бүрэн цахилгаан ба залгадаг хайбридын ялгаа", "How a battery-electric car and a plug-in hybrid differ"),
        comparison: [
          {
            title: text("Бүрэн цахилгаан (BEV)", "Battery-electric (BEV)"),
            facts: [
              { label: power, value: text("Батарей нь цахилгаан моторт эрчим хүч өгнө.", "A battery supplies the electric motor.") },
              { label: charging, value: text("Гэрт, ажил дээр эсвэл нийтийн цэнэглэгчээр цэнэглэнэ.", "Charge at home, at work or at public chargers.") },
              { label: range, value: text("Нэг цэнэгийн зай болон туршилтын аргачлалыг шалгаарай.", "Check the range per charge and the test cycle behind the figure.") },
            ],
          },
          {
            title: text("Залгадаг хайбрид (PHEV)", "Plug-in hybrid (PHEV)"),
            facts: [
              { label: power, value: text("Цахилгаан мотор, цэнэглэдэг батарей, түлшний хөдөлгүүртэй.", "A motor and rechargeable battery work alongside a fuel engine.") },
              { label: charging, value: text("Тогтмол цэнэглэвэл өдөр тутмын замынхаа илүү их хэсгийг цахилгаанаар туулна.", "Charge regularly to cover more everyday trips on electricity.") },
              { label: range, value: text("Дан цахилгааны зай болон түлштэй нийлсэн зайг тусад нь харна уу.", "Look up electric-only and combined range separately.") },
            ],
          },
        ],
      },
      {
        heading: text("Өвлийн маршрут, ашиглах функц хоёроо шалга", "Check your winter route and the features you’ll use"),
        photos: [
          photo("news-guide-technology-04", technology, text("Оройн гэрэлд харагдах Сайн Моторсын BYD 4S шоурум", "Sain Motors’ illuminated BYD 4S showroom at night"),
            text("Сайн Моторсын BYD 4S шоурум", "Sain Motors’ BYD 4S showroom")),
        ],
        body: text(
          "Хүйтэн агаар, салоны халаалт цэнэгээр туулах зайд нөлөөлдөг. Улаанбаатар дахь өдөр тутмын тойрох замаа бодитоор тооцоод, гэрийн эсвэл ажлын цэнэглэгчээ тодорхойл. Хот хооронд явах бол маршрутынхаа цэнэглэх цэг, холбогчийн нийцлийг шалга. Загваруудын туулах зайг ижил туршилтын аргачлалаар гаргасан үзүүлэлтээр харьцуул.",
          "Cold weather and cabin heat affect how far a charge will take you. Map out a normal day in Ulaanbaatar and identify where you can plug in at home or at work. For intercity trips, check the chargers on your route and whether your connector works with them. Compare published range figures measured on the same test cycle.",
        ),
        bullets: textList(
          [
            "Туршилтын жолоодлогоор халаалт, камер, газрын зураг, утсаа холбох үйлдлийг өөрөө хийж үз.",
            "Апп, дуут удирдлагын хэл, шинэчлэлт сонгосон хувилбарт Монголд ажиллах эсэхийг лавла.",
          ],
          [
            "On a test drive, try the heating, cameras, maps and phone pairing yourself.",
            "Ask which app features, voice-control languages and updates work on your trim in Mongolia.",
          ],
        ),
        links: [
          link("brands/byd", "BYD цахилгаан ба залгадаг хайбрид загварууд", "BYD electric and plug-in hybrid models"),
          link("https://jetour.mn/models", "JETOUR загварууд", "JETOUR models"),
          link("https://afdc.energy.gov/vehicles/electric-basics-phev", "Залгадаг хайбрид хэрхэн ажилладаг вэ?", "How plug-in hybrids work (U.S. Department of Energy)"),
          original(technology),
        ],
      },
    ],
  },
  {
    id: "chinese-car-brands-guide",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, Medium " + manufacturers + "; https://www.cheryinternational.com/global/aboutchery/introduction/index.html; https://www.volvocars.com/us/media/press-releases/EA684413E9219108/; https://www.byd.com/eu/about-byd; " + fawHistory + "; " + hiphiA,
    sourceAuthor,
    sourceUrl: manufacturers,
    title: text("Хятадын автомашины үйлдвэрлэл ба Монголд танил болсон брэндүүд", "How China built its car industry and the brands now in Mongolia"),
    summary: text(
      "Уху хотын Chery, Volvo Cars-ийг авсан Geely, батарейгаас эхэлсэн BYD гурав салбартаа өөр өөр замаар орж иржээ. Тэдний түүхийг Монголд танил брэндүүдтэй нь холбож үзье.",
      "Chery grew from a factory in Wuhu, Geely took an international route and BYD started with batteries. Their histories help explain the range of Chinese brands and vehicles in Mongolia.",
    ),
    cover: photo("news-guide-manufacturers-02", manufacturers, text("Улаан хүрээтэй барилгын дэргэд зогсох хар Hongqi CA773", "A black Hongqi CA773 parked beside a building with red trim")),
    coverNote: text("Hongqi CA773. Эх нийтлэлийн зураг.", "Hongqi CA773. Image from the original article."),
    sections: [
      {
        heading: text("Чанчүнь дахь FAW үйлдвэр", "The FAW plant in Changchun"),
        body: text(
          "1953 онд Чанчүнь хотод FAW үйлдвэрийн суурийг тавьсан. Тус үйлдвэрээс Jiefang ачааны машин, Dongfeng суудлын автомашин, Hongqi дээд ангиллын седан гарч байв. Нүүр зурагт буй Hongqi CA773 нь энэ үйлдвэрийн седан загваруудын нэг.",
          "Work began on the FAW plant in Changchun in 1953. The plant went on to produce Jiefang trucks, Dongfeng passenger cars and Hongqi luxury saloons. The Hongqi CA773 shown on the cover is one of the factory’s saloon models.",
        ),
        photos: [
          photo("news-guide-manufacturers-03", manufacturers, text("Үйлдвэрийн гадна цугларсан олон хүний хар цагаан зураг", "An archival photograph of a crowd outside the FAW plant"),
            text("FAW үйлдвэрийн архивын зураг", "An archival photo of the FAW plant")),
        ],
        links: [link(fawHistory, "Чанчүнь дахь FAW үйлдвэрийн түүх", "History of the FAW plant in Changchun")],
      },
      {
        heading: text("Уху хотоос аяллын SUV хүртэл", "From Wuhu to travel SUVs"),
        body: text(
          "1990-ээд оны Хятадад төрийн том үйлдвэрүүдийн зэрэгцээ орон нутагт шинэ үйлдвэрлэгчид гарч ирсэн. Chery 1997 онд Аньхой мужийн Уху хотод байгуулагдаж, суудлын автомашин үйлдвэрлэж эхэлсэн. Гадаад зах зээлд гарч хүрээгээ тэлсэн Chery группийн аялалд чиглэсэн JETOUR брэнд 2018 онд танилцуулагдсан. Тиймээс Chery болон JETOUR нь нэг группийн гаралтай ч загварын хүрээ, зориулалт нь өөр.",
          "In the 1990s, new regional carmakers emerged alongside China’s large state-owned factories. Chery was founded in Wuhu, Anhui province, in 1997 and went on to export its passenger cars. JETOUR launched in 2018 as the group’s travel-focused brand. The two names share a parent but have different lineups.",
        ),
      },
      {
        heading: text("Geely ба BYD-ийн өссөн зам", "How Geely and BYD grew"),
        photos: [
          photo("news-guide-manufacturers-06", manufacturers, text("Үзэсгэлэнд байрлуулсан ногоон, цагаан өнгийн BYD цахилгаан автомашин", "An early green-and-white BYD electric car in an exhibition"),
            text("Үзэсгэлэнд тавьсан BYD-ийн анхны үеийн цахилгаан автомашин", "An early BYD electric car on display")),
        ],
        body: text(
          "Geely Holding 2010 онд Volvo Cars-ийг худалдан авснаар олон улсын автомашины салбарт хүрээгээ тэлсэн. Тус группийн өөр нэг брэнд RIDDARA бүрэн цахилгаан пикап үйлдвэрлэдэг. BYD цэнэглэдэг батарейгаар ажлаа эхлүүлж, 2003 онд автомашины үйлдвэрлэлд орсон. 2008 онд үйлдвэрлэлд гаргасан F3DM нь өнөөгийн залгадаг хайбрид загваруудынх нь өмнөх үе байлаа.",
          "Geely Holding expanded internationally when it acquired Volvo Cars in 2010. Its brands also include RIDDARA, which makes electric pickups. BYD began in rechargeable batteries and entered the car industry in 2003. The F3DM it put into production in 2008 was a forerunner of its current plug-in hybrids.",
        ),
      },
      {
        heading: text("Орчин үеийн цахилгаан загварууд", "Modern electric performance cars"),
        body: text(
          "Human Horizons 2023 онд Шанхайд HiPhi A цахилгаан спорт автомашиныг танилцуулсан. Тансаг зэрэглэлийн цахилгаан автомашин хөгжүүлэх болсон нь Хятадын үйлдвэрлэгчид хотын жижиг машинаас эхлээд спорт автомашинд хүртэл батарей, цахилгаан мотор ашиглаж буйн нэг жишээ юм.",
          "Human Horizons unveiled the HiPhi A electric performance car in Shanghai in 2023. It illustrates how Chinese manufacturers have applied battery and motor technology to everything from small city vehicles to high-performance cars.",
        ),
        photos: [
          photo("news-guide-manufacturers-05", manufacturers, text("Улбар шар гэрэлтэй танхимд байрлуулсан HiPhi A", "A HiPhi A on display in a hall with orange lighting"),
            text("Шанхайд танилцуулсан HiPhi A загварын зураг", "Promotional image of the HiPhi A unveiled in Shanghai")),
        ],
        links: [link(hiphiA, "Human Horizons-ийн HiPhi A танилцуулга", "Human Horizons’ introduction to the HiPhi A")],
      },
      {
        heading: text("Монголд ямар төрлийн загварууд бий вэ?", "What these brands build for different needs"),
        photos: [
          photo("news-guide-manufacturers-01", manufacturers, text("Үдшийн хотын дэвсгэртэй AITO M9", "An AITO M9 against a city skyline at dusk"),
            text("AITO M9", "AITO M9")),
        ],
        body: text(
          "Монголд санал болгож буй загварууд үйлдвэрлэгч бүрийн чиглэлийг харуулдаг. BYD бүрэн цахилгаан болон залгадаг хайбрид, JETOUR аяллын SUV, 212 бартаат замын 4×4 загвараар танигдсан. CHERY RELY болон RIDDARA пикаптай бол MAXUS фургон, олон суудалтай автомашины сонголттой.",
          "Vehicles offered in Mongolia show how varied these lineups are. BYD offers battery-electric and plug-in hybrid models, JETOUR builds travel SUVs, and 212 focuses on off-road 4×4s. CHERY RELY and RIDDARA make pickups, while MAXUS offers vans and people carriers.",
        ),
        links: [
          link("brands", "Сайн Моторсын брэндүүд", "Sain Motors brands"),
          link("brochures", "Автомашины каталог", "Vehicle catalogue"),
          link("news/ev-and-phev-guide", "Цахилгаан ба залгадаг хайбридын ялгаа", "Electric and plug-in hybrid guide"),
          original(manufacturers),
        ],
      },
    ],
  },
  {
    id: "vehicle-purchase-checklist",
    category: "guide",
    status: "sourced",
    source: "Б. Батсүрэн, Medium " + purchase + "; https://www.byd.com/eu/ownership/faq; Сайн Моторсын баталгаа, засвар үйлчилгээний мэдээлэл",
    sourceAuthor,
    sourceUrl: purchase,
    title: text("Автомашин авахад аппын эрх, баталгаа, сервисээ шалгах нь", "Buying a connected car? Check the app, warranty and service"),
    summary: text(
      "Машины түлхүүртэйгээ хамт аппын үндсэн эзэмшигчийн эрхийг аваарай. Импортын түүх, баталгаа, сэлбэг болон сервисийг гэрээ байгуулахаас өмнө хэрхэн шалгах вэ?",
      "Take control of the car’s owner account when you take the keys. Use this checklist to verify its import history, warranty, parts and service before you sign.",
    ),
    cover: photo("news-guide-purchase-01", purchase, text("Талбайд олон эгнээгээр байрлуулсан автомашинуудыг дээрээс харсан зураг", "An overhead view of rows of cars in a vehicle lot")),
    coverNote: text("Эх нийтлэлийн жишээ зураг", "Illustrative image from the original article"),
    sections: [
      {
        heading: text("Аппын үндсэн эзэмшигчийн эрх гэж юу вэ?", "What does the primary owner account control?"),
        body: text(
          "Холболттой автомашины хувьд үйлдвэрлэгчийн аппын үндсэн эзэмшигчийн бүртгэлээр хаалга түгжих, салон халаах, цэнэгийн түвшин харах зэрэг функцийг загвараас нь хамааран удирдаж болно. Хэрэв машиныг өмнөх эзэмшигч эсвэл зуучлагчийн бүртгэлтэй холбосон бол аппын эрхийг хэрхэн шилжүүлэхийг урьдчилан тодруул. Импортолсон зах зээлээс нь хамаараад бүртгэхэд дэмждэг утасны дугаар, аппын бүс, ажиллах функц өөр байж болно.",
          "Depending on the car, the primary account in the manufacturer’s app can lock the doors, warm the cabin or show charging status. If the vehicle is already linked to a previous owner or an intermediary, confirm how that access will be transferred. The market the car came from can affect which phone numbers, app regions and features it supports.",
        ),
      },
      {
        heading: text("Гэрээ байгуулахаас өмнө", "Before you sign"),
        body: text(
          "Албан ёсны борлуулалтын сувгаас гадуур орж ирсэн, гүйлт багатай машин өмнө нь өөр улсад бүртгэгдсэн байж болно. «Тэг км» гэсэн зар харсан бол анхны бүртгэл, импортын баримт болон Монголд үйлчлэх баталгааг асуугаарай. Үнийн санал, гэрээ, автомашин дээрх арлын дугаар (VIN) хоорондоо таарч буйг шалга.",
          "A low-mileage car sold outside the official distribution network may already have been registered abroad. If it is advertised as ‘zero kilometres’, ask for the first registration, import paperwork and the warranty that applies in Mongolia. Check that the vehicle identification number (VIN) matches on the quote, contract and car.",
        ),
        bullets: textList(
          [
            "Баталгааг хэн хариуцах, хэзээнээс эхлэх, хэдэн жил эсвэл хэдэн км хүчинтэйг бичгээр ав. Цахилгаан болон хайбрид загварын батарейд тусдаа нөхцөл байгаа эсэхийг асуу.",
            "Тогтмол үйлчилгээ, оношилгоо, сэлбэгийн захиалгыг хаана хийлгэхээ тогтоо. Аппын бүртгэлээ солих, сэргээхэд ямар сувгаар хандахаа лавла.",
          ],
          [
            "Get written confirmation of who honours the warranty, its start date, and its time and mileage limits. Ask about separate battery coverage on electric and hybrid models.",
            "Identify where to book maintenance, get diagnostics and order parts. Ask which support channel can transfer or recover app access.",
          ],
        ),
      },
      {
        heading: text("Машинаа хүлээн авахдаа", "At handover"),
        bullets: textList(
          [
            "Үйлдвэрлэгчийн аппыг өөрийн утсанд суулгаж, автомашинаа өөрийн бүртгэлд холбо. Өмнөх эзэмшигчийн бүртгэл, хэрэгцээгүй дижитал түлхүүрийг салгасныг шалга.",
            "Дэмждэг бол салон халаах, түгжээ удирдах, цэнэг харах зэрэг ашиглахаар төлөвлөсөн функцээ утаснаасаа турш.",
            "Үндсэн болон нөөц түлхүүр, баталгааны баримт, гарын авлагаа аваад, утсаа солиход бүртгэлээ хэрхэн сэргээхийг лавла.",
          ],
          [
            "Install the manufacturer’s app on your own phone and pair the car with your account. Confirm that access for the previous owner and any unneeded digital keys has been removed.",
            "Try the functions you plan to use from your phone, such as preheating, locking or checking the charge, where supported.",
            "Collect the main and spare keys, warranty paperwork and owner’s manual. Ask how to recover the account if you change phones.",
          ],
        ),
        links: [
          link("services", "Баталгаа, засвар үйлчилгээ", "Warranty and service"),
          link("locations", "Шоурум, сервисийн байршил", "Showrooms and service centres"),
          original(purchase),
        ],
      },
    ],
  },
];

const medium = mediumOriginals as Record<string, OriginalGuide & { publishedAt: string }>;
const supplied = guideOriginals as Record<Locale, Record<string, OriginalGuide>>;

export const carGuides = guides.map<NewsArticle>(guide => {
  const post = medium[guide.id];
  const originals = { mn: post ?? supplied.mn[guide.id], en: supplied.en[guide.id] };
  return {
    ...guide,
    originals,
    publishedAt: post?.publishedAt,
    date: post ? { value: post.publishedAt.slice(0, 10), precision: "day" } : guide.date,
    title: text(originals.mn.title, originals.en.title),
  };
});
