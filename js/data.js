window.MUSEUM = {
  categories: [
    {
      id: "P",
      tab: "고생대",
      title: "고생대",
      en: "Paleozoic Era",
      span: "약 5억 3,880만 년 전 ~ 2억 5,190만 년 전",
      summary: "고생대의 삼엽충은 약 3억 년 동안 2만 종 이상이 번성한 절지동물입니다. 캄브리아기에 나타난 파라독시데스는 레드리키아목에 속하며 40cm 이상 자라는 대형 삼엽충이라 삼엽충의 왕이라고 불립니다. 이 전시실에는 삼엽충과 그 흔적, 필석, 산호, 완족류, 바다전갈, 바다나리, 초기 어류와 육상 식물의 화석이 표찰 번호 순으로 놓여 있습니다.",
      periods: [
        { key: "cambrian", en: "Cambrian", ko: "캄브리아기", range: "약 5억 4,100만 년 전 ~ 4억 8,540만 년 전", note: "삼엽충과 다양한 해양 동물 출현" },
        { key: "ordovician", en: "Ordovician", ko: "오르도비스기", range: "약 4억 8,540만 년 전 ~ 4억 4,380만 년 전", note: "직각석, 필석, 초기 산호 번성" },
        { key: "silurian", en: "Silurian", ko: "실루리아기", range: "약 4억 4,380만 년 전 ~ 4억 1,920만 년 전", note: "판상산호, 바다전갈, 육상 관속식물" },
        { key: "devonian", en: "Devonian", ko: "데본기", range: "약 4억 1,920만 년 전 ~ 3억 5,890만 년 전", note: "어류의 시대, 사방산호와 고니아타이트" },
        { key: "carboniferous", en: "Carboniferous", ko: "석탄기", range: "약 3억 5,890만 년 전 ~ 2억 9,890만 년 전", note: "대형 양치식물과 석송류, 귀주산호" },
        { key: "permian", en: "Permian", ko: "페름기", range: "약 2억 9,890만 년 전 ~ 2억 5,190만 년 전", note: "글로솝테리스와 고생대 말 대멸종" }
      ]
    },
    {
      id: "M",
      tab: "중생대",
      title: "중생대",
      en: "Mesozoic Era",
      span: "약 2억 5,190만 년 전 ~ 6,600만 년 전",
      summary: "중생대는 “무서운 도마뱀”이라는 뜻을 가진 공룡의 전성시대입니다. 본 전시관에는 공룡 뼈와 공룡의 흔적화석인 공룡똥, 암모나이트, 벨렘나이트, 모사사우루스처럼 바다와 육지를 채운 생물이 함께 전시되어 있습니다.",
      periods: [
        { key: "triassic", en: "Triassic", ko: "트라이아스기", range: "중생대 전기", note: "공룡의 조상과 원시 겉씨식물" },
        { key: "jurassic", en: "Jurassic", ko: "쥐라기", range: "중생대 중기", note: "공룡, 암모나이트, 졸른호펜의 바다" },
        { key: "cretaceous", en: "Cretaceous", ko: "백악기", range: "중생대 후기", note: "모사사우루스와 백악기의 바다" }
      ]
    },
    {
      id: "C",
      tab: "신생대",
      title: "신생대",
      en: "Cenozoic Era",
      span: "약 6,600만 년 전 ~ 현재",
      summary: "신생대는 포유류와 속씨식물의 전성시대입니다. 본 전시관에는 그린리버 층의 물고기와 곤충, 포유류 골격, 고래뼈, 호박처럼 육지와 바다의 생물이 함께 전시되어 있습니다.",
      periods: [
        { key: "paleogene", en: "Paleogene", ko: "고진기", range: "팔레오세 · 에오세 · 올리고세", note: "포유류와 속씨식물이 퍼진 시기" },
        { key: "neogene", en: "Neogene", ko: "신진기", range: "마이오세 · 플라이오세", note: "풀밭과 해양 포유류의 확대" },
        { key: "quaternary", en: "Quaternary", ko: "제4기", range: "플라이스토세 · 홀로세", note: "빙하기와 현재의 생태계" }
      ]
    }
  ],

  fossils: [
    f("P01", "스트로마톨라이트", "Stromatolite (Ichnofossil)", "Paleozoic", "볼리비아", "스트로마톨라이트는 지구에서 확인된 가장 오래된 생물 기원 퇴적 구조로, 서호주 필바라의 드레서 지층에서 약 34.8억 년 전 화석이 확인되었습니다. 이는 남세균 같은 광합성 미생물 매트에 퇴적물 입자가 갇히고 탄산칼슘(석회 물질)이 침전되면서 겹겹이 쌓여 만들어진 구조입니다.\n\n남세균류의 광합성으로 방출된 산소는 초기 바닷속 철 이온과 결합해 호상철광층(BIF)을 형성했습니다. 이후 바닷속 철 이온이 대부분 제거되자, 약 24억 년 전부터 산소가 대기 중으로 축적되기 시작했습니다(대산소화 사건). 그 결과 성층권에 오존층이 형성되어 지표로 쏟아지는 유해한 자외선이 차단되었고, 산소를 이용한 효율적인 에너지 대사가 가능해지면서 훗날 복잡한 다세포 생물이 출현할 수 있는 토대가 마련되었습니다.\n\n오늘날에도 서호주 샤크베이의 하멜린 풀(Hamelin Pool)처럼 염분이 매우 높아 포식자(고둥류 등)가 살기 힘든 얕은 조간대에서는 현생 스트로마톨라이트가 만들어지고 있습니다."),
    f("P02", "삼엽충의 왕", "Paradoxides sp.", "Cambrian", "중국", "캄브리아기 중기를 대표하는 대형 삼엽충입니다. 길고 날카로운 볼가시, 초승달 모양의 눈, 많은 몸통 마디와 옆가시가 발달했습니다. 레드리키아목에 속하며 40cm 이상 자라 삼엽충의 왕이라 불립니다. 삼엽충은 가운데의 중심엽 1개와 양옆의 측엽 2개, 총 3개의 엽으로 나뉘어 있어서 '삼엽충'이라고 합니다. 또한 몸의 앞뒤는 머리, 가슴, 꼬리의 세 부분으로 이루어져 있습니다.", [
      { src: "assets/figures/trilobite-diagram.webp", alt: "삼엽충의 눈, 머리, 가슴, 꼬리와 중심엽, 측엽 구조 그림", caption: "삼엽충의 몸 구조" }
    ]),
    f("P03", "유타 삼엽충", "Modocia typicalis", "Cambrian", "미국 유타주", "미국 유타주 휠러 셰일에서 주로 나오는 삼엽충입니다. 둥근 타원형 몸체에 머리, 몸통, 꼬리의 균형이 잘 남아 있습니다."),
    f("P04", "단추 삼엽충", "Agnostida sp.", "Cambrian", "미국 유타주", "몸길이가 수 밀리미터에 불과하고, 머리와 꼬리의 크기와 형태가 거의 같은 삼엽충입니다. 눈이 퇴화한 종류가 많습니다."),
    f("P05", "삼엽충 흔적 화석", "Trilobite track", "Cambrian", "미국 유타 (Utah, USA)", "삼엽충이 해저 진흙이나 모래 위를 기어가거나 파고들며 남긴 생흔화석입니다. 이어진 V자 긁힘(Cruziana)이나 타원형 휴식 흔적(Rusophycus)으로 보행과 생활을 읽습니다."),
    f("P06", "거대레들리키아목 삼엽충", "Asaphellus Jujuanus", "Ordovician", "모로코", "레들리키아목 계열의 삼엽충입니다. 넓고 납작한 반원형 머리방패, 반달형 눈, 몸통 옆으로 길게 뻗은 가시가 두드러집니다."),
    f("P07", "두족류 (직각석)", "Orthoceras sp.", "Ordovician ~ Triassic", "모로코", "곧게 뻗은 원뿔형 껍데기와 격벽으로 나뉜 방을 가진 초기 두족류입니다."),
    f("P08", "필석", "Phyllograptus sp.", "Ordovician", "미국", "잎 모양 필석입니다. 네 장의 날개가 십자형으로 맞붙은 고생대 전기의 표준화석입니다."),
    f("P09", "필석", "Colyptostrobus europeus", "Ordovician ~ Silurian", "호주", "나뭇가지나 톱니 모양으로 군체를 이룬 필석입니다. 부유 생활을 했고 진화가 빨라 지층을 비교하는 데 중요합니다."),
    f("P10", "산호 (벌집산호류)", "Favosites sp. 판상산호류", "Ordovician ~ Permian", "인도네시아", "벌집처럼 다각형 개체관이 빼곡한 군체 산호입니다. 판상산호류에 속합니다."),
    f("P11", "해백합 (부유구근/주머니)", "Scyphocrinites sp.", "Late Silurian ~ Early Devonian", "미국", "바다나리류의 화석입니다. 해저에 고정하거나 물속에 떠 있을 때 쓰인 둥근 구근형 뿌리가 남아 있습니다."),
    f("P12", "육방산호 (사방산호류)", "Hexagonaria sp. Rugosa", "Silurian ~ Devonian", "모로코", "개체관이 육각형으로 맞물려 군체를 이룬 사방산호입니다. 데본기 따뜻한 얕은 바다의 산호초를 만든 화석입니다."),
    f("P13", "완족류", "Holcorhynchia sp.", "Silurian ~ Devonian", "모로코", "완족동물문 중에서 좌우 대칭의 껍데기를 가진 바다 바닥 생물입니다. 조개와 닮았지만 껍데기가 맞닿는 방식이 다릅니다."),
    f("P14", "바다전갈", "Eurypterus remipes", "Late Silurian", "미국 뉴욕 주", "미국 뉴욕주 실루리아기 지층에서 풍부하게 나오는 바다전갈입니다. 1984년 뉴욕주 공식 주화석으로 지정되었습니다."),
    f("P15", "콩벌레 삼엽충", "Phacops sp.", "Devonian", "모로코", "데본기를 대표하는 삼엽충입니다. 위험하면 몸을 공처럼 말 수 있고 큰 겹눈이 발달했습니다."),
    f("P16", "해백합줄기+완족류", "Paraspirifer, Arthrocantha", "Devonian", "미국 오하이오", "바다나리의 줄기와 완족류가 함께 보존된 화석입니다. 데본기 얕은 바다의 바닥 생활을 보여 줍니다."),
    f("P17", "완족류", "Mediospirifer sp.", "Devonian", "호주", "스피리퍼목 완족류입니다. 날개처럼 넓게 펼쳐진 각정선과 방사상 주름이 뚜렷합니다."),
    f("P18", "완족류 군집", "Brachiopod indet.", "Devonian", "중국", "여러 완족류 껍데기가 퇴적암에 한데 모인 화석입니다. 당시 얕은 바다 바닥의 생태계를 보여 줍니다."),
    f("P19", "물고기 (육기어류)", "Osteolepis macrolepidotus", "Devonian", "독일 (Germany)", "두꺼운 코스모이드 비늘을 가진 원시 육기어류입니다. 사지동물로 이어지는 진화를 살펴보는 화석입니다."),
    f("P20", "고니아타이트", "Goniatites sp. (Goniatitida)", "Middle Devonian ~ Permian", "모로코", "단순한 지그재그, 곧 V자형 봉합선을 가진 초기 암모노이드 두족류입니다."),
    f("P21", "귀주산호 (사방산호)", "Guizhouphyllum sp. (Rugosa)", "Early ~ Late Carboniferous", "중국 (구이저우성)", "뿔 모양의 단체 산호입니다. 뚜렷한 주름과 방사상 격벽을 가진 대형 사방산호입니다."),
    f("P22", "인목줄기 (비늘나무)", "Lepidophlum, cone", "Carboniferous", "미국 펜실바니아", "석탄기 습지를 이룬 거대 석송류입니다. 줄기 표면에 마름모꼴 비늘 무늬인 엽흔이 남아 있습니다."),
    f("P23", "고사리 (양치식물)", "Pecopteris / Neuropteris", "Carboniferous ~ Permian", "미국 텍사스 (Texas, USA)", "석탄기에서 페름기까지 따뜻하고 습한 기후에 번성한 양치식물의 잎 화석입니다. 깃 모양 잎이 선명합니다."),
    f("P24", "글로솝테리스 (혀 모양 식물)", "Glossopteris sp.", "Permian", "호주", "곤드와나 대륙에 번성한 나자식물의 잎 화석입니다. 여러 대륙에서 같은 식물이 나와 대륙이동설의 증거가 되었습니다."),

    f("M01", "규화목 (아라우카리아)", "Araucarioxylon sp.", "Late Triassic", "마다가스카르 (암빌로베)", "나무의 세포 안으로 규산이 스며 돌이 된 규화목입니다. 마다가스카르 이사로 층군의 이 나무는 원시 침엽수입니다."),
    f("M02", "복족류", "Glabrocingulum grayvillense", "Triassic - Jurassic", "프랑스", "원뿔형으로 감긴 껍데기와 표면의 미세한 격자형 성장선이 있는 바다 복족류입니다. 유럽 테티스해의 얕은 바다에 살았습니다."),
    f("M03", "벨렘나이트", "Passaloteuthis bisulcata", "Early Jurassic", "독일 (홀츠마덴 등)", "총알처럼 단단한 속껍데기를 가진 멸종 두족류입니다. 닥틸리오케라스보다 앞서 나타났고, 쥐라기 전기의 같은 바다에서 함께 살았습니다."),
    f("M04", "암모나이트", "Dactylioceras sp.", "Early Jurassic", "독일 (홀츠마덴 등)", "검은 혈암 위에 여러 나선형 껍데기가 모인 암모나이트입니다. 방사상 늑골과 봉합선이 은백색 결정으로 바뀌어 남아 있습니다."),
    f("M05", "공룡뼈", "Dinosauria indet.", "Jurassic", "미국 유타 (Utah)", "미국 유타주 쥐라기 지층에서 나온 공룡의 뼈 화석입니다. 구멍 많은 뼈 조직과 광물이 스며든 석화 과정이 보입니다."),
    f("M06", "암모나이트", "Parkinsonia sp.", "Middle Jurassic", "모로코", "중생대 테티스해의 암모나이트를 잘라 연마한 표본입니다. 고사리 잎처럼 복잡한 암모나이트형 봉합선이 드러납니다. 암모나이트의 봉합선은 시대가 흐를수록 단순한 곡선에서 복잡한 고사리 잎 모양으로 진화했으며, 이는 과거의 통설과 달리 깊은 심해 잠수보다는 얕은 바다에서의 정밀한 부력 조절과 수압 분산을 위한 구조였음이 최신 연구를 통해 밝혀졌습니다. 암모노이드류는 봉합선이 점차 복잡해지는 방향으로 고니아타이트(데본기 중기~페름기), 세라타이트(페름기 후기~트라이아스기), 암모나이트(쥐라기~백악기)의 순서로 진화하였습니다.", [
      { src: "assets/figures/ammonite-reconstruction.webp", alt: "살아 있는 암모나이트 복원도", caption: "살아 있는 암모나이트 복원도" },
      { src: "assets/figures/suture-types.webp", alt: "고니아타이트, 세라타이트, 암모나이트 봉합선 그림", caption: "고니아타이트 · 세라타이트 · 암모나이트 봉합선" }
    ]),
    f("M07", "새우화석", "Antrimpos speciosus", "Late Jurassic", "독일 (졸른호펜)", "독일 졸른호펜 석회암에서 나온 새우입니다. 얇은 키틴질 껍질, 더듬이, 다리가 거의 원래 모습으로 남아 있습니다."),
    f("M08", "거미불가사리", "Ophiuroidea", "Late Jurassic", "독일 (졸른호펜)", "졸른호펜 석회암의 극피동물입니다. 둥근 몸통과 다섯 개의 가늘고 마디진 팔이 온전히 화석이 되었습니다."),
    f("M09", "잠자리", "Tharsophlebia sp.", "Late Jurassic", "독일 (졸른호펜)", "졸른호펜 석회암의 잠자리입니다. 얇은 날개맥과 머리, 가슴, 배 마디가 평평한 암석 면에 찍혀 있습니다."),
    f("M10", "모수석", "Dendrite (Pseudofossil)", "Late Jurassic", "독일 (졸른호펜)", "식물처럼 보이지만 생물이 아닙니다. 암석 틈으로 망간이나 철 성분이 스며 나뭇가지 모양 결정을 만든 가화석입니다."),
    f("M11", "깃별나리", "Urchin/Crinoid (Saccocoma)", "Late Jurassic", "독일 (졸른호펜)", "깃털처럼 뻗은 팔을 가진 떠다니는 바다나리류입니다. 졸른호펜 석회암에서 섬세한 형태로 남았습니다."),
    f("M12", "복족류", "Nerinea sp.", "Jurassic - Cretaceous", "호주", "탑처럼 길게 말린 껍데기를 가진 멸종 복족류입니다. 따뜻하고 얕은 산호초와 석회질 바다의 지표화석입니다."),
    f("M13", "굴", "Oyster (Bivalvia/Gryphaeidae)", "Jurassic - Cretaceous", "페루 (안데스)", "안데스 산맥의 바다 지층에서 나온 대형 굴입니다. 두꺼운 석회질 껍데기에 파도처럼 굵은 성장선이 남아 있습니다."),
    f("M14", "공룡똥", "Dinosaurs Coprolite", "Jurassic - Cretaceous", "마다가스카르", "공룡의 배설물이 썩기 전에 광물로 바뀐 생흔화석입니다. 먹이와 당시 생태계를 연구하는 자료입니다."),
    f("M15", "곤충", "Homoptera (매미아목)", "Early Cretaceous", "브라질 (산타나/크라토층)", "브라질 크라토 층의 미세한 셰일에서 나온 즙을 빠는 곤충입니다. 날개맥, 다리, 몸통이 얇은 퇴적암 면에 선명합니다."),
    f("M16", "암모나이트 쌍", "Ammonite (Cleoniceras / Aioloceras)", "Early Cretaceous", "마다가스카르", "암모나이트 한 개체를 가운데로 잘라 연마한 쌍 표본입니다. 격벽과 방이 방해석 결정으로 채워져 있습니다."),
    f("M17", "경골어류", "Calamopleurus cylindricus", "Early Cretaceous", "브라질 아라리피 분지", "원통형 몸과 머리뼈, 아가미덮개, 척추, 갈비뼈가 잘 남은 대형 포식 어류입니다."),
    f("M18", "상어이빨", "Carcharodon sp.", "Cretaceous", "아르헨티나", "중생대 바다의 연골어류인 상어의 이빨입니다. 단단한 에나멜 치관과 뿌리가 그대로 화석이 되었습니다."),
    f("M19", "복족류", "Protosoreola sp.", "Cretaceous", "미국 뉴멕시코", "미국 뉴멕시코주 백악기 암석 속에 작은 복족류 껍데기가 빼곡히 모인 군집입니다. 얕은 바다의 퇴적 환경을 보여 줍니다."),
    f("M20", "따개비", "Barnacle (Cirripedia / Balanomorpha)", "Cretaceous", "미국 플로리다", "바위나 다른 껍데기에 붙어 무리 지어 살던 만각류입니다. 원뿔형 석회질 각판이 모여 있습니다."),
    f("M21", "해파리", "Cnidian", "Cretaceous", "호주", "뼈가 없는 해파리가 바다 바닥에 눌려 남긴 원반형 인상 화석입니다. 부드러운 몸이 화석으로 남은 드문 표본입니다."),
    f("M22", "모사사우루스 이빨", "Mosasaurus teeth (Mosasauridae)", "Late Cretaceous", "모로코", "백악기 말 바다를 지배한 대형 해양 파충류 모사사우루스의 이빨입니다. 원뿔형 이빨과 에나멜이 남아 있습니다."),
    f("M23", "모사사우루스", "Mosasaurus sp. (Mosasauridae)", "Late Cretaceous", "모로코", "모사사우루스의 머리뼈와 턱, 날카로운 원뿔형 이빨이 퇴적암 속에 박힌 골격 화석입니다. 모사사우루스(Mosasaurus)의 번성 시기는 중생대 백악기 후기(약 8,270만 년 전 ~ 6,600만 년 전)입니다. Maastricht Natural History Museum에 전시된 모사사우루스 화석 사진은 다음과 같다.", [
      { src: "assets/figures/mosasaurus-maastricht.jpg", alt: "Maastricht Natural History Museum에 전시된 모사사우루스 골격 화석", caption: "Maastricht Natural History Museum에 전시된 모사사우루스 화석" }
    ]),

    f("C01", "곤충", "Hemiptera / Coleoptera", "Paleogene Eocene", "미국 유타 (그린리버 층)", "미국 유타주 에오세 그린리버 층의 호수 셰일에 남은 육상 곤충입니다. 외골격과 다리 마디가 갈색 인상으로 보입니다."),
    f("C02", "곤충 + 나뭇잎", "Plant & Insect fossil", "Paleogene Eocene", "미국 유타 (그린리버 층)", "잎맥과 작은 곤충이 한 면에 함께 남은 화석입니다. 따뜻하고 습했던 호숫가 생태계를 보여 줍니다."),
    f("C03", "물고기 (단독)", "Priscacara sp.", "Paleogene Eocene", "미국 와이오밍 (그린리버 층)", "그린리버 층의 민물고기입니다. 척추, 등지느러미 가시, 꼬리와 머리뼈가 거의 온전히 남아 있습니다."),
    f("C04", "물고기 (군집)", "Priscacara sp. (군집)", "Paleogene Eocene", "미국 와이오밍 (그린리버 층)", "여러 마리가 떼로 남은 민물고기 군집입니다. 유선형 몸과 골격이 흑갈색 인상으로 보입니다."),
    f("C05", "게", "Harpactocarcinus sp.", "Paleogene Eocene", "독일 (유럽)", "신생대 얕은 바다의 게입니다. 두꺼운 석회질 등딱지와 굵은 집게다리가 입체적으로 석화되어 있습니다."),
    f("C06", "가리비", "Flabellipecten sp.", "Paleogene Eocene", "미국 플로리다", "부채꼴 방사륵과 두꺼운 석회질 껍데기를 가진 이매패류입니다. 성장 주름과 붙었던 생물의 흔적이 남아 있습니다."),
    f("C07", "나뭇잎", "Alnus sp. (오리나무속)", "Paleogene Eocene - Oligocene", "미국", "자작나무과 오리나무속의 잎입니다. 가장자리 톱니와 주맥에서 갈라진 측맥이 셰일에 찍혀 있습니다."),
    f("C08", "가재", "Ghost Shrimp (Callianassa / Thalassinidea)", "Paleogene Eocene - Neogene Miocene", "호주", "모래펄에 굴을 파고 살던 쏙의 외골격입니다. 긴 집게와 마디진 배가 셰일 면에 찍혀 있습니다."),
    f("C09", "상어이빨 (군집)", "Shark teeth (Otodus / Carcharocles)", "Paleogene Eocene - Neogene Miocene", "호주", "석회질 암석 면에 큰 원뿔형 상어 이빨이 여러 개 모인 군집입니다. 에나멜 치관과 V자형 뿌리가 보입니다."),
    f("C10", "포유류 골격", "Oreodont (Merycoidodontoidea)", "Paleogene Oligocene", "미국 사우스다코타 (배드랜즈)", "신생대 북아메리카 초원에 살던 멸종 초식 포유류 오레오돈트의 턱과 어금니입니다. 풀을 갈던 치아가 남아 있습니다."),
    f("C11", "조개 (대형)", "Paphia sp. (바지락속/스다레조개류)", "Neogene Miocene - Pliocene", "미국", "두껍고 둥근 볼록 껍데기와 각정이 뚜렷한 대형 이매패류입니다. 성장 줄무늬가 거의 원형으로 남아 있습니다."),
    f("C12", "연잎성게류 (샌드달러, 5구형)", "Mellita aclinensis", "Neogene Miocene - Quaternary Pleistocene", "미국 플로리다", "납작한 원반형 성게입니다. 다섯 방향으로 대칭인 꽃잎 모양 보대와 구멍이 잘 남아 있습니다."),
    f("C13", "조개 (방사륵)", "Paphia sp. (바지락속/스다레조개류)", "Neogene Pliocene - Quaternary Pleistocene", "미국 플로리다", "흰 석회질 껍데기에 가는 방사륵과 동심원 성장선이 남은 이매패류입니다. 따뜻한 얕은 바다와 갯벌의 지표입니다. 조개 껍데기의 주름(무늬) 형태는 크게 분화된 외투막과 미분화된 외투막에 의해 만들어지는 유형으로 나뉩니다. 외투막 가장자리의 특수 세포군이 일정한 궤적을 그리며 늑을 형성하면 분화된 외투막이라고 하며, 이때 껍데기의 각정에서 가장자리 방향으로 부챗살처럼 뻗어나가는 방사륵이 만들어집니다. 반면 외투막 가장자리에 늑을 만드는 특수 세포군이 없는 것을 미분화된 외투막이라고 합니다. 이 경우 외투막 가장자리가 접힌 상태로 껍데기를 분비하여 각정에서 방사상으로 뻗지 않고 가장자리에 수직으로 형성되면 가장자리직교늑이 만들어집니다. 외투막이 주기적으로 밀려 나오고 들어가기를 반복하면서 겹겹이 층을 이루면 동심원륵이 만들어지며, 외투막이 주변 퇴적물에 닿아 비스듬한 방향으로 늑을 만들면 사교륵(사선륵)이 만들어집니다.", [
      { src: "assets/figures/shell-rib-types.jpg", alt: "방사륵, 가장자리직교륵, 동심원륵, 사교륵과 분화된 외투막, 미분화된 외투막", caption: "조개 껍데기의 늑 형태와 외투막" }
    ]),
    f("C14", "고래뼈", "Orcinus orca (범고래류/치경류)", "Neogene Miocene - Quaternary Pleistocene", "호주", "신생대 바다 포유류의 뼈입니다. 바다에서 광물이 스며 치밀하고 무거운 원통형 골조직으로 남았습니다."),
    f("C15", "곤충집", "Leptopius duponti (바구미류 고치)", "Quaternary Pleistocene", "호주", "호주 바구미류 애벌레가 번데기가 되려고 석회질 흙으로 만든 고치형 생흔화석입니다. 단단한 원통 캡슐로 남아 있습니다."),
    f("C16", "호박", "Amber (Copal / 화석수지)", "Paleogene - Quaternary", "미국 콜롬비아", "고대 나무의 송진이 굳은 화석수지입니다. 투명한 황금빛 안에 기포와 유기물 조각이 갇혀 있습니다."),
    f("C17", "성게+군체 산호+이매패류", "Rhyncholampas sp. / Septastrea marylandica / Bivalvia indet.", "Neogene Pliocene", "미국 플로리다", "성게 골격에 작은 조개와 석회질 퇴적물, 군체 산호가 한 덩어리로 굳은 바다 바닥 화석입니다.")
  ]
};

function f(id, name, en, period, locality, feature, figures) {
  return { id: id, cat: id.charAt(0), name: name, en: en, period: period, locality: locality, feature: feature, figures: figures || [] };
}
