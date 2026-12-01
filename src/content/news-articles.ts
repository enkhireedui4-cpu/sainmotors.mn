import type { NewsArticle } from "./types";
import { carGuides } from "./car-guides.ts";

/** Distinct bilingual stories; photos are curated for different event moments and relevant locations. */
export const newsArticles: NewsArticle[] = [
  ...carGuides,
  {
    "id": "byd-official-distributor-2025",
    "category": "news",
    "title": {
      "mn": "Сайн Моторс BYD брэндийн Монгол дахь албан ёсны дистрибьютор боллоо",
      "en": "Sain Motors becomes BYD’s official distributor in Mongolia"
    },
    "date": {
      "value": "2025-10-01",
      "precision": "day"
    },
    "location": {
      "mn": "Улаанбаатар",
      "en": "Ulaanbaatar"
    },
    "cover": {
      "key": "news-byd-signing-01",
      "status": "sourced",
      "source": "User-supplied BYD signing photographs, 2026-11-17: 555996136_122120164316977197_1233313009351694136_n.jpg",
      "alt": {
        "mn": "BYD болон Сайн Моторсын төлөөлөгчид улаан хавтас барин гар барьж буй нь",
        "en": "BYD and Sain Motors representatives shaking hands while holding red folders"
      },
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторс ХХК 2025 оны 10 дугаар сарын 1-нд Улаанбаатар хотод BYD компанитай албан ёсны дистрибьюторын гэрээ байгууллаа. Энэхүү хамтын ажиллагаа нь BYD-ийн цахилгаан болон залгадаг хосолсон хөдөлгүүртэй автомашин, шинэ технологийг Монголын хэрэглэгчдэд албан ёсны эрхтэйгээр хүргэх боломжийг өргөжүүлж байна.",
          "en": "On 1 October 2025, Sain Motors LLC signed an official distributor agreement with BYD in Ulaanbaatar. The partnership expands access to BYD’s electric and plug-in hybrid vehicles and technologies through an authorised distributor in Mongolia."
        }
      },
      {
        "heading": {
          "mn": "Улаанбаатар хотод болсон гэрээ байгуулах ёслол",
          "en": "The signing ceremony in Ulaanbaatar"
        },
        "body": {
          "mn": "Гэрээнд BYD компанийн үйл ажиллагааны төв болон Ази, Номхон далайн автомашин борлуулалтын салбар хариуцсан захирал Ли Бин, Сайн Моторс ХХК-ийн гүйцэтгэх захирал Б. Амгалантуяа нар гарын үсэг зурсан юм.\n\nТалууд урт хугацааны хамтын ажиллагааныхаа хүрээнд Монголын зам, цаг уурын нөхцөл болон хэрэглэгчдийн хэрэгцээг харгалзан цахилгаан, залгадаг хосолсон хөдөлгүүрийн технологийг танилцуулах, борлуулалтын дараах үйлчилгээг хөгжүүлэх чиглэлээр хамтран ажиллахаа илэрхийллээ.",
          "en": "The agreement was signed by Li Bing, Head of BYD’s Operations Center and Asia-Pacific Automotive Sales Division, and B. Amgalantuya, Executive Director of Sain Motors LLC.\n\nBoth companies expressed their commitment to a long-term partnership that introduces electric and plug-in hybrid technologies while taking Mongolia’s climate, road conditions and customer needs into account. After-sales support is also a focus of the collaboration."
        },
        "photos": [
          {
            "key": "news-byd-signing-03",
            "status": "sourced",
            "source": "User-supplied BYD signing photographs: 556836629_122120164490977197_2324349703791219788_n.jpg",
            "alt": {
              "mn": "BYD болон Сайн Моторсын багийнхан гэрээнд гарын үсэг зурах үеэр",
              "en": "BYD and Sain Motors teams during the agreement signing"
            }
          }
        ]
      },
      {
        "heading": {
          "mn": "BYD 4S шоурум: дөрвөн үйлчилгээг нэг дор",
          "en": "The BYD 4S showroom: four services in one place"
        },
        "body": {
          "mn": "Хамтын ажиллагааны дараа Сайн Моторс Улаанбаатар хотод Хятадын автомашины брэндэд зориулсан Монголын анхны 4S шоурумыг нээлээ. Цамбагаравын баруун урд байрлах BYD 4S шоурум нь автомашин худалдаалахаас гадна засвар үйлчилгээ, сэлбэг болон хэрэглэгчийн санал судалгааг нэг дор төвлөрүүлсэн.",
          "en": "Following the partnership, Sain Motors opened Mongolia’s first 4S showroom dedicated to a Chinese automotive brand. Located south-west of Tsambagarav in Ulaanbaatar, the BYD 4S showroom brings vehicle sales, service, spare parts and customer feedback together under one roof."
        },
        "bullets": {
          "mn": [
            "Sales — Борлуулалт: BYD-ийн цахилгаан болон DM-i залгадаг хосолсон хөдөлгүүртэй загваруудыг биечлэн үзэж, мэдээлэл авах үзэсгэлэнгийн танхим.",
            "Service — Засвар үйлчилгээ: үйлдвэрийн сургалтад хамрагдсан техникийн баг, засвар үйлчилгээ болон оношилгооны тоног төхөөрөмж.",
            "Spare Parts — Сэлбэг: BYD-ийн оригинал сэлбэг, дагалдах хэрэгслийн нийлүүлэлт, захиалга.",
            "Survey — Санал судалгаа: хэрэглэгчийн санал хүсэлт, хэрэгцээг судалж, үйлчилгээг сайжруулах тогтолцоо."
          ],
          "en": [
            "Sales: an exhibition space where customers can explore BYD’s electric and DM-i plug-in hybrid models in person.",
            "Service: maintenance and diagnostics supported by equipped facilities and factory-trained technicians.",
            "Spare Parts: genuine BYD components, accessories and parts ordering.",
            "Survey: customer feedback and research used to improve services and the ownership experience."
          ]
        },
        "photos": [
          {
            "key": "news-imported-byd4s-01",
            "alt": {
              "mn": "Гэрэлтсэн BYD болон Сайн Моторсын хаягтай шоурумын гадна тал",
              "en": "Exterior of a showroom with illuminated BYD and Sain Motors signage"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Official Distributor for BYD in Mongolia (October 2025)/558865575_122122218944977197_3880594112570856320_n.jpg",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Технологи болон борлуулалтын дараах дэмжлэг",
          "en": "Technology backed by after-sales support"
        },
        "body": {
          "mn": "BYD-ийн Blade Battery зэрэг батарей, хөдөлгүүрийн технологийг Сайн Моторсын орон нутгийн туршлага, борлуулалтын дараах үйлчилгээтэй хослуулснаар хэрэглэгчдэд автомашинаа сонгохоос эхлээд ашиглах хугацаанд нь зөвлөгөө, дэмжлэг үзүүлэх зорилготой. Загвар бүрийн тоноглол, үйлдвэрийн баталгаа, засвар үйлчилгээний нөхцөлийг BYD-ийн багаас дэлгэрэнгүй лавлах боломжтой.",
          "en": "The partnership combines BYD battery and powertrain technologies, including the Blade Battery, with Sain Motors’ local experience and after-sales infrastructure. Customers can speak with the BYD team about model specifications, manufacturer warranties and the service terms available for their vehicle."
        },
        "photos": [
          {
            "key": "news-imported-byd4s-02",
            "alt": {
              "mn": "BYD автомашинууд, өргөгч бүхий засвар үйлчилгээний танхим",
              "en": "Service workshop with BYD vehicles and vehicle lifts"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Official Distributor for BYD in Mongolia (October 2025)/558087309_122122219772977197_1798659017690826223_n.jpg",
            "focus": "50% 50%"
          }
        ]
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "riddara-mongolia-launch-2025",
    "category": "news",
    "title": {
      "mn": "Geely Riddara брэндийг Монголд албан ёсоор танилцууллаа",
      "en": "Geely Riddara officially launches in Mongolia"
    },
    "date": {
      "value": "2025-03-28",
      "precision": "day"
    },
    "location": {
      "mn": "Зайсан Хилл эвент холл, Улаанбаатар",
      "en": "Zaisan Hill Event Hall, Ulaanbaatar"
    },
    "cover": {
      "key": "news-imported-riddara-01",
      "alt": {
        "mn": "Geely Riddara болон Сайн Моторсын дистрибьюторын гэрээний ёслолын үеэр төлөөлөгчид гар барьж буй нь",
        "en": "Representatives shaking hands at the Geely Riddara and Sain Motors distributor agreement ceremony"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: Sain Motors LLC Redefines Mongolia’s Automotive Landscape as Official Distributor for 11 Leading Global Brands/nnd68k_1_x974.jpg",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторс ХХК 2025 оны гуравдугаар сард Geely Riddara брэндийн Монгол дахь албан ёсны дистрибьютор болж, Монголын анхны бүрэн цахилгаан пикапыг танилцууллаа. Брэндийн албан ёсны нээлт 2025 оны 3 дугаар сарын 28-нд Зайсан Хилл эвент холлд болсон юм.",
          "en": "In March 2025, Sain Motors LLC became Geely Riddara’s official distributor in Mongolia, introducing the country’s first fully electric pickup truck. The official launch took place at Zaisan Hill Event Hall on 28 March 2025."
        }
      },
      {
        "heading": {
          "mn": "Албан ёсны эрхийн гэрчилгээг гардууллаа",
          "en": "Presentation of the official distributor certificate"
        },
        "body": {
          "mn": "Нээлтийн үеэр Geely Riddara брэндийн олон улсын бүтээгдэхүүн хөгжүүлэлтийн баг Сайн Моторс ХХК-д албан ёсны дистрибьюторын эрхийн гэрчилгээг гардуулсан. Ингэснээр Монголын хэрэглэгчдэд Riddara брэндийн цахилгаан пикапыг албан ёсны борлуулалт, мэргэжлийн зөвлөгөөний хамт хүргэх хамтын ажиллагааг эхлүүлэв.",
          "en": "Geely Riddara’s international product development team presented Sain Motors LLC with the official distributor certificate during the launch. The partnership established an authorised route for Mongolian customers to explore and purchase Riddara electric pickups with advice from the local brand team."
        }
      },
      {
        "heading": {
          "mn": "Цахилгаан пикапын шинэ сонголт",
          "en": "A new choice in electric pickups"
        },
        "body": {
          "mn": "Geely-ийн цахилгаан пикапт зориулсан M.A.P платформд суурилсан Riddara RD6 нь пикапын ачаа тээвэрлэх боломжийг SUV ангиллын тав тухтай хослуулдаг. Өдөр тутмын хэрэглээ, ажил болон аялалд тохирох загварын талаар Riddara-ийн багаас зөвлөгөө авч, тоноглол, баталгаа, үйлчилгээний нөхцөлтэй танилцах боломжтой.",
          "en": "Built on Geely’s M.A.P platform for electric pickups, the Riddara RD6 combines pickup utility with SUV-style comfort. Customers can speak with the Riddara team about everyday use, work and travel, as well as model specifications, warranty and service terms."
        },
        "photos": [
          {
            "key": "news-imported-riddara-02",
            "alt": {
              "mn": "Geely Riddara хаягтай шоурумын өмнө тавцан дээр байрлуулсан цагаан пикап",
              "en": "A white pickup on a display ramp outside a Geely Riddara showroom"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Sain Motors LLC Redefines Mongolia’s Automotive Landscape as Official Distributor for 11 Leading Global Brands/550664735_122159569160766037_8655447382126197982_n.jpg",
            "focus": "50% 50%"
          }
        ]
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "regional-showrooms-darkhan-erdenet",
    "category": "news",
    "title": {
      "mn": "Дархан, Эрдэнэт хотод Сайн Моторсын салбарын сүлжээ өргөжлөө",
      "en": "Sain Motors expands its showroom network in Darkhan and Erdenet"
    },
    "location": {
      "mn": "Дархан, Эрдэнэт",
      "en": "Darkhan and Erdenet"
    },
    "cover": {
      "key": "news-imported-regional-01",
      "alt": {
        "mn": "Сайн Моторсын улаан хаягтай салбарын барилга, өмнө нь байрлах автомашинууд",
        "en": "A Sain Motors branch building with red signage and vehicles outside"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: Regional Expansion — New Showrooms in Darkhan and Erdenet/841412013_122263498868132593_5224377753639906511_n.jpg",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторс ХХК Дархан, Эрдэнэт хотод шоурумын үйл ажиллагаагаа өргөжүүлж, орон нутгийн хэрэглэгчдэд шинэ автомашинтай биечлэн танилцах боломжийг ойртуулж байна. Албан ёсны эрхтэйгээр төлөөлдөг 11 брэндийн мэдээлэл, борлуулалтын зөвлөгөө болон үйлчилгээний нөхцөлийг бүсийн багуудаас авах боломжтой.",
          "en": "Sain Motors LLC is expanding its regional presence through showrooms in Darkhan and Erdenet, bringing new vehicles closer to local customers. Regional teams provide information about the company’s 11 officially represented brands, purchasing options and available ownership services."
        },
        "photos": [
          {
            "key": "news-imported-regional-02",
            "alt": {
              "mn": "Шоурумын танхимд автомашинуудтай танилцаж буй зочид",
              "en": "Visitors exploring cars inside a showroom"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Regional Expansion — New Showrooms in Darkhan and Erdenet/840901123_122263633430132593_2103802811582350591_n.jpg",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Дархан хотын шоурум",
          "en": "The Darkhan showroom"
        },
        "body": {
          "mn": "Дархан плазагаас Шинэ Дархан руу явах гол зам дагуу байрлах Сайн Моторсын шоурумд SUV, пикап, цахилгаан болон залгадаг хосолсон хөдөлгүүртэй автомашины талаар мэдээлэл авч, загваруудыг харьцуулан үзэх боломжтой. Мөн үйлдвэрийн баталгаа, сэлбэгийн захиалга болон боломжит санхүүжилтийн нөхцөлийг салбарын багаас лавлаж болно.",
          "en": "Located on the main road from Darkhan Plaza towards New Darkhan, the showroom offers advice on SUVs, pickups, electric vehicles and plug-in hybrids. Visitors can compare models and ask the regional team about manufacturer warranties, parts ordering and available financing arrangements."
        }
      },
      {
        "heading": {
          "mn": "Эрдэнэт хотын хэрэглэгчдэд ойртлоо",
          "en": "Closer to customers in Erdenet"
        },
        "body": {
          "mn": "Орхон аймгийн иргэд, аж ахуйн нэгжүүд Эрдэнэт дэх салбараар дамжуулан суудлын, бартаат замын болон арилжааны зориулалттай автомашины мэдээлэл авах боломжтой. Загвар үзэх, туршилтын жолоодлого болон техникийн үйлчилгээтэй холбоотой хүсэлтээ салбарын багтай урьдчилан тохиролцсоноор Улаанбаатар хот руу зорчихын өмнө шаардлагатай мэдээллээ орон нутагтаа авахад дөхөм болно.",
          "en": "The Erdenet branch gives drivers and businesses in Orkhon province a local point of contact for passenger, off-road and commercial vehicles. Customers can discuss model viewings, test-drive requests and technical support with the branch team before arranging their visit."
        }
      },
      {
        "heading": {
          "mn": "Зочлохын өмнө",
          "en": "Before you visit"
        },
        "body": {
          "mn": "Сонирхсон загварын бэлэн байдал, үйлдвэрийн баталгаа, үйлчилгээний байршил болон санхүүжилтийн нөхцөлийг тухайн брэнд, салбарын багаас лавлана уу. Санхүүжилтийн шийдвэр, шаардлага нь санхүүжүүлэгч байгууллагаас хамаарна. Дархан салбарт 8808-5595 дугаараар холбогдох эсвэл дилерийн сүлжээний хуудаснаас салбаруудын холбоо барих мэдээллийг харах боломжтой.",
          "en": "Contact the relevant brand or branch to confirm model availability, warranty coverage, service locations and financing terms. Eligibility and approval depend on the finance provider. Call the Darkhan branch on 8808-5595 or visit the dealer network page for regional contact details."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "eleven-brands-showroom-network",
    "category": "news",
    "title": {
      "mn": "11 брэнд, төрөлжсөн шоурумын сүлжээ",
      "en": "Eleven brands and a network of specialised showrooms"
    },
    "location": {
      "mn": "Монгол Улс",
      "en": "Mongolia"
    },
    "cover": {
      "key": "news-imported-portfolio-02",
      "alt": {
        "mn": "CHERY шоурумын өмнө байрлуулсан улаан автомашин, Сайн Моторсын далбаанууд",
        "en": "A red vehicle outside the CHERY showroom with Sain Motors flags"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: Sain Motors LLC Redefines Mongolia’s Automotive Landscape as Official Distributor for 11 Leading Global Brands/557596787_122141252858857966_8029382473450036522_n.jpg",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторс ХХК нь BYD, JETOUR, CHERY, RELY, 212, AITO, FAW HONGQI, SOUEAST, FAW BESTUNE, RIDDARA, MAXUS гэсэн автомашины 11 брэндийг Монгол Улсад албан ёсны эрхтэйгээр төлөөлдөг. Эдгээр брэндээр дамжуулан суудлын автомашин, гэр бүлийн SUV, тансаг зэрэглэлийн загвар, пикап, бартаат замын болон арилжааны зориулалттай автомашины сонголтыг хэрэглэгчдэд хүргэж байна.",
          "en": "Sain Motors LLC officially represents 11 automotive brands in Mongolia: BYD, JETOUR, CHERY, RELY, 212, AITO, FAW HONGQI, SOUEAST, FAW BESTUNE, RIDDARA and MAXUS. Together, they offer choices across passenger cars, family SUVs, luxury vehicles, pickups, off-roaders and commercial transport."
        }
      },
      {
        "heading": {
          "mn": "BYD болон CHERY шоурум",
          "en": "BYD and CHERY showrooms"
        },
        "body": {
          "mn": "Цамбагаравын баруун урд байрлах BYD 4S шоурум нь автомашины борлуулалт, оношилгоо, засвар үйлчилгээ, оригинал сэлбэг болон хэрэглэгчийн санал судалгааг нэг дор санал болгодог.\n\nБаянгол дүүргийн 26-р хороо, Нарны хорооллын Parko Riviera-д байрлах CHERY шоурумд Tiggo 2, Tiggo 4, Tiggo 7, Tiggo 8 зэрэг гэр бүлийн SUV загварын талаар зөвлөгөө авч, автомашинуудтай биечлэн танилцах боломжтой.",
          "en": "The BYD 4S showroom south-west of Tsambagarav combines vehicle sales, diagnostics, maintenance, genuine parts and customer feedback services.\n\nThe CHERY showroom at Parko Riviera in Narny Khoroolol, 26th khoroo of Bayangol district, introduces family SUVs including the Tiggo 2, Tiggo 4, Tiggo 7 and Tiggo 8. Visitors can explore the models in person and speak with the brand team."
        }
      },
      {
        "heading": {
          "mn": "Дөлгөөн нуур: бартаат замын автомашин, пикап",
          "en": "Dolgoon Nuur: off-road vehicles and pickups"
        },
        "body": {
          "mn": "Дөлгөөн нуурын Computer Mall-ын урд байрлах шоурумд 212, RIDDARA болон RELY брэндийн автомашинуудыг танилцуулдаг. Энд бартаат замын 212 болон Highland загвар, бүрэн цахилгаан Riddara RD6 пикап, ажил болон аялалд зориулсан RELY пикапын талаар мэдээлэл авах боломжтой.",
          "en": "The showroom opposite Computer Mall in Dolgoon Nuur presents 212, RIDDARA and RELY. Customers can ask about the 212 and Highland off-road models, the fully electric Riddara RD6, and RELY pickups for work and travel."
        }
      },
      {
        "heading": {
          "mn": "Сансар: FAW BESTUNE, HONGQI, AITO",
          "en": "Sansar: FAW BESTUNE, HONGQI and AITO"
        },
        "body": {
          "mn": "Баянзүрх дүүргийн 1-р хороо, 12-р хороолол, Сансарын Петровис шатахуун түгээх станцын баруун талд байрлах шоурум нь FAW BESTUNE, HONGQI, AITO брэндүүдийг нэг дор танилцуулдаг. Седан, кроссовер, тансаг зэрэглэлийн SUV болон шинэ эрчим хүчний автомашины сонголтыг тухайн брэндийн багаас лавлаарай.",
          "en": "The showroom west of the Petrovis filling station in Sansar, 12th microdistrict, 1st khoroo of Bayanzürkh district, brings together FAW BESTUNE, HONGQI and AITO. The brand teams can explain the available sedans, crossovers, luxury SUVs and new energy vehicles."
        }
      },
      {
        "heading": {
          "mn": "JETOUR, MAXUS болон SOUEAST",
          "en": "JETOUR, MAXUS and SOUEAST"
        },
        "body": {
          "mn": "Holiday Inn зочид буудлын урд, C1 ТВ-ийн байранд байрлах JETOUR шоурумд брэндийн аялалд зориулсан загваруудтай танилцах боломжтой. JETOUR-ийн сонголтод T2, T2 PHEV, G700, T1 PHEV, X70 Plus, X50 зэрэг загвар багтдаг.\n\nMAXUS брэндийн хөнгөн ачааны болон арилжааны автомашин, SOUEAST брэндийн хот, гэр бүлийн хэрэглээнд зориулсан кроссоверын талаар тухайн брэндийн багаас дэлгэрэнгүй мэдээлэл аваарай.",
          "en": "The JETOUR showroom in the C1 TV building, in front of Holiday Inn, introduces the brand’s travel-oriented range. Models include the T2, T2 PHEV, G700, T1 PHEV, X70 Plus and X50.\n\nSpeak with the relevant brand teams for details of MAXUS light trucks and commercial vehicles, and SOUEAST crossovers for urban and family use."
        },
        "photos": [
          {
            "key": "news-imported-portfolio-04",
            "alt": {
              "mn": "JETOUR хаягтай танхимд байрлах хэд хэдэн автомашиныг дээрээс харсан нь",
              "en": "An elevated view of several vehicles inside a JETOUR showroom"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Sain Motors LLC Redefines Mongolia’s Automotive Landscape as Official Distributor for 11 Leading Global Brands/Image (12).jpg",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Автомашинаа сонгосны дараах үйлчилгээ",
          "en": "Support after choosing your car"
        },
        "body": {
          "mn": "Загвар бүрийн үйлдвэрийн баталгаа, оношилгоо, засвар үйлчилгээ, оригинал сэлбэгийн нийлүүлэлтийн нөхцөлийг тухайн брэндийн багаас тодруулна уу. Санхүүжилт болон автомашин солих боломжит хувилбаруудын талаар мөн лавлаж болно. Нөхцөл нь брэнд, загвар болон санхүүжүүлэгч байгууллагаас хамаарна.",
          "en": "Ask the relevant brand team about manufacturer warranties, diagnostics, repairs and genuine parts for your model. Financing and any available trade-in arrangements can also be discussed. Terms differ by brand, vehicle and finance provider."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "mega-test-drive-summer-2026",
    "category": "news",
    "title": {
      "mn": "MEGA TEST DRIVE: 11 брэндийн автомашиныг нэг дор турших боломж",
      "en": "MEGA TEST DRIVE: eleven brands to explore in one place"
    },
    "date": {
      "value": "2026",
      "precision": "year"
    },
    "location": {
      "mn": "Улаанбаатар болон орон нутгийн өдөрлөгүүд",
      "en": "Ulaanbaatar and regional events"
    },
    "cover": {
      "key": "news-imported-mega-07",
      "alt": {
        "mn": "MEGA TEST DRIVE өдөрлөгийн хар болон цэнхэр 212 бартаат замын автомашинууд",
        "en": "Black and blue 212 off-road vehicles at the MEGA TEST DRIVE event"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: MEGA TEST DRIVE EVENT/730941728_1021135426946798_1067789132709493511_n.jfif",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторсын MEGA TEST DRIVE өдөрлөг нь автомашин сонирхогчид, худалдан авагчид болон гэр бүлүүдэд олон брэндийн загварыг нэг дор харьцуулж, биечлэн туршин жолоодох боломж олгодог. 2026 оны зуны хөтөлбөр BYD 4S шоурумаас эхэлж, Улаанбаатар болон орон нутгийн хэд хэдэн байршилд үргэлжилсэн юм.\n\nЗочид бензин, дизель, залгадаг хосолсон, REEV болон бүрэн цахилгаан хөдөлгүүртэй суудлын автомашин, SUV, пикап, арилжааны зориулалттай 20 гаруй загвартай танилцлаа.",
          "en": "Sain Motors’ MEGA TEST DRIVE events give car enthusiasts, prospective buyers and families the opportunity to compare and test-drive vehicles from several brands in one place. The summer 2026 programme began at the BYD 4S showroom before continuing at locations in Ulaanbaatar and the regions.\n\nVisitors explored more than 20 models across passenger cars, SUVs, pickups and commercial vehicles, with petrol, diesel, plug-in hybrid, range-extended electric and fully electric powertrains."
        }
      },
      {
        "heading": {
          "mn": "Зуны шоурумын өдөрлөгүүд",
          "en": "Summer showroom editions"
        },
        "body": {
          "mn": "Цамбагаравын баруун урд байрлах BYD 4S шоурумд 2026 оны 6 дугаар сарын 13-нд эхний, 6 дугаар сарын 20-нд хоёр дахь өдөрлөг зохион байгуулагдсан. Үүний дараах хөтөлбөрүүд долоо, наймдугаар сард үргэлжилж, зочдод автомашинуудыг харьцуулж үзэх, борлуулалтын зөвлөхүүдээс мэдээлэл авах боломж бүрдүүлэв.",
          "en": "The first edition took place on 13 June 2026 at the BYD 4S showroom south-west of Tsambagarav, followed by the second edition on 20 June. Further programmes continued through July and August, allowing guests to compare vehicles and speak with sales consultants."
        },
        "photos": [
          {
            "key": "news-imported-mega-08",
            "alt": {
              "mn": "Сайн Моторсын ажилтан өдөрлөгийн зочдод зориулсан зууш, ундааны ширээний ард",
              "en": "A Sain Motors team member at the refreshments table for event guests"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: MEGA TEST DRIVE EVENT/730891626_1528507382254075_8308832863212994363_n.jfif",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Олон төрлийн автомашины сонголт",
          "en": "A broad choice of vehicles"
        },
        "bullets": {
          "mn": [
            "JETOUR: T2 PHEV, G700, T1 PHEV, X70 Plus болон X50 зэрэг аялал, өдөр тутмын хэрэглээний загварууд.",
            "212: уламжлалт хэв маягтай бартаат замын автомашин болон Highland хувилбар.",
            "BYD: цахилгаан болон хосолсон хөдөлгүүртэй седан, SUV загварууд.",
            "CHERY, RELY: Tiggo цувралын гэр бүлийн SUV, пикап болон арилжааны зориулалттай загварууд.",
            "AITO, HONGQI: ухаалаг технологи, тав тухыг хослуулсан тансаг зэрэглэлийн автомашинууд.",
            "SOUEAST, FAW BESTUNE, RIDDARA, MAXUS: хотын кроссовер, цахилгаан пикап болон арилжааны автомашинууд."
          ],
          "en": [
            "JETOUR: travel and everyday models including the T2 PHEV, G700, T1 PHEV, X70 Plus and X50.",
            "212: heritage-inspired off-road vehicles and the Highland edition.",
            "BYD: electric and hybrid sedans and SUVs.",
            "CHERY and RELY: Tiggo family SUVs, pickups and commercial models.",
            "AITO and HONGQI: luxury vehicles combining smart technology and comfort.",
            "SOUEAST, FAW BESTUNE, RIDDARA and MAXUS: urban crossovers, electric pickups and commercial vehicles."
          ]
        }
      },
      {
        "heading": {
          "mn": "Туршилтын жолоодлого, зөвлөгөө, гэр бүлийн хөтөлбөр",
          "en": "Test drives, advice and activities for families"
        },
        "body": {
          "mn": "Мэргэжлийн зөвлөхүүдийн хамт хотын зам болон тусгайлан бэлтгэсэн бартаат замд автомашиныг турших хөтөлбөрүүдийг зохион байгууллаа. Өдөрлөгийн үеэр оролцогчид боломжит санхүүжилтийн талаар банк, ББСБ-ын төлөөллөөс зөвлөгөө авч, тухайн өдрийн худалдан авалтын саналтай танилцах боломжтой байв.\n\nХөтөлбөрт азын хүрд, автомашины асуулт хариултын тэмцээн, бэлэг урамшуулал, хөгжмийн тоглолт, мото болон дрифт үзүүлбэр, кофе, хөнгөн зууш зэрэг үйл ажиллагаа багтсан. Зарим өдөрлөгт урьдчилан бүртгүүлсэн эхний 50 зочинд шатахууны эрх болон брэндийн бэлэг хожих боломж олгожээ.",
          "en": "Professional consultants guided visitors on city routes and specially prepared off-road courses. Guests could also speak with bank and non-bank finance representatives about available financing and learn about event-day purchasing offers.\n\nProgrammes included a lucky wheel, automotive trivia, gifts, music, motorcycle and drift demonstrations, coffee and refreshments. At selected editions, the first 50 pre-registered guests could take part in the lucky wheel for fuel vouchers and branded gifts."
        },
        "photos": [
          {
            "key": "news-imported-mega-04",
            "status": "sourced",
            "alt": {
              "mn": "MEGA TEST DRIVE өдөрлөгийн үеэр асарт тоглож буй хөгжмийн хамтлаг",
              "en": "Live band performing in a tent at a MEGA TEST DRIVE event"
            },
            "source": "User-supplied Word photo archive, 2026-11-17: MEGA TEST DRIVE EVENT/730695955_1315265534117746_6030231069709083989_n.jfif",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Шоурумаас орон нутаг руу",
          "en": "From the showroom to the regions"
        },
        "body": {
          "mn": "MEGA TEST DRIVE хөтөлбөр нь Шилийн Богд Фестиваль, Морингийн давааны бартаат замын өдөрлөг, Дархан болон Эрдэнэт хотын хөтөлбөрүүдээр өргөжсөн. 2026 оны намрын Эрдэнэт хотын өдөрлөгөөр Орхон аймгийн иргэд, аж ахуйн нэгжүүд цахилгаан, хосолсон хөдөлгүүртэй болон бартаат замын загваруудтай танилцаж, туршилтын жолоодлого, санхүүжилтийн талаар зөвлөгөө авах боломжтой байв.\n\nБидэнтэй нэгдсэн нийт хэрэглэгч, түнш байгууллага, автомашин сонирхогчдод баярлалаа. Цаашдын өдөрлөгийн загварын бүрэлдэхүүн, туршилтын жолоодлого, урамшуулал болон санхүүжилтийн нөхцөлийг тухай бүр зарлана.",
          "en": "The programme expanded to the Shiliin Bogd Festival, the Moringiin Davaa off-road edition, and events in Darkhan and Erdenet. The autumn 2026 Erdenet event gave drivers and businesses in Orkhon province an opportunity to explore electric, hybrid and off-road models and ask about test drives and financing.\n\nThank you to the customers, partners and automotive enthusiasts who joined us. Vehicle lineups, test-drive arrangements, offers and financing terms for future editions will be announced for each event."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "super-lucky-winners-2024",
    "category": "media",
    "title": {
      "mn": "«Супер азтан»: JETOUR автомашин болон бусад шагналыг гардууллаа",
      "en": "Super Lucky Winners: a JETOUR and other prizes presented to customers"
    },
    "date": {
      "value": "2024-09-12",
      "precision": "day"
    },
    "location": {
      "mn": "Монгол Улс",
      "en": "Mongolia"
    },
    "cover": {
      "key": "news-imported-lucky-01",
      "alt": {
        "mn": "Улаан JETOUR автомашины дэргэд шагналын хөтөлбөрийн самбар барьж буй оролцогчид",
        "en": "Participants holding a campaign prize placard beside a red JETOUR vehicle"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: Super Lucky Winners Campaign/14-1024x683.jpg",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторс ХХК, Нэткапитал санхүүгийн групп болон Netpay дижитал санхүүгийн аппликейшний хамтарсан «Супер азтан» аян 2024 оны есдүгээр сард өндөрлөлөө. Хэрэглэгчдэдээ талархал илэрхийлэх зорилготой тус аяны хүрээнд 400 мянга гаруй сугалааны эрх бүртгэгдэж, автомашин, технологийн бүтээгдэхүүн болон мөнгөн шагналын арван ялагч тодорсон юм.",
          "en": "The Super Lucky Winners campaign, organised by Sain Motors LLC, Netcapital Financial Group and the Netpay digital finance app, concluded in September 2024. More than 400,000 lottery entries were registered in the customer appreciation programme, with ten winners receiving a vehicle, technology products and cash rewards."
        }
      },
      {
        "heading": {
          "mn": "JETOUR X1 автомашины эзэн тодорлоо",
          "en": "The JETOUR X1 grand prize"
        },
        "body": {
          "mn": "2024 оны 9 дүгээр сарын 12-ны шагнал гардуулах ёслолоор супер шагналын эзэн болох Завхан аймгийн Төгс Буян Жавхлант хийдийн лам Д. Цэрэнсодномд шинэ JETOUR X1 автомашины түлхүүрийг гардууллаа. Шагналыг Сайн Моторс ХХК болон Нэткапитал санхүүгийн группийн төлөөлөл хүлээлгэн өгсөн юм.",
          "en": "At the prize handover on 12 September 2024, grand prize winner D. Tserensodnom, a monk from Tugs Buyan Javkhlant Monastery in Zavkhan province, received the keys to a new JETOUR X1. Representatives of Sain Motors LLC and Netcapital Financial Group presented the prize."
        },
        "photos": [
          {
            "key": "news-imported-lucky-03",
            "alt": {
              "mn": "Том туузаар чимэглэсэн улаан JETOUR X1, хоёр талд нь зогсох төлөөлөгчид",
              "en": "A red JETOUR X1 decorated with a large ribbon, with representatives standing on either side"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Super Lucky Winners Campaign/3d899992318fd92e0597ed7a326895bc.png",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Арван азтанд хүрсэн шагналууд",
          "en": "Prizes for ten winners"
        },
        "body": {
          "mn": "Автомашины супер шагналаас гадна есөн азтан гар утас, ухаалаг цаг, тоглоомын төхөөрөмж, холбооны хэрэгсэл болон мөнгөн шагнал хүртсэн. Шагналын бүрэлдэхүүнд iPhone 15, Samsung Galaxy S24 Plus, Samsung Galaxy Watch, PlayStation, Starlink төхөөрөмж болон Huawei Buds багтжээ.",
          "en": "Alongside the vehicle grand prize, nine other winners received smartphones, a smartwatch, gaming and connectivity equipment, and cash rewards. The prize lineup included an iPhone 15, Samsung Galaxy S24 Plus, Samsung Galaxy Watch, PlayStation, Starlink equipment and Huawei Buds."
        },
        "photos": [
          {
            "key": "news-imported-lucky-04",
            "alt": {
              "mn": "Урамшууллын аяны шагналын самбар гардуулж буй төлөөлөгчид",
              "en": "Representatives presenting a prize placard during the campaign ceremony"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Super Lucky Winners Campaign/8-1024x683.jpg",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "«Олимпын азтан» хамтарсан санаачилга",
          "en": "The Olympic Lucky Winner initiative"
        },
        "body": {
          "mn": "Сайн Моторс, Нэткапиталын хамтын ажиллагааны хүрээнд «Олимпын азтан — JETOUR автомашин» хөтөлбөрийг мөн танилцуулсан. Нэткапитал санхүүгийн группийн 16 жилийн ойн санаачилгад багтсан уг хөтөлбөр нь хэрэглэгчдээ урамшуулахын зэрэгцээ зуны Олимп, Паралимпын наадамд оролцож буй Монголын тамирчдыг дэмжих зорилготой байв.\n\nЭдгээр урамшууллын мэдээлэл нь өмнө хэрэгжсэн хамтын ажиллагааг танилцуулж байгаа бөгөөд шинэ аяны хугацаа, оролцох журам, шагналын нөхцөлийг албан ёсны сувгуудаар тусад нь зарлана.",
          "en": "Sain Motors and Netcapital also presented the Olympic Lucky Winner — JETOUR Car programme as part of their collaboration. Linked to Netcapital Financial Group’s 16th anniversary initiative, the programme aimed to reward customers while supporting Mongolian athletes taking part in the Summer Olympics and Paralympics.\n\nThis report describes previously organised promotional activities. Dates, entry rules and prize terms for any new campaign will be announced separately through official channels."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "hongqi-hs5-media-features",
    "category": "media",
    "title": {
      "mn": "HONGQI HS5 загвар болон шоурумын мэдээллийг хэвлэлд танилцууллаа",
      "en": "Media features introduce the HONGQI HS5 and showroom information"
    },
    "location": {
      "mn": "Улаанбаатар",
      "en": "Ulaanbaatar"
    },
    "cover": {
      "key": "brand-hongqi",
      "status": "sourced",
      "alt": {
        "mn": "Хотын гудамжинд дүрслэгдсэн хар HONGQI SUV",
        "en": "Black HONGQI SUV on a city street"
      },
      "focus": "52% 56%"
    },
    "coverNote": {
      "mn": "Танилцуулгын зураг",
      "en": "Illustrative photo"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторсын төлөөлдөг HONGQI брэндийн HS5 загвар болон Улаанбаатар дахь шоурумын тухай мэдээлэл Peak News зэрэг хэвлэл мэдээллийн сувгаар хүрсэн. Эдгээр нийтлэлд автомашины танилцуулга, шоурумын байршил болон тухайн үед хэрэгжсэн худалдан авалтын саналуудыг онцолжээ.\n\nӨмнөх нийтлэлд дурдсан үнэ, урамшуулал нь тухайн үеийн нөхцөлтэй холбоотой. Одоогийн үнэ, санхүүжилт, загварын бэлэн байдал болон шоурумын мэдээллийг HONGQI-ийн албан ёсны багаас лавлана уу.",
          "en": "Media outlets including Peak News have featured the HONGQI HS5 represented by Sain Motors and its Ulaanbaatar showroom. The coverage introduced the vehicle, the showroom location and purchasing offers available at the time of publication.\n\nEarlier prices and promotions relate to the terms offered at that time. Ask the official HONGQI team for current pricing, financing, model availability and showroom details."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "jetour-global-conferences",
    "category": "news",
    "title": {
      "mn": "Сайн Моторс JETOUR брэндийн олон улсын хамтын ажиллагаанд Монголыг төлөөлөв",
      "en": "Sain Motors represents Mongolia at JETOUR’s global conferences"
    },
    "location": {
      "mn": "Бээжин, БНХАУ",
      "en": "Beijing, China"
    },
    "cover": {
      "key": "news-imported-jetour-conference-01",
      "alt": {
        "mn": "TOGETHER & FORWARD 2026 гэсэн хаяг, JETOUR автомашинууд бүхий хурлын гаднах үзүүлэн",
        "en": "An outdoor JETOUR display with vehicles and TOGETHER & FORWARD 2026 conference signage"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: Jetour Global Business Conferences & Milestone Recognition/674953531_886875174412043_3623608373293030398_n.jpg",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "JETOUR брэндийн Монгол дахь албан ёсны дистрибьютор Сайн Моторс ХХК нь брэндийн олон улсын бизнес, стратегийн уулзалтуудад оролцож, шинэ бүтээгдэхүүн, технологи болон үйлчилгээний хөгжлийн талаар хамтрагчидтайгаа мэдээлэл солилцдог. Эдгээр уулзалт нь Монголын хэрэглэгчдийн хэрэгцээг олон улсын бүтээгдэхүүний төлөвлөлттэй холбох боломж олгодог юм.",
          "en": "As JETOUR’s official distributor in Mongolia, Sain Motors LLC participates in the brand’s global business and strategy meetings. These gatherings provide opportunities to exchange information about products, technology and service development, and to connect Mongolian customer needs with international product planning."
        }
      },
      {
        "heading": {
          "mn": "«Together Beyond» хурлын үеэр тэмдэглэсэн амжилт",
          "en": "Milestones celebrated at Together Beyond"
        },
        "body": {
          "mn": "Бээжин хотод «Together Beyond» сэдвийн дор болсон JETOUR брэндийн олон улсын бизнесийн хуралд 40 гаруй улс, бүс нутгийн төлөөлөгчид оролцсон. Тус хурлын үеэр JETOUR дэлхий даяар нэг сая хэрэглэгчтэй болсноо тэмдэглэж, олон улсын зах зээл дэх хөгжлийнхөө талаар танилцуулжээ.\n\nХуралд X70, X70 Plus, X90, X90 Plus, X95, Dashing, T2 Traveller зэрэг загвар болон дараагийн шатанд жилд 300 мянган автомашин борлуулах зорилтоо танилцуулсан. Эдгээр тоо, зорилт нь тухайн хурлын үеийн мэдээлэл болно.",
          "en": "The Together Beyond international business conference in Beijing brought together representatives from more than 40 countries and regions. JETOUR celebrated reaching one million customers worldwide and reviewed its international development.\n\nThe presentation featured models including the X70, X70 Plus, X90, X90 Plus, X95, Dashing and T2 Traveller, alongside a target to sell 300,000 vehicles annually in the next phase. These milestones and targets refer to the information presented at that conference."
        }
      },
      {
        "heading": {
          "mn": "2026 оны JETOUR, SOUEAST хос брэндийн хурал",
          "en": "The 2026 JETOUR and SOUEAST dual-brand conference"
        },
        "body": {
          "mn": "Сайн Моторс мөн Бээжин хотод «TOGETHER & FORWARD» сэдвээр болсон 2026 оны JETOUR, SOUEAST хос брэндийн олон улсын бизнесийн жилийн хуралд оролцлоо. Уг уулзалтад 100 улс, бүс нутгийн 1,000 гаруй түнш оролцож, брэндүүдийн шинэ эрчим хүчний автомашины төлөвлөгөө болон шинэчилсэн «Travel+» стратегийг хэлэлцсэн.\n\nХурлын үеэр JETOUR брэндийн нийт борлуулалт 2.26 сая автомашинаас давсныг онцолсон нь тухайн үеийн хөгжлийн үзүүлэлт байв.",
          "en": "Sain Motors also joined the 2026 JETOUR and SOUEAST Dual-Brand Global Business Annual Conference in Beijing under the theme TOGETHER & FORWARD. More than 1,000 partners from 100 countries and regions discussed the brands’ new energy vehicle plans and upgraded Travel+ strategy.\n\nCumulative JETOUR sales exceeding 2.26 million vehicles were highlighted as a milestone at the time of the conference."
        },
        "photos": [
          {
            "key": "news-imported-jetour-conference-03",
            "alt": {
              "mn": "Харанхуй танхимын үзүүлэн дээр байрлуулсан улбар шар JETOUR G700",
              "en": "An orange JETOUR G700 on display in a dark exhibition space"
            },
            "status": "sourced",
            "source": "User-supplied Word photo archive, 2026-11-17: Jetour Global Business Conferences & Milestone Recognition/676270827_886877457745148_7266661027152267507_n.jpg",
            "focus": "50% 50%"
          }
        ]
      },
      {
        "heading": {
          "mn": "Монголын хэрэглэгчдэд хүрэх шинэ мэдээлэл",
          "en": "Connecting the roadmap with Mongolian customers"
        },
        "body": {
          "mn": "Олон улсын уулзалтаас авсан бүтээгдэхүүн, технологи, үйлчилгээний мэдээллийг Монголын зах зээлийн хэрэгцээтэй уялдуулах нь Сайн Моторсын хамтын ажиллагааны нэг хэсэг юм. Монголд танилцуулах загвар, тоноглол болон үйлчилгээний нөхцөлийг JETOUR брэндийн албан ёсны сувгаар тухай бүр мэдээлнэ.",
          "en": "Connecting international product, technology and service developments with local needs is part of Sain Motors’ work with its partners. Models, specifications and service terms for Mongolia will be announced through the official JETOUR channels as they are introduced."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "teacher-support-programme-2025",
    "category": "csr",
    "title": {
      "mn": "Багш, боловсролын салбарын ажилтнуудыг дэмжих хөтөлбөрт нэгдлээ",
      "en": "Sain Motors joins a programme supporting teachers and education workers"
    },
    "date": {
      "value": "2025-06",
      "precision": "month"
    },
    "location": {
      "mn": "Монгол Улс",
      "en": "Mongolia"
    },
    "cover": {
      "key": "showroom-advice",
      "status": "sourced",
      "alt": {
        "mn": "Зөвлөгөөний ширээний ард ажиллаж буй шоурумын баг",
        "en": "The showroom team working at the advice desk"
      },
      "focus": "50% 45%"
    },
    "coverNote": {
      "mn": "Танилцуулгын зураг",
      "en": "Illustrative photo"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Моторс 2025 оны зургаадугаар сард багш, боловсролын салбарын ажилтнуудад зориулсан хөнгөлөлт, урамшууллын картын үндэсний хөтөлбөрт нэгдлээ. М Банк, CU, Монос зэрэг банк, худалдаа, үйлчилгээний байгууллагууд оролцсон энэхүү санаачилга нь боловсролын салбарын ажилтнуудад өдөр тутмын хэрэгцээ болон зорчих хөдөлгөөний зардлаа зохицуулахад дэмжлэг үзүүлэх зорилготой юм.",
          "en": "In June 2025, Sain Motors joined a nationwide discount and incentive card programme for teachers and education workers. Bringing together organisations including M Bank, CU and Monos, the initiative aims to support educators with benefits across everyday services and mobility."
        }
      },
      {
        "heading": {
          "mn": "Боловсролын салбарыг дэмжих хамтын ажиллагаа",
          "en": "A cross-sector partnership for educators"
        },
        "body": {
          "mn": "Хот, орон нутагт ажилладаг багш, сургуулийн ажилтнуудын хувьд найдвартай тээвэр нь ажил, гэр бүлийн өдөр тутмын хэрэгцээтэй салшгүй холбоотой. Тус хөтөлбөр нь санхүү, хүнс, эрүүл мэнд, худалдаа болон автомашины салбарын үйлчилгээг хөнгөлөлтийн нэг тогтолцоонд холбохыг зорьсон.",
          "en": "Reliable transport is closely connected with work and family life for teachers and school staff in both cities and rural communities. The programme brings financial, convenience retail, health and automotive services into a shared benefits framework."
        }
      },
      {
        "heading": {
          "mn": "Сайн Моторсын оролцоо",
          "en": "Sain Motors’ contribution"
        },
        "body": {
          "mn": "Сайн Моторсын оролцоо нь карт эзэмшигчдэд автомашин сонгох, худалдан авах болон ашиглах үеийн үйлчилгээний талаар тусгай зөвлөгөө, боломжит хөнгөлөлтөөр дэмжлэг үзүүлэхэд чиглэдэг. Хөтөлбөрийн хүрээнд сонгосон автомашины үнэ, санхүүжилт, тогтмол засвар үйлчилгээ, оношилгоо, сэлбэг болон улирлын үйлчилгээнд хамаарах боломжит нөхцөлийг багтай урьдчилан тодруулна уу.",
          "en": "Sain Motors’ participation focuses on advice and applicable benefits for cardholders when choosing, purchasing and maintaining a car. Customers should confirm the programme’s current terms for selected vehicles, financing, routine maintenance, diagnostics, parts and seasonal services with the team in advance."
        }
      },
      {
        "heading": {
          "mn": "Урт хугацааны оролцоог эрхэмлэнэ",
          "en": "A commitment to sustained support"
        },
        "body": {
          "mn": "Энэхүү хамтын ажиллагаа нь нийгмийн хариуцлагыг нэг удаагийн арга хэмжээгээр хязгаарлахгүйгээр, хэрэглэгчдийн амьдралд бодит дэмжлэг үзүүлэх түншлэлээр үргэлжлүүлэх зорилготой. Хөтөлбөрийн хамрах хүрээ, картын шаардлага болон хүчинтэй хөнгөлөлтийн мэдээллийг оролцогч байгууллагуудын албан ёсны сувгаас шалгаарай.",
          "en": "The collaboration reflects an approach to social responsibility built around continuing partnerships rather than a single event. Check participating organisations’ official channels for programme eligibility, card requirements and the benefits currently in effect."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  },
  {
    "id": "sain-social-photo-contest-2022",
    "category": "csr",
    "title": {
      "mn": "Сайн Электрониксийн «САЙН» гэрэл зургийн уралдаан: залуусын харах өнцөг",
      "en": "Sain Electronics’ SAIN photo contest: a platform for young perspectives"
    },
    "date": {
      "value": "2022",
      "precision": "year"
    },
    "location": {
      "mn": "Монгол Улс",
      "en": "Mongolia"
    },
    "cover": {
      "key": "news-imported-mega-03",
      "alt": {
        "mn": "Өнгийн харандаагаар зураг зурж буй хүүхэд",
        "en": "A child drawing with coloured pencils"
      },
      "status": "sourced",
      "source": "User-supplied Word photo archive, 2026-11-17: MEGA TEST DRIVE EVENT/730196921_1370861988430051_8367021380110798160_n.jfif; assigned to the SAIN photo-contest article by the user on 2026-11-17",
      "focus": "50% 50%"
    },
    "sections": [
      {
        "body": {
          "mn": "Сайн Электроникс 2022 онд залуу гэрэл зурагчдын бүтээлч оролцоог дэмжих, нийгэм болон байгаль орчны тулгамдсан асуудлын талаар олон нийтийн хэлэлцүүлэг өрнүүлэх зорилгоор «САЙН» нийгмийн гэрэл зургийн уралдааныг зохион байгуулсан.",
          "en": "In 2022, Sain Electronics organised the SAIN Social Photo Contest to support young photographers and encourage public discussion of social and environmental challenges."
        }
      },
      {
        "heading": {
          "mn": "Нийгмийн найман сэдвийг гэрэл зургаар хөндлөө",
          "en": "Exploring eight social themes through photography"
        },
        "body": {
          "mn": "Уралдаанд 109 бүтээл албан ёсоор ирж, оролцогчид өдөр тутмын амьдралд нөлөөлж буй найман сэдвийг гэрэл зургийн хэлээр илэрхийлжээ. Бүтээлүүд нь асуудлыг зөвхөн харуулахаас гадна шийдэл эрэлхийлэх, олон нийтийн анхаарлыг татах зорилготой байв.",
          "en": "The contest received 109 official submissions addressing eight themes affecting everyday life. The photographs aimed not only to document challenges, but also to attract public attention and encourage discussion of possible solutions."
        },
        "bullets": {
          "mn": [
            "Байгаль орчин: усны хомсдол, агаарын бохирдол, цөлжилт, хотын хог хаягдал.",
            "Нийгмийн эрүүл мэнд, хүүхэд хамгаалал: хүүхдийн эсрэг хүчирхийлэл болон утаагүй буюу «хар» тамхины хор нөлөө.",
            "Хот, эдийн засаг: Улаанбаатарын замын түгжрэл болон эдийн засгийн хямралын бэрхшээл."
          ],
          "en": [
            "Environment: water scarcity, air pollution, desertification and urban waste.",
            "Public health and child protection: violence against children and the harmful effects of smokeless or black tobacco.",
            "Urban and economic pressures: Ulaanbaatar traffic congestion and the challenges of economic crisis."
          ]
        }
      },
      {
        "heading": {
          "mn": "Бүтээлч оролцоог урамшууллаа",
          "en": "Recognising creative work"
        },
        "body": {
          "mn": "Сайн Электроникс шилдэг оролцогчдыг Samsung зэрэг технологийн бүтээгдэхүүнээр шагнаж, цаашдын бүтээл туурвих, дижитал өгүүлэмжээ хөгжүүлэхэд нь дэмжлэг үзүүлсэн. Уралдаан нь гэрэл зураг, технологи болон олон нийтийн оролцоог хослуулан залуу авьяастнуудын дуу хоолойг хүргэсэн санаачилга байв.",
          "en": "Sain Electronics recognised leading participants with technology prizes, including Samsung devices, to support their creative development and digital storytelling. The initiative brought photography, technology and community participation together to amplify young voices."
        }
      }
    ],
    "source": "User-supplied Word news brief, 2026-11-17; overlapping topics consolidated and Mongolian translation edited by the web team",
    "status": "draft"
  }
];
