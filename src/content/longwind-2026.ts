type Text = { mn: string; en: string };

function text(mn: string, en: string): Text {
  return { mn, en };
}

export type LongwindImage = {
  src: string;
  width: number;
  height: number;
  alt: Text;
};

function photo(file: string, width: number, height: number, alt: Text): LongwindImage {
  return { src: `/212-models/longwind-2026-${file}.webp`, width, height, alt };
}

export const longwindSections = {
  powertrain: text("Хөдөлгүүр ба хөтлөгч", "Powertrain"),
  interior: text("Салон", "Interior"),
  safety: text("Кузов ба аюулгүй байдал", "Body and safety"),
  chassis: text("Явах эд анги", "Chassis"),
  "off-road": text("Бартаат зам", "Off-road"),
  design: text("Гадна хийц", "Exterior design"),
};

export const longwindPowertrain = [
  {
    title: text("2.0T бензин хөдөлгүүр", "2.0T petrol engine"),
    detail: text("185 кВт · 410 Н·м", "185 kW · 410 N·m"),
    body: text("Турбо хөдөлгүүрийн дээд чадал ба мушгих хүч.", "Peak power and torque from the turbocharged engine."),
    image: photo("engine", 960, 899, text("2.0T турбо хөдөлгүүр", "2.0T turbocharged engine")),
  },
  {
    title: text("ZF 8 шатлалт автомат", "ZF eight-speed automatic"),
    detail: text("500 Н·м хүртэл", "Rated up to 500 N·m"),
    body: text("5.00 харьцааны хүрээтэй хурдны хайрцаг.", "Transmission with a 5.00 ratio spread."),
    image: photo("transmission", 960, 899, text("ZF автомат хурдны хайрцаг", "ZF automatic transmission")),
  },
  {
    title: text("BorgWarner хуваарилах хайрцаг", "BorgWarner transfer case"),
    detail: text("4L горимд 2.64 дахин", "2.64× in low range"),
    body: text("4L горимд мушгих хүчийг өсгөнө. Хайрцгийн даах мушгих хүч өмнөхөөс 12% нэмэгдсэн.", "Low range multiplies torque. The transfer case handles 12% more torque than before."),
    image: photo("transfer-case", 960, 899, text("BorgWarner хуваарилах хайрцаг", "BorgWarner transfer case")),
  },
];

export const longwindChassis = [
  {
    title: text("Хүчитгэсэн урд тэнхлэг", "Reinforced front axle"),
    body: text("Дөрвөлжин огтлолтой хатуу тэнхлэгийн босоо ачаалал даах чадвар 40% нэмэгдсэн.", "The square-section solid front axle handles 40% more vertical load."),
    image: photo("front-axle", 760, 711, text("Хатуу урд тэнхлэг", "Solid front axle")),
  },
  {
    title: text("Азотын амортизатор", "Nitrogen shocks"),
    body: text("1.5 инчийн өргөлт нь бартаатай зам дээр кузов газарт тулах эрсдэлийг багасгана.", "A 1.5-inch lift gives the body more room to clear uneven terrain."),
    image: photo("shock", 760, 711, text("Азотын амортизаторын ойрын зураг", "Close-up of the nitrogen shock absorber")),
  },
  {
    title: text("Хос кардан холбоос", "Double-Cardan driveshaft"),
    body: text("Кардан гол илүү их өнцгөөр ажиллаж, огцом ачааллыг даана.", "The driveshaft can operate at a greater angle and handle shock loads."),
    image: photo("driveshaft", 760, 711, text("Хос кардан холбоостой гол", "Double-Cardan driveshaft")),
  },
  {
    title: text("4.556 гол дамжуулга", "4.556 final drive"),
    body: text("Урд, хойд тэнхлэгийн харьцаа нь өгсүүрт болон суусан үед дугуйн зүтгэх хүчийг нэмэгдүүлнэ.", "The front and rear axle gearing delivers more torque at the wheels for climbing and getting unstuck."),
    image: photo("final-drive", 760, 711, text("Тэнхлэгийн гол дамжуулга", "Axle final drive")),
  },
];

