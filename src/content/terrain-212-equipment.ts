import type { Model212GalleryPhoto } from "./terrain-212";
import type { terrain212Photos } from "./terrain-212-photos";

type Text = Model212GalleryPhoto["alt"];
export type EquipmentItem = {
  label: Text;
  title: Text;
  body: Text;
  photo: keyof typeof terrain212Photos;
};

const text = (mn: string, en: string): Text => ({ mn, en });

const highland = {
  exterior: {
    label: text("Гадна дизайн", "Exterior design"),
    title: text("Алтлаг кузов, бартаат замын тоноглол", "Gold bodywork with off-road fittings"),
    body: text(
      "Кузовын алтлаг өнгийг хар дугуйн хүрээ, хажуугийн график тодотгоно. Дээврийн ачааны тавцан, нэмэлт гэрэл, шноркел болон хажуугийн гишгүүртэй.",
      "Black wheel arches and side graphics frame the gold bodywork. The Highland features a roof platform, auxiliary lights, a snorkel and side steps.",
    ),
    photo: "highland-exterior",
  },
  gear: {
    label: text("Тоноглол", "Equipment"),
    title: text("Дээврийн тавцан ба нөөц дугуй", "Roof platform and spare wheel"),
    body: text(
      "Дээвэрт ачааны тавцан, нэмэлт гэрэл байрлана. Бүтэн хэмжээтэй нөөц дугуйг арын хаалганы гадна талд суурилуулсан.",
      "The roof carries a cargo platform and auxiliary lights. A full-size spare wheel mounts outside the rear door.",
    ),
    photo: "highland-rear",
  },
  offRoad: {
    label: text("Бартаат зам", "Off-road"),
    title: text("910 мм ус туулах гүн", "910 mm wading depth"),
    body: text(
      "Орох өнцөг 42°, гарах өнцөг 38°, газрын цэвэрлэгээ 256 мм. 285/70 R17 дугуй, урд ба хойд дифференциалын түгжээ, шноркел нь шавар, чулуутай замд туулах чадварыг дэмжинэ.",
      "A 42° approach angle, 38° departure angle and 256 mm of clearance support rough-terrain driving. The Highland pairs 285/70 R17 tyres with front and rear differential locks and a snorkel.",
    ),
    photo: "highland-off-road",
  },
  frame: {
    label: text("Рам, түдгэлзүүлэлт", "Frame and suspension"),
    title: text("Шат хэлбэрийн рам, хоёр цул тэнхлэг", "Ladder frame and two solid axles"),
    body: text(
      "Кузовыг тусдаа рам дээр суурилуулсан. Урд, хойд цул тэнхлэг тус бүр таван холбоостой түдгэлзүүлэлттэй. Түдгэлзүүлэлтийг 1.5 инчээр өндөрлөсөн.",
      "The body sits on a separate ladder frame. Both solid axles use five-link suspension with a 1.5-inch lift.",
    ),
    photo: "highland-frame",
  },
  safety: {
    label: text("Аюулгүй байдал", "Safety"),
    title: text("Өндөр бат бэх ган рам", "High-strength steel frame"),
    body: text(
      "Рамын 96 хувийг өндөр бат бэх гангаар хийсэн. Салоны шалыг зургаан хөндлөн, зургаан дагуу бэхэлгээгээр хүчитгэсэн. 360° камер, урд болон арын зогсоолын мэдрэгчтэй.",
      "High-strength steel makes up 96% of the frame. Six crossmembers and six longitudinal reinforcements strengthen the passenger floor. A 360° camera and front and rear sensors help with parking.",
    ),
    photo: "highland-safety",
  },
} satisfies Record<string, EquipmentItem>;

