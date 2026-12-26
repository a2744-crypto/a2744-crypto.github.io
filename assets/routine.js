/* 트렌드픽 「1분 내 몸·피부 루틴 찾기」 위젯
   사용법: <div data-routine-finder data-base="../"></div>
   data-base 는 페이지에서 사이트 루트까지의 상대 경로(기본값 "")입니다. */
(function () {
  'use strict';

  var PRODUCTS = {
    omega: {
      name: '리얼닥터 오메가3 1100mg · 180캡슐',
      desc: '혈행·중성지질 개선 표시, 하루 1~2캡슐',
      img: 'img-omega-realdoctor.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/9OEdoB7k', t: '토스쇼핑' }]
    },
    omegaNow: {
      name: '나우푸드 오메가3',
      desc: 'EPA 500 · DHA 250mg, 냄새 잡은 장용 코팅',
      img: 'img-omega-now.jpg',
      buys: [{ c: 'coupang', u: 'https://link.coupang.com/a/jpfxnglTJQ', t: '쿠팡' }]
    },
    abc: {
      name: '예진원 ABC주스 80ml · 35개',
      desc: '사과·비트·당근 그대로, 아침 한 포',
      img: 'img-abc-juice.jpg',
      buys: [
        { c: 'toss', u: 'https://toss.shopping/_m/zm70rpgk', t: '토스쇼핑' },
        { c: 'coupang', u: 'https://link.coupang.com/a/jueICPH8Nw', t: '쿠팡' }
      ]
    },
    vitc: {
      name: '레이데이 비타민C 에너지 앰플 13ml · 5개',
      desc: '아침 한 방울, 칙칙한 톤 정돈',
      img: 'img-beauty-vitaminc.jpg',
      buys: [
        { c: 'toss', u: 'https://toss.shopping/_m/l6aDt1Hl', t: '토스쇼핑' },
        { c: 'coupang', u: 'https://link.coupang.com/a/juCcVpq7C8', t: '쿠팡' }
      ]
    },
    eye: {
      name: '레이데이 마데퓨어 리페어 아이크림 40ml · 3개',
      desc: '눈가 보습·탄력, 아이크림 판매 1위',
      img: 'img-beauty-madecream.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/F5t21US7', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/juMYk2tYnk', t: '쿠팡' }]
    },
    body: {
      name: '메르헨트 딥 모이스춰 바세린 바디로션 1,000ml · 2개',
      desc: '샤워 후 3분 보습, 바디로션 판매 1위',
      img: 'img-body-lotion.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/3FaDjVey', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jwaMjlksTs', t: '쿠팡' }]
    },
    garlic: {
      name: '푸드앳홈 다진 마늘 1kg · 2팩',
      desc: '100% 국내산, 다져서 바로 쓰는 마늘',
      img: 'img-garlic-minced.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/3jGL5o7y', t: '토스쇼핑' }]
    },
    joint: {
      name: '프롬바이오 관절연골엔 보스웰리아 850mg · 30정 2개',
      desc: '보스웰리아 추출물, 관절·연골 건강에 도움을 줄 수 있어요',
      img: 'img-provia-boswellia.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/JWtAEn9y', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/juXTLtVAdg', t: '쿠팡' }]
    },
    black: {
      name: '흑마늘진액 30포',
      desc: '숙성 흑마늘 한 포, 자극은 덜하게',
      img: 'img-black-garlic.jpg',
      buys: [{ c: 'coupang', u: 'https://link.coupang.com/a/jqqYrp4DLg', t: '쿠팡' }]
    },
    ginger: {
      name: '국내산 안동 생강착즙 생강청 620g · 1병',
      desc: '천연 벌꿀 함유, 따뜻한 물에 한 스푼',
      img: 'img-ginger-cheong.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/NjEg312o', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jwNltBqXQa', t: '쿠팡' }]
    },
    mask: {
      name: '메디힐 에센셜 마스크 세라마이드 10매 · 2개',
      desc: '세라마이드 시트 마스크, 시트 마스크·팩 1위',
      img: 'img-mediheal-mask.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/3SQAJgBw', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jxPaYnMj1M', t: '쿠팡' }]
    },
    almond: {
      name: '산과들에 바사삭아몬드 20g · 30봉',
      desc: '하루 한 봉 든든한 겨울 간식, 평점 4.8',
      img: 'img-almond.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/TrJlrHvv', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jyl9bVS2qy', t: '쿠팡' }]
    },
    hair: {
      name: '메르헨트 퍼퓸 대용량 샴푸 1L · 2개',
      desc: '호텔 딥 우드향, 일반샴푸 1위 · 평점 4.6',
      img: 'img-merhent-shampoo.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/pK7bQF4a', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jztoKIRZqm', t: '쿠팡' }]
    },
    egg: {
      name: '맛꾼 구운란 대란 30구 · 1개',
      desc: '구운계란·훈제란 1위, 하루 한 알 든든한 단백질 · 평점 4.7',
      img: 'img-gurun.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/PTV8QzYr', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jAcOPa37CK', t: '쿠팡' }]
    },
    hand: {
      name: '앙쥬 마유코팅 핸드크림 100ml · 10개',
      desc: '제주 마유 코팅, 핸드크림 1위 · 평점 4.6',
      img: 'img-anjou-handcream.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/VBEzSayq', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jA9gbdg0QK', t: '쿠팡' }]
    },
    tangerine: {
      name: 'GAP 제주 감귤 로얄과 2.5kg · 1개',
      desc: '귤 1위 · 평점 4.6 · 겨울 비타민C, 하루 2~3개',
      img: 'img-tangerine.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/HRCv4XCB', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jBBeAZ7fMG', t: '쿠팡' }]
    },
    patch: {
      name: 'AC+ 트러블 패치 56매 · 4개',
      desc: '스팟패치 1위 · 평점 4.7 · 리뷰 1,932, 얇고 투명한 밀착 패치',
      img: 'img-trouble-patch.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/HEY0zTum', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jCRHdXs9ng', t: '쿠팡' }]
    },
    goguma: {
      name: '트루나 군고구마빠 50g · 10팩',
      desc: '3번 찌고 3번 구운 고구마 100%, 고구마말랭이 1위 · 평점 4.7',
      img: 'img-goguma.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/RV8sC1ep', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jDfES4xX5M', t: '쿠팡' }]
    },
    cream: {
      name: '살라메르 살몬톡스 연어 PDRN 재생 크림 50ml · 2개',
      desc: '연어 PDRN·콜라겐 보습 크림, 데이크림 1위 · 평점 4.6',
      img: 'img-salmon-cream.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/LtNepPWd', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jEtFl1rVV6', t: '쿠팡' }]
    },
    honey: {
      name: '비엣꿀 베트남 천연벌꿀 야생화꿀 2kg · 1개',
      desc: '꿀 100% 야생화꿀, 인기 급상승 3위 · 평점 4.6',
      img: 'img-honey.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/RQj3Ki7j', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jEZhy5YG60', t: '쿠팡' }]
    },
    hairOil: {
      name: 'JHP 아르간 헤어 에센스 오일 120ml · 2개',
      desc: '모로코 아르간 오일, 헤어오일 1위 · 평점 4.6 · 리뷰 1,808',
      img: 'img-argan-hair-oil.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/XctA416t', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jF9L0AN5ga', t: '쿠팡' }]
    },
    doraji: {
      name: '오아시스 국내산 도라지배즙 100ml · 30포',
      desc: '국내산 배 89%·도라지 10%, 배즙·도라지즙 4위 · 평점 4.8 · 리뷰 80',
      img: 'img-doraji-baeju.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/X0cDyVHb', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jGAEn3zgwm', t: '쿠팡' }]
    },
    mist: {
      name: '아스파시아 PDRN 수분재생 미스트 150ml · 2개',
      desc: '미스트 1위 · 평점 4.4 · 리뷰 2,835 · 미세 안개 수분 미스트',
      img: 'img-pdrn-mist.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/po1LzdVh', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jHLQURJiXR', t: '쿠팡' }]
    },
    kongnamul: {
      name: '제주 맑은콩 무농약 콩나물 300g · 1개',
      desc: '콩나물 1위 · 평점 4.9 · 리뷰 276,444 · 무농약 아스파라긴',
      img: 'img-kongnamul.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/vuaBLyX3', t: '토스쇼핑' },
             { c: 'coupang', u: 'https://link.coupang.com/a/jIeLm3bSDI', t: '쿠팡' }]
    },
    cleansing: {
      name: '살림백서 퓨어 마이크로 휩 클렌징폼 230ml · 4개',
      desc: '클렌징 폼 1위 · 평점 4.6 · 리뷰 1,508 · 쫀쫀한 미세 거품 세안',
      img: 'img-cleansing-foam.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/Nz2OXKjg', t: '토스쇼핑' }]
    },
    tofu: {
      name: '좋은콩 두부 300g · 2개',
      desc: '기타 두부 1위 · 평점 5.0 · 리뷰 183,441 · 부침·찌개 겸용',
      img: 'img-tofu.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/nTuxvHBv', t: '토스쇼핑' }]
    },
    handwash: {
      name: '수뜰리에 클린 퍼퓸 포밍 핸드 워시 510ml · 2개',
      desc: '핸드워시 1위 · 평점 4.8 · 리뷰 15,995 · 블랑쉬향 쫀쫀한 거품',
      img: 'img-hand-wash.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/HtYd8cz6', t: '토스쇼핑' }]
    },
    milk: {
      name: '한라산의 아침우유 900ml · 1개',
      desc: '흰우유 1위 · 평점 5.0 · 리뷰 72,919 · 트립토판·칼슘 든든한 한 잔',
      img: 'img-milk.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/lvW6jqlj', t: '토스쇼핑' }]
    },
    lip: {
      name: '토니모리 겟잇 틴트 워터풀 버터 27호 · 4.3g',
      desc: '립틴트 1위 · 평점 4.6 · 리뷰 236 · 물광 버터 텍스처 촉촉 발색',
      img: 'img-lip-tint.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/ZWujDnT7', t: '토스쇼핑' }]
    }