export const longwindCabin = {
  title: text("Салон ба тав тух", "Cabin and comfort"),
  panels: [
    {
      label: text("Дэлгэц, холболт", "Displays and connectivity"),
      title: text("12.3 инчийн мультимедиа", "12.3-inch infotainment"),
      body: text("10.25 инчийн хянах самбар, Bluetooth, 50 Вт утасгүй цэнэглэгчтэй. 360° HD камер нь зогсоолд болон нарийн замд машины эргэн тойрныг харуулна.", "A 10.25-inch instrument display, Bluetooth and a 50 W wireless charger complement the centre screen. The 360° HD camera helps with parking and tight manoeuvres."),
      image: photo("cabin", 1320, 743, text("212 Longwind-ийн жолооны хүрд, дэлгэц, төв консол", "212 Longwind steering wheel, displays and centre console")),
    },
    {
      label: text("Суудал, тав тух", "Seats and comfort"),
      title: text("Урд суудлын халаалт", "Heated front seats"),
      body: text("Арын эгнээ агааржуулалтын тохируулгатай. Арын суудлын түшлэгийг 40/60 харьцаагаар эвхэж ачааны зайг нэмнэ.", "Rear air vents provide airflow to the second row. The 40/60 split-folding rear seatback makes room for cargo."),
      image: photo("seats", 584, 390, text("212 Longwind-ийн урд суудал, төв консол", "212 Longwind front seats and centre console")),
    },
  ],
};

export const longwindSafety = [
  {
    label: text("Хүчитгэсэн кузов", "Reinforced body"),
    title: text("100.6 кН дээврийн даац", "100.6 kN roof load"),
    body: text("Олон хөндлөн болон тууш хүчитгэгчтэй хамгаалалтын кузов. Ган гадар хэсгүүдийг зэврэлтээс хамгаалж цайрдсан.", "A reinforced cabin structure with crossmembers and longitudinal supports. Galvanised body panels help resist corrosion."),
    image: photo("body", 1280, 857, text("Кузовын хүчитгэсэн араг бүтцийн зураглал", "Diagram of the reinforced body structure")),
  },
  {
    label: text("Шат хэлбэрийн рам", "Ladder frame"),
    title: text("Рамын гангийн 96% нь өндөр бат бэхтэй", "96% high-strength steel in the frame"),
    body: text("Шат хэлбэрийн тусдаа рам нь бартаатай замын ачааллыг даах үндсэн хийц болдог.", "A separate ladder frame provides the load-bearing structure for off-road driving."),
    image: photo("frame", 1280, 717, text("212 Longwind-ийн шат хэлбэрийн рам", "212 Longwind ladder frame")),
  },
];

export const longwindOffRoad = {
  title: text("Бартаат замд туулах чадвар", "Off-road capability"),
  image: photo("geometry-mn", 1800, 1061, text(
    "212 Longwind-ийн урд тулах өнцөг 43°, хойд тулах өнцөг 39°, ус туулах гүн 910 мм",
    "212 Longwind with a 43° approach angle, 39° departure angle and 910 mm wading depth",
  )),
  facts: [
    { label: text("Ус туулах гүн", "Wading depth"), value: text("910 мм", "910 mm") },
    { label: text("Газраас туулах зай", "Ground clearance"), value: text("256 мм", "256 mm") },
    { label: text("Орох / гарах өнцөг", "Approach / departure"), value: text("43° / 39°", "43° / 39°") },
    { label: text("Тэнхлэг хоорондын үл тулах өнцөг", "Breakover angle"), value: text("28.1°", "28.1°") },
  ],
  body: text("Залгаж, салгадаг 4WD, нам арааны горим болон цоожлогчтой урд, хойд дифференциал нь бартаанд зүтгэх хүчийг хуваарилна.", "Part-time 4WD, low range and front and rear differential locks help put down power on difficult terrain."),
};

export const longwindDesign = {
  image: { src: "/212-models/longwind-green.webp", width: 1450, height: 760, alt: text("Ногоон 212 Longwind-ийн урд, хажуу тал", "Front three-quarter view of a green 212 Longwind") },
  features: [
    { title: text("Капот ба урд сараалж", "Bonnet and grille"), body: text("Капотын агаарын нээлхий, өргөн хар сараалж нь хөдөлгүүрийн хэсэг рүү агаар оруулна.", "The bonnet vent and wide black grille direct airflow into the engine bay.") },
    { title: text("Өндөр байрлалтай агаар сорогч", "Raised air intake"), body: text("Шноркель нь хөдөлгүүрийн агаар сорох цэгийг өндөрт байрлуулдаг.", "The snorkel raises the engine’s air intake point for water crossings.") },
    { title: text("285/70 R17 LT дугуй", "285/70 R17 LT tyres"), body: text("Бүх төрлийн замд зориулсан AT дугуй, хажуугийн гишгүүр, хөдөлгүүрийн доод хамгаалалттай.", "All-terrain tyres are paired with side steps and under-engine protection.") },
  ],
};