const pickup = {
  exterior: {
    label: text("Гадна дизайн", "Exterior design"),
    title: text("Давхар кабинтай P01", "P01 double cab"),
    body: text(
      "Очир хээтэй урд сараалж, кузовын өнгөт дугуйн хүрээтэй. Давхар кабин нь зорчигчийн хэсгийг арын ачааны тэвштэй хослуулна.",
      "A diamond-pattern grille and body-colour wheel arches define the P01. The double cab pairs two rows of seating with an open cargo bed.",
    ),
    photo: "pickup-exterior",
  },
  cabin: {
    label: text("Салон", "Cabin"),
    title: text("Халаалт, агааржуулалттай жолоочийн суудал", "Heated and ventilated driver's seat"),
    body: text(
      "Арын суудлын түшлэг гурван байрлалтай. Төв дэлгэц нь дуут удирдлага, утастай холбогдох боломжтой бөгөөд консолд утасгүй цэнэглэгч байрлана.",
      "The rear backrest adjusts to three positions. The centre display supports voice controls and smartphone connectivity, and the console houses a wireless charger.",
    ),
    photo: "pickup-cabin",
  },
  powertrain: {
    label: text("Хөдөлгүүр", "Powertrain"),
    title: text("2.3 турбо дизель, ZF 8AT", "2.3-litre turbo diesel with ZF 8AT"),
    body: text(
      "Дизель хөдөлгүүр 140 кВт чадал, 500 Н·м мушгих хүч гаргана. ZF найман шатлалт автомат хурдны хайрцагтай.",
      "The diesel engine produces 140 kW and 500 N·m, paired with a ZF eight-speed automatic transmission.",
    ),
    photo: "pickup-powertrain",
  },
  offRoad: {
    label: text("Бартаат зам", "Off-road"),
    title: text("Нам араатай 4WD, арын дифференциалын түгжээ", "Low-range 4WD and rear differential lock"),
    body: text(
      "Нам арааны харьцаа 2.64:1. Ус туулах гүн 800 мм, газраас туулах зай 254 мм. Замын нөхцөлд тааруулж жолоодлогын 10 горимоос сонгоно.",
      "Low range has a 2.64:1 ratio. Wading depth is 800 mm and ground clearance is 254 mm. Ten driving modes cover everyday and off-road conditions.",
    ),
    photo: "pickup-rear",
  },
  frame: {
    label: text("Рам, түдгэлзүүлэлт", "Frame and suspension"),
    title: text("Тусдаа рам, цул тэнхлэг", "Separate frame and solid axles"),
    body: text(
      "Урд, хойд цул тэнхлэгийг тусдаа рам дээр суурилуулсан. Хойд олон холбоостой түдгэлзүүлэлт нь ачаатай болон ачаагүй үед дугуйн явалтыг дэмжинэ.",
      "Solid axles front and rear are mounted to a separate frame. The multi-link rear suspension supports wheel movement with or without a load.",
    ),
    photo: "pickup-wheel",
  },
  safety: {
    label: text("Аюулгүй байдал", "Safety"),
    title: text("540° камер, доод хэсгийн хамгаалалт", "540° camera and underbody protection"),
    body: text(
      "Камерын систем машины эргэн тойрон болон доорх орчныг дэлгэцээр харуулна. Хүчитгэсэн бүхээг, доод хэсгийн хамгаалалт, бичлэгийн камер, ослын үед тусламж дуудах функцтэй.",
      "The camera system shows the area around and beneath the vehicle on the cabin display. The P01 also features a reinforced cab, underbody guards, a dashcam and emergency calling.",
    ),
    photo: "pickup-safety",
  },
  cargo: {
    label: text("Ачааны тэвш", "Cargo bed"),
    title: text("Бэхэлгээтэй тэвш, 220 В залгуур", "Tie-downs and a 220 V outlet"),
    body: text(
      "Хамгаалалтын доторлогоотой тэвшинд ачааг бэхлэх цэгүүд бий. 220 В залгуураар аяллын болон ажлын хэрэгсэл холбоно.",
      "The lined bed has tie-down points to secure cargo. A 220 V outlet powers compatible tools and camping equipment.",
    ),
    photo: "pickup-cargo",
  },
} satisfies Record<string, EquipmentItem>;

export const terrain212Equipment = {
  highland,
  "pickup-diesel": pickup,
} as const;

export const pickupDriveModes = [
  text("Стандарт", "Standard"), text("Хэмнэлт", "Economy"), text("Спорт", "Sport"), text("Цас", "Snow"),
  text("Элс", "Sand"), text("Хад", "Rock"), text("Шавар", "Mud"), text("Ус", "Wading"),
  text("Уул", "Mountain"), text("Овгор зам", "Uneven terrain"),
];

const spec = (mn: string, en: string, mnValue: string, enValue = mnValue) => ({ label: text(mn, en), value: text(mnValue, enValue) });