,
    laver: {
      name: '광천김 3대째 달인 재래 도시락김 4g · 40봉',
      desc: '조미김 1위 · 평점 4.8 · 리뷰 7,632 · 한 봉 20kcal 고소한 도시락김',
      img: 'img-seaweed.jpg',
      buys: [{ c: 'toss', u: 'https://toss.shopping/_m/D6h6tTIm', t: '토스쇼핑' }]
    }
  };

  var TIMES = [
    { v: 'morning', label: '아침', emoji: '🌅' },
    { v: 'lunch', label: '점심', emoji: '☀️' },
    { v: 'evening', label: '저녁', emoji: '🌙' }
  ];

  var EXTRAS = [
    { v: '', label: '따로 없어요', emoji: '🙂' },
    { v: 'blood', label: '혈행·피로', emoji: '💪' },
    { v: 'morning', label: '붓기·아침', emoji: '🌅' },
    { v: 'eye', label: '눈가 탄력', emoji: '💧' },
    { v: 'tone', label: '칙칙한 피부톤', emoji: '✨' },
    { v: 'body', label: '몸 건조·각질', emoji: '🧴' },
    { v: 'immune', label: '면역·환절기', emoji: '🛡️' },
    { v: 'winter', label: '겨울 목·감기', emoji: '🫚' },
    { v: 'joint', label: '관절·무릎', emoji: '🦵' },
    { v: 'mask', label: '얼굴 각질·보습', emoji: '🧖' },
    { v: 'snack', label: '간식·두뇌', emoji: '🥜' },
    { v: 'protein', label: '단백질·근력', emoji: '🥚' },
    { v: 'hair', label: '두피·머리 푸석', emoji: '💆' },
    { v: 'hand', label: '손 각질·건조', emoji: '🤲' },
    { v: 'fruit', label: '겨울 면역·비타민C', emoji: '🍊' },
    { v: 'spot', label: '트러블·뾰루지', emoji: '🩹' },
    { v: 'goguma', label: '포만감·식이섬유', emoji: '🍠' },
    { v: 'cream', label: '속건조·장벽', emoji: '💦' },
    { v: 'honey', label: '목·기침·꿀물', emoji: '🍯' },
    { v: 'hairOil', label: '머리 끝 윤기·정전기', emoji: '✨' },
    { v: 'doraji', label: '도라지배즙·목 촉촉', emoji: '🍐' },
    { v: 'mist', label: '실내 건조·미스트', emoji: '💧' },
    { v: 'kongnamul', label: '아침 붓기·콩나물', emoji: '🌱' },
    { v: 'cleansing', label: '세안 후 당김·거품', emoji: '🧼' },
    { v: 'tofu', label: '종아리 쥐·칼슘 두부', emoji: '🥛' },
    { v: 'handwash', label: '손 씻고 땅김·블랑쉬향', emoji: '🧴' },
    { v: 'milk', label: '잠이 안 올 때·따뜻한 우유', emoji: '🥛' },
    { v: 'lip', label: '입술 각질·건조', emoji: '💋' },
    { v: 'laver', label: '밤 출출할 때·김 한 봉', emoji: '🍙' }
  ];

  var WHEN = { morning: '아침 식사 직후', lunch: '점심 식사 직후', evening: '저녁 식사 직후' };
  var AT = { morning: '아침', lunch: '점심', evening: '저녁' };

  var CONCERNS = {
    blood: {
      emoji: '💪',
      label: '혈행·피로',
      primary: 'omega',
      guide: 'guides/omega3-guide.html',
      guideName: '오메가3 고르는 법 가이드',
      steps: function (t) {
        return [
          '물 한 잔으로 하루를 열고, 식사에 채소나 등푸른 생선을 한 가지씩 더해요.',
          WHEN[t] + ' 오메가3 1캡슐(제품 표시량)을 물과 함께 챙겨요.',
          '한 시간에 한 번 3분 걷기, 자기 전엔 발목 돌리기 20회.'
        ];
      }
    },
    morning: {
      emoji: '🌅',
      label: '아침 붓기·무거움',
      primary: 'abc',
      guide: 'guides/abc-juice-routine.html',
      guideName: 'ABC주스 아침 루틴 가이드',
      steps: function (t) {
        return [
          '기상 후 미지근한 물 한 잔으로 몸을 깨워요.',
          WHEN[t] + ' ABC주스 1포(80ml)를 천천히, 물 한 잔과 같이.',
          t === 'evening'
            ? '자기 전 다리를 심장보다 높게 5분 올려 두고, 발목을 돌려요.'
            : '종아리 펌핑과 발목 돌리기 3분으로 무거운 느낌을 흘려보내요.'
        ];
      }
    },
    eye: {
      emoji: '💧',
      label: '눈가 탄력·건조',
      primary: 'eye',
      guide: 'guides/kbeauty-eye-vitamin.html',
      guideName: '눈가·피부톤 K뷰티 루틴 가이드',
      steps: function (t) {
        return [
          '세안 후 화장수로 피부결을 가볍게 정돈해요.',
          '아이크림을 쌀알만큼 덜어 눈가 안쪽에서 바깥쪽으로 톡톡 발라요.',
          t === 'evening'
            ? '아이크림을 한 겹 더 얇게 올려 아침까지 두세요.'
            : t === 'lunch'
              ? '오후에 사무실이 건조하면 눈가에 한 번 더 얇게 발라요.'
              : '선크림으로 마무리하고, 낮에는 눈가를 문지르지 않아요.'
        ];
      }
    },
    body: {
      emoji: '🧴',
      label: '몸 건조·각질',
      primary: 'body',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '샤워는 미지근한 물로 10분 안에 끝내고, 때수건은 주 1~2회만 써요.',
          '물기를 살짝 남긴 3분 안에 바디로션을 팔·다리부터 넉넉히 펴 발라요.',
          t === 'evening'
            ? '자기 전 팔꿈치·무릎·발뒤꿈치에 한 겹 더 얇게 덧발라요.'
            : '낮에 실내가 건조하면 수분 크림을 얇게 한 번 더 발라요.'
        ];
      }
    },
    tone: {
      emoji: '✨',
      label: '칙칙한 피부톤',
      primary: 'vitc',
      guide: 'guides/kbeauty-eye-vitamin.html',
      guideName: '눈가·피부톤 K뷰티 루틴 가이드',
      steps: function (t) {
        return [
          '미지근한 물로 세안하고 화장수로 결을 정돈해요.',
          t === 'evening'
            ? '비타민C 앰플은 자극을 보고 2~3일에 한 번부터 시작해요.'
            : '비타민C 앰플 2~3방울을 얼굴 전체에 얇게 펴 발라요.',
          t === 'evening'
            ? '수분 크림으로 마무리하고 다음 날 아침 톤을 확인해요.'
            : t === 'lunch'
              ? '점심엔 기름종이로 산뜻하게 정돈하고 보습만 더해요.'
              : '자외선차단제를 손등 한 장만큼 넉넉히. 이게 제일 중요해요.'
        ];
      }
    },
    immune: {
      emoji: '🛡️',
      label: '면역·환절기',
      primary: 'black',
      guide: 'guides/garlic-immunity-guide.html',
      guideName: '마늘·흑마늘 먹는 법 가이드',
      steps: function (t) {
        return [
          '물은 하루 1.5L, 한 번에 많이 말고 나눠서 마셔요.',
          WHEN[t] + ' 흑마늘진액 1포를 물과 함께 천천히.',
          '10분 환기하고 15분 가볍게 걷기. 잠은 7시간 이상.'
        ];
      }
    },
    winter: {
      emoji: '🫚',
      label: '겨울 목·감기',
      primary: 'ginger',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '목이 칼칼할 땐 찬 음료 대신 미지근한 물부터 한 잔 마셔요.',
          WHEN[t] + ' 생강청 한 스푼을 따뜻한 물에 타서 천천히 마셔요.',
          '자기 전 30분은 방을 따뜻하게, 목도 보온하고 물 한 잔을 옆에 두세요.'
        ];
      }
    },
    joint: {
      emoji: '🦵',
      label: '관절·무릎',
      primary: 'joint',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '일어나기 전 누운 자세에서 무릎을 천천히 굽혔다 펴기 10회로 시작해요.',
          WHEN[t] + ' 보스웰리아 1정을 물과 함께 챙겨요.',
          '계단·오르막은 한 번에 두 칸씩 오르지 말고, 30분 걷기 뒤엔 무릎을 펴고 허벅지 힘 주기 10초씩 3회.'
        ];
      }
    },
    mask: {
      emoji: '🧖',
      label: '얼굴 각질·보습',
      primary: 'mask',
      guide: 'guides/kbeauty-eye-vitamin.html',
      guideName: '눈가·피부톤 K뷰티 루틴 가이드',
      steps: function (t) {
        return [
          '세안은 미지근한 물로 1분 안에, 볼은 문지르지 말고 눌러서 물기를 빼요.',
          (t === 'morning' ? '아침엔 ' : t === 'lunch' ? '점심엔 ' : '저녁엔 ') +
            '세라마이드 마스크 팩을 붙이고 10~15분 두었다가 떼어요.',
          '남은 에센스는 볼에 톡톡 두드려 흡수시키고 수분 크림으로 마무리해요.'
        ];
      }
    },
    snack: {
      emoji: '🥜',
      label: '간식·두뇌',
      primary: 'almond',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '간식이 당길 때 과자 대신 견과류 한 봉지를 손 닿는 곳에 두세요.',
          AT[t] + ' 간식은 아몬드 한 봉지(20g)까지만, 물 한 잔과 함께 천천히 씹어 먹어요.',
          '저녁엔 단 간식 대신 따뜻한 물이나 무가당 차로 입가심해요.'
        ];
      }
    },
    hair: {
      emoji: '💆',
      label: '두피 건조·머리 푸석',
      primary: 'hair',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '샴푸 전 미온수로 30초 이상 충분히 헹궈 각질과 먼지를 먼저 풀어요.',
          AT[t] + ' 샴푸는 두피에 거품을 내고 손끝으로 1분간 꼼꼼히 마사지해요.',
          '헹군 뒤 물기를 살짝 짜고, 드라이할 땐 미지근한 바람으로 뿌리부터 말려요.'
        ];
      }
    },
    protein: {
      emoji: '🥚',
      label: '단백질·근력',
      primary: 'egg',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '아침에 물 한 잔을 마시고 5분만 몸을 움직여 근육을 깨워요.',
          AT[t] + ' 삶은 달걀이나 구운 계란 1~2알로 든든한 단백질을 채워요.',
          '점심·저녁엔 두부·생선·콩 같은 단백질 반찬을 한 가지씩 곁들여요.'
        ];
      }
    },
    fruit: {
      emoji: '🍊',
      label: '겨울 면역·비타민C',
      primary: 'tangerine',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '아침에 미지근한 물 한 잔으로 몸을 깨우고, 창문을 10분 열어 환기해요.',
          AT[t] + ' 귤 2~3개를 천천히 씹어 먹고, 물 한 잔과 함께 비타민C를 채워요.',
          '손은 비누로 30초 이상 씻고, 잠은 7시간 이상 자요.'
        ];
      }
    },
    hand: {
      emoji: '🤲',
      label: '손 각질·건조',
      primary: 'hand',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '손 씻고 나면 물기를 가볍게 톡톡 두드려 덜어 내요.',
          AT[t] + ' 핸드크림을 쌀알 반만큼 덜어 손등·손가락 사이·손톱 주변까지 발라요.',
          t === 'evening'
            ? '자기 전 손등에 한 겹 더 얇게 덧발라 아침까지 촉촉하게 유지해요.'
            : '물 일이 많은 날이나 차가운 바깥에 나가기 전에 한 번 더 덧발라요.'
        ];
      }
    },
    spot: {
      emoji: '🩹',
      label: '트러블·뾰루지',
      primary: 'patch',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '트러블 부위는 손으로 짜지 말고 세안 후 물기를 가볍게 닦아 말려요.',
          AT[t] + ' 얇고 투명한 트러블 패치를 한 장 붙여 외부 자극을 막아 줘요.',
          '패치가 하얗게 부풀면 무리 없이 떼어 내고, 진물이 나면 병원에 문의해요.'
        ];
      }
    },
    goguma: {
      emoji: '🍠',
      label: '포만감·식이섬유',
      primary: 'goguma',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '출출한 오후엔 따뜻한 물 한 잔을 먼저 마셔 허기를 가라앉혀요.',
          AT[t] + ' 3번 찌고 3번 구운 군고구마 한 봉지(50g·98kcal)로 식이섬유를 채워요.',
          '간식은 한 봉지로 양을 정해 두고, 자기 전 2시간 전에는 가볍게 줄여요.'
        ];
      }
    },
    cream: {
      emoji: '💦',
      label: '속건조·장벽',
      primary: 'cream',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '세안은 미지근한 물로 1분 안에 끝내고, 물기는 살짝 남겨 둬요.',
          AT[t] + ' 살몬톡스 크림을 쌀알 반만큼 덜어 얼굴 안쪽에서 바깥으로 얇게 펴 발라요.',
          t === 'evening'
            ? '건조한 볼·입가에 한 겹 더 얇게 덧발라 아침까지 보습 장벽을 지켜요.'
            : '낮에 실내가 건조하면 얇게 한 번 더 덧발라 속건조를 막아요.'
        ];
      }
    },
    honey: {
      emoji: '🍯',
      label: '목·기침·꿀물',
      primary: 'honey',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '목이 칼칼할 땐 미지근한 물 한 잔을 먼저 마셔 목을 적셔요.',
          AT[t] + ' 미지근한 물에 야생화꿀 한 스푼을 타서 천천히 한 모금씩 마셔요.',
          '꿀물은 당분이 있으니 하루 한두 잔으로 정하고, 자기 전엔 양치를 꼭 해요.'
        ];
      }
    },
    hairOil: {
      emoji: '✨',
      label: '머리 부스스·정전기',
      primary: 'hairOil',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '샴푸 후 물기를 살짝 짜고, 미지근한 바람으로 뿌리부터 말려요.',
          AT[t] + ' 아르간 헤어 오일 한두 방울을 손바닥에 덜어 모발 끝에 부드럽게 펴 발라요.',
          t === 'evening'
            ? '자기 전 마른 머리 끝에 소량만 더 얹어 윤기와 정전기 방지에 챙겨요.'
            : '외출 전 머리 끝에 한 방울 더 발라 부스스함을 잡아 줘요.'
        ];
      }
    },
    doraji: {
      emoji: '🍐',
      label: '겨울 감기 기운·목',
      primary: 'doraji',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '목이 칼칼하거나 감기 기운이 돌 땐 미지근한 물 한 잔부터 마셔요.',
          AT[t] + ' 도라지배즙 한 포를 상온 또는 따뜻하게 데워 천천히 마셔요.',
          '자기 전 방을 촉촉하게, 기침이 이어지면 무리하지 말고 쉬어요. 도라지배즙은 일반식품이에요.'
        ];
      }
    },
    mist: {
      emoji: '💧',
      label: '난방 건조·얼굴 당김',
      primary: 'mist',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '난방으로 실내가 건조할 땐 물 한 잔을 마시고 가습기나 젖은 수건으로 습도를 챙겨요.',
          AT[t] + ' 얼굴에서 20~30cm 떨어져 미세 안개 미스트를 가볍게 뿌려요.',
          '자기 전 스킨케어 뒤 미스트로 마무리하고, 메이크업 위에는 톡톡 두드려 흡수시켜요.'
        ];
      }
    },
    kongnamul: {
      emoji: '🌱',
      label: '아침 붓기·무거움',
      primary: 'kongnamul',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '아침에 얼굴이 붓고 몸이 무거우면 미지근한 물 한 잔을 먼저 마셔요.',
          AT[t] + ' 콩나물을 충분히 익혀 국물이나 나물로 한 그릇 챙겨요. 아스파라긴·칼륨·비타민C가 들어 있어요.',
          '싱겁게 간하고, 자기 전 물을 많이 마시지 않아 아침 붓기를 줄여요. 콩나물은 일반식품이에요.'
        ];
      }
    },
    cleansing: {
      emoji: '🧼',
      label: '세안 후 당김·뻣뻣',
      primary: 'cleansing',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '겨울엔 세안 후 얼굴이 뻣뻣하게 당길 수 있어요. 미온수로 얼굴을 부드럽게 적셔요.',
          AT[t] + ' 세안 때 쫀쫀한 미세 거품 클렌징폼을 충분히 거품 내 부드럽게 굴린 뒤 미온수로 헹궈요.',
          '세안 뒤 3분 안에 보습 제품으로 마무리하고, 화장품은 사용 전 패치 테스트를 해 보세요.'
        ];
      }
    },
    tofu: {
      emoji: '🌙',
      label: '밤 종아리 쥐·뭉침',
      primary: 'tofu',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '밤에 종아리가 쥐 나서 깰 땐 따뜻한 물로 수분을 보충하고 종아리를 부드럽게 주물러 풀어요.',
          AT[t] + ' 두부 한 모를 부침·찌개로 챙겨요. 칼슘·마그네슘과 식물성 단백질이 들어 있어요.',
          '두부는 유통기한을 확인하고 개봉 후 냉장 보관해 빠르게 드세요. 일반식품이에요.'
        ];
      }
    },
    handwash: {
      emoji: '🧴',
      label: '손 씻고 땅김·손 냄새',
      primary: 'handwash',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '겨울엔 손 씻을 때마다 손이 뻣뻣하게 땅기고 냄새가 신경 쓰일 수 있어요.',
          AT[t] + ' 쫀쫀한 거품에 블랑쉬 향이 나는 퍼퓸 포밍 핸드워시로 부드럽게 씻어요.',
          '씻은 뒤 물기를 가볍게 닦고 핸드크림으로 마무리하면 더 촉촉해요. 화장품은 사용 전 패치 테스트를 해 보세요.'
        ];
      }
    },
    milk: {
      emoji: '🌙',
      label: '잠이 안 올 때·따뜻한 우유',
      primary: 'milk',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '밤에 잠이 잘 안 오면 카페인 음료를 피하고, 불을 은은하게 낮춰 몸을 편안하게 만들어요.',
          AT[t] + ' 따뜻하게 데운 우유 한 잔을 천천히 마셔요. 우유의 트립토판·칼슘과 단백질이 편안한 밤에 도움을 줄 수 있어요.',
          '자기 전 스마트폰은 잠시 내려놓고, 우유는 일반식품이니 유당불내증·알레르기가 있으면 확인 후 드세요.'
        ];
      }
    },
    lip: {
      emoji: '💋',
      label: '입술 각질·건조',
      primary: 'lip',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '겨울엔 입술 각질이 하얗게 일어나고 트기 쉬워요. 물을 자주 마시고 입술은 핥지 않아요.',
          AT[t] + ' 버터처럼 부드럽게 발리는 워터풀 버터 틴트로 입술 안쪽부터 얇게 발라 촉촉하게 마무리해요.',
          '빛과 고온을 피해 보관하고, 화장품은 사용 전 소량으로 패치 테스트를 해 보세요.'
        ];
      }
    }
