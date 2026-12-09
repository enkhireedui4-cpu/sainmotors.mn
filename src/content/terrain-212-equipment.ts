import type { Model212GalleryPhoto } from "./terrain-212";
import type { terrain212Photos } from "./terrain-212-photos";

type Text = Model212GalleryPhoto["alt"];
type EquipmentItem = {
  label: Text;
  title: Text;
  body: Text;
  photo: keyof typeof terrain212Photos;
};

const text = (mn: string, en: string): Text => ({ mn, en });

const highland: readonly EquipmentItem[] = [
  {
    label: text("Гадна дизайн", "Exterior design"),
    title: text("Алтлаг кузов, бартаат замын тоноглол", "Gold bodywork with off-road fittings"),
    body: text(
      "Кузовын алтлаг өнгийг хар дугуйн хүрээ, хажуугийн график тодотгоно. Дээврийн ачааны тавцан, нэмэлт гэрэл, шноркел болон хажуугийн гишгүүртэй.",
      "Black wheel arches and side graphics frame the gold bodywork. The Highland features a roof platform, auxiliary lights, a snorkel and side steps.",
    ),
    photo: "highland-exterior",
  },
  {
    label: text("Салон", "Cabin"),
    title: text("Мэдрэгчтэй дэлгэц, товчлуурт удирдлага", "A touchscreen and physical controls"),
    body: text(
      "10.25 инчийн хянах самбар, 3D дүрслэлтэй 12.3 инчийн төв дэлгэцтэй. Урд суудал халаалт, агааржуулалттай бөгөөд жолоочийн суудал массажны горимтой. Утсыг 50 Вт хүртэл чадлаар утасгүй цэнэглэнэ.",
      "A 10.25-inch instrument cluster sits alongside a 12.3-inch touchscreen with a 3D vehicle view. Both front seats are heated and ventilated, and the driver's seat adds massage. The wireless charger delivers up to 50 W.",
    ),
    photo: "highland-cabin",
  },
  {
    label: text("Хөдөлгүүр", "Powertrain"),
    title: text("2.0 турбо хөдөлгүүр, 8 шатлалт автомат", "2.0-litre turbo with an eight-speed automatic"),
    body: text(
      "Хөдөлгүүр 185 кВт чадал, 410 Н·м мушгих хүч гаргана. Найман шатлалт автомат хурдны хайрцаг нь 4WD хөтлөгчтэй хосолно.",
      "The engine delivers 185 kW and 410 N·m through an eight-speed automatic and a four-wheel-drive system.",
    ),
    photo: "highland-powertrain",
  },
  {
    label: text("Бартаат зам", "Off-road"),
    title: text("910 мм ус туулах гүн", "910 mm wading depth"),
    body: text(
      "Орох өнцөг 42°, гарах өнцөг 38°, газрын цэвэрлэгээ 256 мм. 285/70 R17 дугуй, урд ба хойд дифференциалын түгжээ, шноркел нь шавар, чулуутай замд туулах чадварыг дэмжинэ.",
      "A 42° approach angle, 38° departure angle and 256 mm of clearance support rough-terrain driving. The Highland pairs 285/70 R17 tyres with front and rear differential locks and a snorkel.",
    ),
    photo: "highland-off-road",
  },
  {
    label: text("Рам, түдгэлзүүлэлт", "Frame and suspension"),
    title: text("Шат хэлбэрийн рам, хоёр цул тэнхлэг", "Ladder frame and two solid axles"),
    body: text(
      "Кузовыг тусдаа рам дээр суурилуулсан. Урд, хойд цул тэнхлэг тус бүр таван холбоостой түдгэлзүүлэлттэй. Түдгэлзүүлэлтийг 1.5 инчээр өндөрлөсөн.",
      "The body sits on a separate ladder frame. Both solid axles use five-link suspension with a 1.5-inch lift.",
    ),
    photo: "highland-frame",
  },
  {
    label: text("Аюулгүй байдал", "Safety"),
    title: text("Өндөр бат бэх ган рам", "High-strength steel frame"),
    body: text(
      "Рамын 96 хувийг өндөр бат бэх гангаар хийсэн. Салоны шалыг зургаан хөндлөн, зургаан дагуу бэхэлгээгээр хүчитгэсэн. 360° камер, урд болон арын зогсоолын мэдрэгчтэй.",
      "High-strength steel makes up 96% of the frame. Six crossmembers and six longitudinal reinforcements strengthen the passenger floor. A 360° camera and front and rear sensors help with parking.",
    ),
    photo: "highland-safety",
  },
];