export const terrain212TechnicalDetails = {
  highland: [
    { label: text("Хөдөлгүүр", "Powertrain"), rows: [
      spec("Хөдөлгүүр ба хурдны хайрцаг", "Engine and transmission", "2.0T · 8AT"),
      spec("Чадал, мушгих хүч", "Power and torque", "185 кВт · 410 Н·м", "185 kW · 410 N·m"),
      spec("Шатахууны сав", "Fuel tank", "80 л", "80 L"),
    ] },
    { label: highland.frame.label, rows: [
      spec("Урд, хойд түдгэлзүүлэлт", "Front and rear suspension", "Таван холбоостой цул тэнхлэг", "Five-link solid axles"),
      spec("Дифференциалын түгжээ", "Differential locks", "Урд, хойд", "Front and rear"),
      spec("Түдгэлзүүлэлтийн өндөрлөлт", "Suspension lift", "1.5 инч", "1.5 in"),
    ] },
    { label: highland.safety.label, rows: [
      spec("Урд суудлын аюулгүйн дэр", "Front-seat airbags", "Урд болон хажуугийн", "Front and side"),
      spec("Зогсоолын туслах", "Parking assistance", "360° камер, урд ба арын мэдрэгч", "360° camera, front and rear sensors"),
      spec("Жолоодлогын туслах", "Driver assistance", "Дасан зохицох круиз, эгнээ орхих анхааруулга", "Adaptive cruise control and lane-departure warning"),
    ] },
    { label: text("Салон", "Cabin"), rows: [
      spec("Хянах самбар, төв дэлгэц", "Instrument cluster and touchscreen", "10.25 инч · 12.3 инч", "10.25 in · 12.3 in"),
      spec("Утасгүй цэнэглэгч", "Wireless charging", "50 Вт", "50 W"),
      spec("Жолооны хүрд", "Steering wheel", "Халаалттай", "Heated"),
    ] },
  ],
  "pickup-diesel": [
    { label: pickup.powertrain.label, rows: [
      spec("Хөдөлгүүр ба хурдны хайрцаг", "Engine and transmission", "2.3T дизель · ZF 8AT", "2.3T diesel · ZF 8AT"),
      spec("Чадал, мушгих хүч", "Power and torque", "140 кВт · 500 Н·м", "140 kW · 500 N·m"),
      spec("Шатахууны сав", "Fuel tank", "80 л", "80 L"),
    ] },
    { label: pickup.frame.label, rows: [
      spec("Хөтлөгч", "Drivetrain", "Залгадаг 4WD", "Part-time 4WD"),
      spec("Урд, хойд түдгэлзүүлэлт", "Front and rear suspension", "Таван холбоостой цул тэнхлэг", "Five-link solid axles"),
      spec("Тоормос", "Brakes", "Урд, хойд агааржуулалттай диск", "Front and rear ventilated discs"),
    ] },
    { label: pickup.safety.label, rows: [
      spec("Урд суудлын аюулгүйн дэр", "Front-seat airbags", "Урд болон хажуугийн", "Front and side"),
      spec("Орчны камер", "Surround view", "360° камер, доод хэсгийг харах горим", "360° camera with an underbody view"),
      spec("Жолоодлогын туслах", "Driver assistance", "Дасан зохицох круиз, өгсүүр болон уруугийн туслах", "Adaptive cruise control, hill-start assist and hill-descent control"),
    ] },
    { label: pickup.cabin.label, rows: [
      spec("Хянах самбар, төв дэлгэц", "Instrument cluster and touchscreen", "10.25 инч · 12.3 инч", "10.25 in · 12.3 in"),
      spec("Утасгүй цэнэглэгч", "Wireless charging", "50 Вт", "50 W"),
      spec("Арын суудал", "Rear seats", "Түшлэгийн 3 байрлал", "Three backrest positions"),
    ] },
    { label: pickup.cargo.label, rows: [
      spec("Тэвшний дотор хэмжээ", "Cargo bed dimensions", "1555 × 1520 × 490 мм", "1555 × 1520 × 490 mm"),
      spec("Цахилгаан залгуур", "Power outlet", "220 В", "220 V"),
      spec("Тоноглол", "Cargo equipment", "Доторлогоо, бэхэлгээ, гэрэл, эвхэгддэг гишгүүр", "Liner, tie-downs, lighting and retractable step"),
    ] },
  ],
} satisfies Record<keyof typeof terrain212Equipment, readonly { label: Text; rows: readonly { label: Text; value: Text }[] }[]>;