,
    laver: {
      emoji: '🍙',
      label: '밤 출출할 때·김 한 봉',
      primary: 'laver',
      guide: '',
      guideName: '',
      steps: function (t) {
        return [
          '밤에 출출하면 과자 대신 김 한 봉을 먼저 꺼내 보세요. 한 봉(4g)에 20kcal, 나트륨 105mg이에요.',
          AT[t] + ' 국내산 김에 들기름·참기름을 발라 고소한 재래 도시락김을 밥과 함께 챙겨요. 40봉 낱개 포장이라 도시락 반찬으로도 좋아요.',
          '나트륨이 들어 있으니 하루 1~2봉 적당히 드시고, 일반식품이니 원재료와 영양정보를 확인하세요.'
        ];
      }
    }
  };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function init(root) {
    var base = root.getAttribute('data-base') || '';
    var state = { step: 1, concern: null, time: null, extra: null };

    root.classList.add('rt');
    root.innerHTML =
      '<div class="rt-head">' +
        '<span class="rt-badge" aria-hidden="true">⏱️</span>' +
        '<h3 class="rt-title">1분 몸·피부 루틴 찾기</h3>' +
      '</div>' +
      '<p class="rt-sub">세 번만 누르면 오늘 바로 시작할 루틴과 추천템을 골라 드려요.</p>' +
      '<div class="rt-progress" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="rt-body" aria-live="polite"></div>';

    var body = root.querySelector('.rt-body');
    var bars = root.querySelectorAll('.rt-progress i');

    function option(v, label, emoji, note) {
      return '<button type="button" class="rt-opt" data-v="' + esc(v) + '">' +
        '<span class="rt-emo" aria-hidden="true">' + emoji + '</span>' +
        '<span>' + esc(label) + '</span>' +
        (note ? '<span class="rt-note">' + esc(note) + '</span>' : '<span class="rt-arrow" aria-hidden="true">›</span>') +
      '</button>';
    }

    function stepQuestion(step) {
      if (step === 1) {
        return '<p class="rt-q">요즘 가장 신경 쓰이는 건 뭐예요?</p><div class="rt-opts">' +
          Object.keys(CONCERNS).map(function (k) {
            var c = CONCERNS[k];
            return option(k, c.label, c.emoji);
          }).join('') + '</div>';
      }
      if (step === 2) {
        return '<p class="rt-q">하루 중 챙기기 편한 때는?</p><div class="rt-opts">' +
          TIMES.map(function (t) { return option(t.v, t.label + '에 챙길래요', t.emoji); }).join('') +
          '</div><button type="button" class="rt-back" data-back="1">← 이전</button>';
      }
      return '<p class="rt-q">함께 신경 쓰고 싶은 곳이 있나요?</p><div class="rt-opts">' +
        EXTRAS.map(function (x) { return option(x.v, x.label, x.emoji); }).join('') +
        '</div><button type="button" class="rt-back" data-back="2">← 이전</button>';
    }

    function productCard(key, label) {
      var p = PRODUCTS[key];
      if (!p) return '';
      var buys = p.buys.map(function (b) {
        return '<a class="rt-buy ' + b.c + '" href="' + b.u + '" target="_blank" rel="sponsored noopener">' +
          esc(b.t) + ' <span aria-hidden="true">→</span></a>';
      }).join('');
      return '<div class="rt-card' + (label ? ' pair' : '') + '">' +
        '<img src="' + esc(base + p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<div>' +
          (label ? '<p class="rt-label">' + esc(label) + '</p>' : '') +
          '<p class="rt-name">' + esc(p.name) + '</p>' +
          '<p class="rt-desc">' + esc(p.desc) + '</p>' +
          '<div class="rt-buys">' + buys + '</div>' +
        '</div>' +
      '</div>';
    }

    function result() {
      var c = CONCERNS[state.concern];
      var t = state.time;
      var steps = c.steps(t).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
      var pairKey = state.extra && state.extra !== state.concern ? CONCERNS[state.extra].primary : null;

      body.innerHTML = '<div class="rt-result rt-fade">' +
        '<span class="rt-res-kicker">루틴 완성 · ' + AT[t] + ' 3분</span>' +
        '<h4 class="rt-res-title">' + c.emoji + ' ' + esc(c.label) + ', ' + AT[t] + ' 3분 루틴</h4>' +
        '<p class="rt-res-sub">' + AT[t] + '에 챙기면 잊지 않아요. 딱 2주만 해 보세요.</p>' +
        '<ol class="rt-steps">' + steps + '</ol>' +
        '<div class="rt-pick">' + productCard(c.primary, '') +
          (pairKey ? productCard(pairKey, '함께 챙기면 좋은 짝') : '') +
        '</div>' +
        (c.guide ? '<a class="rt-guide" href="' + esc(base + c.guide) + '">' +
          '<span>이 루틴, <b>' + esc(c.guideName) + '</b>에서 더 자세히</span>' +
          '<span aria-hidden="true">→</span>' +
        '</a>' : '') +
        '<button type="button" class="rt-again" data-again="1">다른 고민으로 다시 고르기</button>' +
        '<p class="rt-disc">건강기능식품·화장품은 질병의 진단·치료·예방을 위한 의약품이 아닙니다. 제품 표시사항과 사용법을 확인하고, 질환이 있거나 약을 먹는 중이면 의사와 상담하세요. 토스쇼핑 쉐어링크·쿠팡 파트너스 활동으로 일정액의 수수료를 받을 수 있습니다.</p>' +
      '</div>';

      bars.forEach(function (b, i) { b.classList.add('on'); if (i >= 3) b.classList.remove('on'); });
      var again = body.querySelector('[data-again]');
      if (again) again.focus({ preventScroll: true });
    }

    function render() {
      if (state.step === 4) { result(); return; }
      body.innerHTML = '<div class="rt-q-wrap rt-fade">' + stepQuestion(state.step) + '</div>';
      bars.forEach(function (b, i) { b.classList.toggle('on', i < state.step); });
      var first = body.querySelector('.rt-opt');
      if (first) first.focus({ preventScroll: true });
    }

    body.addEventListener('click', function (e) {
      var opt = e.target.closest('.rt-opt');
      if (opt) {
        var v = opt.getAttribute('data-v');
        if (state.step === 1) { state.concern = v; state.step = 2; }
        else if (state.step === 2) { state.time = v; state.step = 3; }
        else { state.extra = v; state.step = 4; }
        render();
        return;
      }
      var back = e.target.closest('[data-back]');
      if (back) { state.step = Number(back.getAttribute('data-back')); render(); return; }
      if (e.target.closest('[data-again]')) {
        state = { step: 1, concern: null, time: null, extra: null };
        render();
      }
    });

    render();
  }

  var nodes = document.querySelectorAll('[data-routine-finder]');
  for (var i = 0; i < nodes.length; i++) init(nodes[i]);
})();