const pickup: readonly EquipmentItem[] = [
  {
    label: text("Гадна дизайн", "Exterior design"),
    title: text("Давхар кабинтай P01", "P01 double cab"),
    body: text(
      "Очир хээтэй урд сараалж, кузовын өнгөт дугуйн хүрээтэй. Давхар кабин нь зорчигчийн хэсгийг арын ачааны тэвштэй хослуулна.",
      "A diamond-pattern grille and body-colour wheel arches define the P01. The double cab pairs two rows of seating with an open cargo bed.",
    ),
    photo: "pickup-exterior",
  },
  {
    label: text("Салон", "Cabin"),
    title: text("Халаалт, агааржуулалттай жолоочийн суудал", "Heated and ventilated driver's seat"),
    body: text(
      "Арын суудлын түшлэг гурван байрлалтай. Төв дэлгэц нь дуут удирдлага, утастай холбогдох боломжтой бөгөөд консолд утасгүй цэнэглэгч байрлана.",
      "The rear backrest adjusts to three positions. The centre display supports voice controls and smartphone connectivity, and the console houses a wireless charger.",
    ),
    photo: "pickup-cabin",
  },
  {
    label: text("Хөдөлгүүр", "Powertrain"),
    title: text("2.3 турбо дизель, ZF 8AT", "2.3-litre turbo diesel with ZF 8AT"),
    body: text(
      "Дизель хөдөлгүүр 140 кВт чадал, 500 Н·м мушгих хүч гаргана. ZF найман шатлалт автомат хурдны хайрцагтай.",
      "The diesel engine produces 140 kW and 500 N·m, paired with a ZF eight-speed automatic transmission.",
    ),
    photo: "pickup-powertrain",
  },
  {
    label: text("Бартаат зам", "Off-road"),
    title: text("Нам араатай 4WD, арын дифференциалын түгжээ", "Low-range 4WD and rear differential lock"),
    body: text(
      "Нам арааны харьцаа 2.64:1. Стандарт, хэмнэлт, спорт, цас, элс, хад, шавар, ус, уул, овгор замын горимтой. Ус туулах гүн 800 мм, газраас туулах зай 254 мм.",
      "Low range has a 2.64:1 ratio. The ten modes cover standard, economy, sport, snow, sand, rock, mud, wading, mountain and uneven terrain. Wading depth is 800 mm and ground clearance is 254 mm.",
    ),
    photo: "pickup-rear",
  },
  {
    label: text("Рам, түдгэлзүүлэлт", "Frame and suspension"),
    title: text("Тусдаа рам, цул тэнхлэг", "Separate frame and solid axles"),
    body: text(
      "Урд, хойд цул тэнхлэгийг тусдаа рам дээр суурилуулсан. Хойд олон холбоостой түдгэлзүүлэлт нь ачаатай болон ачаагүй үед дугуйн явалтыг дэмжинэ.",
      "Solid axles front and rear are mounted to a separate frame. The multi-link rear suspension supports wheel movement with or without a load.",
    ),
    photo: "pickup-wheel",
  },
  {
    label: text("Аюулгүй байдал", "Safety"),
    title: text("540° камер, доод хэсгийн хамгаалалт", "540° camera and underbody protection"),
    body: text(
      "Камерын систем машины эргэн тойрон болон доорх орчныг дэлгэцээр харуулна. Хүчитгэсэн бүхээг, доод хэсгийн хамгаалалт, бичлэгийн камер, ослын үед тусламж дуудах функцтэй.",
      "The camera system shows the area around and beneath the vehicle on the cabin display. The P01 also features a reinforced cab, underbody guards, a dashcam and emergency calling.",
    ),
    photo: "pickup-safety",
  },
  {
    label: text("Ачааны тэвш", "Cargo bed"),
    title: text("Бэхэлгээтэй тэвш, 220 В залгуур", "Tie-downs and a 220 V outlet"),
    body: text(
      "Хамгаалалтын доторлогоотой тэвшинд ачааг бэхлэх цэгүүд бий. 220 В залгуураар аяллын болон ажлын хэрэгсэл холбоно.",
      "The lined bed has tie-down points to secure cargo. A 220 V outlet powers compatible tools and camping equipment.",
    ),
    photo: "pickup-cargo",
  },
];

export const terrain212Equipment = {
  highland,
  "pickup-diesel": pickup,
} as const;
