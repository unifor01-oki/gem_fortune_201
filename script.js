// 보석 데이터
const gemstoneData = [
  {
    id: 'diamond',
    name: '다이아몬드',
    meaning: '영원한 사랑, 순수, 불변',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
  },
  {
    id: 'ruby',
    name: '루비',
    meaning: '열정, 용기, 사랑',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop',
  },
  {
    id: 'sapphire',
    name: '사파이어',
    meaning: '진실, 지혜, 성실',
    image: 'https://images.unsplash.com/photo-1602751584552-89ba3f1b3c1a?w=400&h=400&fit=crop',
  },
  {
    id: 'emerald',
    name: '에메랄드',
    meaning: '행복, 희망, 치유',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
  },
  {
    id: 'amethyst',
    name: '자수정',
    meaning: '평화, 성실, 지혜',
    image: 'https://images.unsplash.com/photo-1602751584552-89ba3f1b3c1a?w=400&h=400&fit=crop',
  },
  {
    id: 'topaz',
    name: '토파즈',
    meaning: '건강, 희망, 우정',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop',
  },
  {
    id: 'opal',
    name: '오팔',
    meaning: '희망, 순결, 행운',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
  },
  {
    id: 'garnet',
    name: '가넷',
    meaning: '진실, 우정, 충성',
    image: 'https://images.unsplash.com/photo-1602751584552-89ba3f1b3c1a?w=400&h=400&fit=crop',
  },
  {
    id: 'pearl',
    name: '진주',
    meaning: '순결, 건강, 부귀',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop',
  },
  {
    id: 'aquamarine',
    name: '아쿠아마린',
    meaning: '용기, 침착, 총명',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
  },
  {
    id: 'citrine',
    name: '시트린',
    meaning: '풍요, 성공, 자신감',
    image: 'https://images.unsplash.com/photo-1602751584552-89ba3f1b3c1a?w=400&h=400&fit=crop',
  },
  {
    id: 'rose_quartz',
    name: '로즈 쿼츠',
    meaning: '사랑, 치유, 평화',
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop',
  },
];

// 운세 데이터 (더 길고 상세한 메시지)
const fortuneData = {
  daily: [
    '오늘은 예기치 못한 행운이 찾아옵니다. 평소에 생각하지 못했던 좋은 기회가 나타날 수 있으니 주변을 둘러보세요. 작은 변화에도 주의를 기울이면 큰 기회로 이어질 수 있습니다. 긍정적인 마음가짐을 유지하고 주변 사람들과의 소통을 활발히 하면 더욱 좋은 결과를 얻을 수 있을 것입니다.',
    '새로운 인연을 만날 수 있는 날입니다. 오늘 하루 동안 평소보다 조금 더 적극적으로 행동하면 뜻밖의 좋은 만남이 기다리고 있을 수 있습니다. 새로운 사람과의 대화에서 서로의 가치관과 관심사를 나누다 보면 깊은 유대감을 형성할 수 있는 기회가 생길 것입니다.',
    '작은 실수가 있더라도 긍정적으로 생각하세요. 완벽함을 추구하기보다는 과정에서 배우는 자세가 중요합니다. 실수는 성장의 기회이며, 이를 통해 더 나은 방향을 찾을 수 있습니다. 주변 사람들의 조언을 듣고 개선해 나가면 더욱 발전할 수 있을 것입니다.',
    '집중력이 높아져 학업 성과가 좋습니다. 오늘은 특히 새로운 지식을 습득하거나 복잡한 문제를 해결하는 데 유리한 날입니다. 계획을 세우고 차근차근 실행해 나가면 목표를 달성할 수 있을 것입니다. 공부한 내용을 정리하고 복습하면 더욱 효과적입니다.',
    '긍정적인 에너지가 넘치는 하루입니다. 오늘은 주변 사람들에게 따뜻한 미소와 격려의 말을 전하면 좋은 분위기가 형성될 것입니다. 자신의 긍정적인 에너지를 주변에 나누어주면 그것이 다시 돌아와 더 큰 행복을 가져다 줄 것입니다.',
    '오늘은 창의적인 아이디어가 떠오르는 날입니다. 평소에 생각하지 못했던 새로운 관점에서 문제를 바라보면 놀라운 해결책을 찾을 수 있습니다. 아이디어를 메모하고 구체화해 나가면 실현 가능한 계획으로 발전시킬 수 있을 것입니다.',
    '소중한 사람들과의 시간이 특별하게 느껴집니다. 가족이나 친구들과 함께 보내는 시간이 평소보다 더 의미 있게 다가올 것입니다. 서로의 이야기를 나누고 공감하는 시간을 갖으면 관계가 더욱 깊어질 수 있습니다.',
  ],
  weekly: [
    '이번 주는 계획한 일을 꾸준히 밀고 나가세요. 처음에는 작은 성과처럼 보일 수 있지만, 일주일 동안 꾸준히 노력하면 눈에 띄는 변화를 경험할 수 있습니다. 매일 조금씩이라도 목표를 향해 나아가면 주말에는 만족스러운 결과를 얻을 수 있을 것입니다.',
    '재정적인 흐름이 원활해지는 시기입니다. 이번 주는 돈과 관련된 좋은 소식이 있을 수 있으며, 불필요한 지출을 줄이고 계획적인 소비를 하면 더욱 안정적인 재정 상태를 유지할 수 있습니다. 작은 저축이라도 시작하면 장기적으로 큰 도움이 될 것입니다.',
    '가까운 친구와의 관계가 더욱 깊어집니다. 이번 주는 오랜 친구와의 만남이나 새로운 사람과의 만남을 통해 인간관계가 풍성해질 수 있습니다. 서로의 고민을 나누고 위로하며 함께 성장하는 시간을 갖으면 더욱 소중한 관계를 만들어갈 수 있을 것입니다.',
    '새로운 기회가 찾아오니 망설이지 마세요. 이번 주는 평소에 관심 있었던 분야에서 좋은 기회가 생길 수 있습니다. 두려움보다는 도전의 마음으로 한 걸음 나아가면 예상치 못한 좋은 결과를 얻을 수 있을 것입니다.',
    '이번 주는 건강 관리에 특히 신경 쓰세요. 무리한 일정으로 인해 몸이 지칠 수 있으니 충분한 휴식과 규칙적인 생활 패턴을 유지하는 것이 중요합니다. 가벼운 운동이나 스트레칭을 통해 몸의 균형을 맞추면 더욱 활기찬 한 주를 보낼 수 있을 것입니다.',
    '직장이나 학교에서 인정받을 수 있는 기회가 생깁니다. 이번 주는 자신의 능력을 발휘할 수 있는 좋은 기회가 찾아올 것입니다. 자신감을 가지고 임하면 주변 사람들의 인정을 받을 수 있으며, 이를 통해 더 큰 기회로 이어질 수 있을 것입니다.',
  ],
  monthly: [
    '이달은 새로운 도전을 하기에 완벽한 시기입니다. 한 달 동안 새로운 목표를 세우고 도전해보세요. 처음에는 어려워 보일 수 있지만, 한 걸음씩 나아가다 보면 생각보다 빠르게 적응하고 성장할 수 있습니다. 실패를 두려워하지 말고 경험을 통해 배워나가면 더욱 성숙해질 수 있을 것입니다.',
    '인간관계에서 중요한 전환점을 맞이할 수 있습니다. 이번 달은 기존의 관계가 더 깊어지거나 새로운 의미 있는 인연을 만날 수 있는 시기입니다. 서로를 이해하고 존중하는 마음으로 소통하면 더욱 건강하고 지속 가능한 관계를 만들어갈 수 있을 것입니다.',
    '큰 성과를 거두어 보상을 받게 됩니다. 지금까지의 노력이 결실을 맺는 달이 될 것입니다. 한 달 동안 꾸준히 노력한 결과가 드러나며, 주변 사람들로부터 인정받을 수 있습니다. 성과에 만족하지 말고 다음 목표를 향해 계속 나아가면 더 큰 성취를 이룰 수 있을 것입니다.',
    '건강에 조금 더 신경 써야 할 때입니다. 이번 달은 바쁜 일정으로 인해 몸의 균형이 깨질 수 있으니 규칙적인 생활과 충분한 휴식이 필요합니다. 건강 검진을 받거나 운동 습관을 만들어 몸의 상태를 점검하고 관리하는 것이 좋습니다.',
    '이번 달은 여행이나 새로운 경험을 통해 성장할 수 있습니다. 새로운 환경에서 다양한 사람들을 만나고 경험을 쌓으면 시야가 넓어지고 인생에 대한 깨달음을 얻을 수 있습니다. 작은 변화라도 시도해보면 예상치 못한 즐거움과 배움을 얻을 수 있을 것입니다.',
    '장기적인 목표를 향해 한 걸음 더 나아갈 수 있는 달입니다. 이번 달은 큰 변화보다는 작은 실천을 통해 목표에 다가가는 시기입니다. 매일 조금씩이라도 목표를 향해 노력하면 한 달 후에는 눈에 띄는 발전을 확인할 수 있을 것입니다.',
  ],
  life_child: [
    '호기심 많고 밝은 아이로 자라나며, 예술적 재능을 보입니다. 이 시기에는 다양한 경험을 통해 자신의 재능을 발견하고 발전시킬 수 있는 좋은 기회입니다. 부모와 선생님의 격려와 지도 아래에서 자신만의 특별한 재능을 키워나가면 미래에 큰 자산이 될 것입니다. 창의적인 활동과 예술적 감성을 키우는 것이 중요합니다.',
    '친구들과의 우정이 깊어지고, 학습 능력이 뛰어난 시기입니다. 이 시기에는 사회성을 기르고 협동심을 배우는 것이 중요합니다. 좋은 친구들과 함께 성장하며 서로를 도와가면서 배우는 과정에서 진정한 우정을 경험할 수 있습니다. 학습에 대한 호기심과 열정을 유지하면 학업 성취도 높아질 것입니다.',
    '상상력이 풍부하여 창의적인 활동에서 두각을 나타냅니다. 이 시기에는 상상력을 자유롭게 펼칠 수 있는 환경이 중요합니다. 다양한 창의 활동을 통해 자신만의 독특한 아이디어를 표현하고 발전시켜 나가면 미래에 큰 성과를 이룰 수 있을 것입니다. 꿈을 키우고 실현하기 위한 기초를 다지는 시기입니다.',
  ],
  life_teen: [
    '열정과 꿈을 향해 나아가는 시기이며, 좋은 친구들을 만납니다. 청소년기는 자신의 정체성을 찾고 미래를 설계하는 중요한 시기입니다. 다양한 경험을 통해 자신의 관심사와 재능을 발견하고, 같은 꿈을 가진 친구들과 함께 성장해 나가면 더욱 풍성한 청소년기를 보낼 수 있을 것입니다. 도전을 두려워하지 말고 자신의 길을 찾아 나아가세요.',
    '새로운 도전을 두려워하지 않고, 자신의 길을 찾아갑니다. 이 시기에는 실패를 두려워하지 말고 다양한 경험을 쌓는 것이 중요합니다. 실패는 성장의 밑거름이 되며, 이를 통해 자신만의 길을 찾아갈 수 있습니다. 주변의 조언을 듣되, 최종 결정은 자신의 판단에 따라 내리는 것이 중요합니다.',
    '학업과 취미 활동에서 균형을 이루며 성장합니다. 청소년기는 학업에 집중하면서도 자신만의 취미와 관심사를 키워나가는 것이 중요합니다. 균형 잡힌 생활을 통해 스트레스를 관리하고, 다양한 활동을 통해 자신의 잠재력을 발견할 수 있습니다. 시간 관리와 우선순위 설정을 배우는 것이 이 시기의 중요한 과제입니다.',
  ],
  life_mid: [
    '안정과 성숙함 속에서 새로운 기회를 발견하고 경력을 쌓습니다. 중년기는 지금까지의 경험과 지식을 바탕으로 새로운 도전을 할 수 있는 시기입니다. 안정적인 기반 위에서 자신의 전문성을 더욱 발전시키고, 리더십을 발휘할 수 있는 기회를 만들어 나가면 더 큰 성취를 이룰 수 있을 것입니다. 가족과의 균형도 중요하게 생각하세요.',
    '가족과의 관계가 더욱 깊어지며, 지혜로운 선택을 할 수 있습니다. 이 시기에는 가족과의 소중한 시간을 보내고 서로를 이해하는 것이 중요합니다. 지금까지의 경험을 바탕으로 후배들에게 조언을 주고, 가족의 미래를 위해 현명한 결정을 내릴 수 있는 시기입니다. 건강과 가족의 행복을 최우선으로 생각하세요.',
    '경험을 바탕으로 한 리더십이 발휘되는 시기입니다. 중년기는 조직이나 커뮤니티에서 리더 역할을 할 수 있는 시기입니다. 지금까지 쌓아온 경험과 지식을 바탕으로 다른 사람들을 이끌고, 함께 성장할 수 있는 기회를 만들어 나가면 더욱 의미 있는 인생을 살 수 있을 것입니다. 후배 양성과 지식 공유에 힘쓰세요.',
  ],
  life_senior: [
    '지혜와 경험을 바탕으로 평온함과 존경을 누립니다. 노년기는 인생의 지혜를 바탕으로 평온하고 여유로운 삶을 살 수 있는 시기입니다. 지금까지의 경험을 통해 얻은 지혜를 후배들과 나누고, 가족과 함께 소중한 시간을 보내면 더욱 행복한 노년을 보낼 수 있을 것입니다. 건강을 유지하고 정신적 평화를 찾는 것이 중요합니다.',
    '후배들에게 가르침을 주며, 인생의 여유를 즐깁니다. 이 시기에는 자신의 경험과 지식을 후배들에게 전수하는 것이 큰 의미가 있습니다. 가르침을 통해 자신의 인생을 되돌아보고, 새로운 의미를 발견할 수 있습니다. 취미 활동이나 여행을 통해 인생의 여유를 즐기며, 가족과 함께 보내는 시간을 소중히 여기세요.',
    '가족과의 소중한 시간을 보내며, 내면의 평화를 찾습니다. 노년기는 가족과 함께 보내는 시간이 가장 소중한 시기입니다. 자녀들과 손자녀들과의 시간을 통해 인생의 의미를 되새기고, 내면의 평화를 찾아 나아가면 더욱 행복한 노년을 보낼 수 있을 것입니다. 건강한 생활 습관을 유지하고 정신적 안정을 추구하세요.',
  ],
};

// 운세 타입에 대한 한국어 라벨
const fortuneTypeLabels = {
  daily: '오늘의 운세',
  weekly: '다음 주 운세',
  monthly: '월별 운세',
  life_child: '소년기 운세',
  life_teen: '청소년기 운세',
  life_mid: '중년기 운세',
  life_senior: '노년기 운세',
  personalized: '나만의 보석 운세',
};

// 질문 데이터 (15개)
const questions = [
  {
    id: 1,
    text: '주말에 가장 선호하는 활동은?',
    options: [
      { text: '집에서 휴식하며 영화 감상', gem: 'pearl' },
      { text: '친구들과 카페나 맛집 탐방', gem: 'ruby' },
      { text: '자연 속에서 산책이나 운동', gem: 'emerald' },
      { text: '새로운 취미나 공부 시작', gem: 'sapphire' },
    ],
  },
  {
    id: 2,
    text: '스트레스를 받을 때 가장 먼저 하는 것은?',
    options: [
      { text: '혼자 조용히 시간 보내기', gem: 'amethyst' },
      { text: '가까운 사람에게 이야기하기', gem: 'rose_quartz' },
      { text: '운동이나 활동으로 해소하기', gem: 'garnet' },
      { text: '계획을 세우고 문제 해결하기', gem: 'diamond' },
    ],
  },
  {
    id: 3,
    text: '가장 중요하게 생각하는 가치는?',
    options: [
      { text: '평화와 안정', gem: 'pearl' },
      { text: '열정과 도전', gem: 'ruby' },
      { text: '성장과 변화', gem: 'emerald' },
      { text: '진실과 지혜', gem: 'sapphire' },
    ],
  },
  {
    id: 4,
    text: '새로운 사람을 만날 때 가장 먼저 느끼는 것은?',
    options: [
      { text: '조심스러움과 경계심', gem: 'topaz' },
      { text: '호기심과 기대감', gem: 'citrine' },
      { text: '편안함과 친근함', gem: 'aquamarine' },
      { text: '관찰과 분석', gem: 'diamond' },
    ],
  },
  {
    id: 5,
    text: '선호하는 색상은?',
    options: [
      { text: '차분한 파란색, 보라색', gem: 'sapphire' },
      { text: '따뜻한 빨간색, 주황색', gem: 'ruby' },
      { text: '자연스러운 초록색', gem: 'emerald' },
      { text: '부드러운 핑크, 화이트', gem: 'rose_quartz' },
    ],
  },
  {
    id: 6,
    text: '결정을 내릴 때 가장 중요하게 고려하는 것은?',
    options: [
      { text: '감정과 직감', gem: 'rose_quartz' },
      { text: '논리와 분석', gem: 'diamond' },
      { text: '경험과 지혜', gem: 'amethyst' },
      { text: '열정과 목표', gem: 'ruby' },
    ],
  },
  {
    id: 7,
    text: '이상적인 하루의 분위기는?',
    options: [
      { text: '평온하고 조용한 하루', gem: 'pearl' },
      { text: '에너지 넘치고 활기찬 하루', gem: 'citrine' },
      { text: '창의적이고 영감받는 하루', gem: 'opal' },
      { text: '생산적이고 목표 달성하는 하루', gem: 'diamond' },
    ],
  },
  {
    id: 8,
    text: '인생에서 가장 원하는 것은?',
    options: [
      { text: '안정과 평화', gem: 'pearl' },
      { text: '성공과 성취', gem: 'citrine' },
      { text: '사랑과 관계', gem: 'rose_quartz' },
      { text: '성장과 배움', gem: 'sapphire' },
    ],
  },
  {
    id: 9,
    text: '어려운 상황에 처했을 때의 태도는?',
    options: [
      { text: '침착하게 상황을 분석', gem: 'aquamarine' },
      { text: '적극적으로 도전하며 해결', gem: 'garnet' },
      { text: '주변의 도움을 구함', gem: 'topaz' },
      { text: '시간을 두고 천천히 해결', gem: 'amethyst' },
    ],
  },
  {
    id: 10,
    text: '가장 좋아하는 계절은?',
    options: [
      { text: '봄 - 새로운 시작의 계절', gem: 'emerald' },
      { text: '여름 - 열정과 활동의 계절', gem: 'ruby' },
      { text: '가을 - 성숙과 지혜의 계절', gem: 'amethyst' },
      { text: '겨울 - 평온과 휴식의 계절', gem: 'sapphire' },
    ],
  },
  {
    id: 11,
    text: '소통 방식을 선택한다면?',
    options: [
      { text: '직접적이고 명확한 소통', gem: 'diamond' },
      { text: '따뜻하고 공감적인 소통', gem: 'rose_quartz' },
      { text: '에너지 넘치는 활발한 소통', gem: 'citrine' },
      { text: '신중하고 깊이 있는 소통', gem: 'sapphire' },
    ],
  },
  {
    id: 12,
    text: '여행을 떠난다면 선호하는 곳은?',
    options: [
      { text: '조용한 해변이나 자연 속', gem: 'aquamarine' },
      { text: '활기찬 도시와 문화 유적지', gem: 'ruby' },
      { text: '산과 숲이 있는 자연', gem: 'emerald' },
      { text: '역사와 예술이 있는 곳', gem: 'amethyst' },
    ],
  },
  {
    id: 13,
    text: '가장 큰 동기부여 요소는?',
    options: [
      { text: '성공과 인정', gem: 'citrine' },
      { text: '사랑과 관계', gem: 'rose_quartz' },
      { text: '성장과 배움', gem: 'sapphire' },
      { text: '평화와 행복', gem: 'pearl' },
    ],
  },
  {
    id: 14,
    text: '선호하는 음악 스타일은?',
    options: [
      { text: '차분하고 감성적인 음악', gem: 'amethyst' },
      { text: '에너지 넘치는 댄스 음악', gem: 'ruby' },
      { text: '자연스럽고 편안한 음악', gem: 'emerald' },
      { text: '클래식이나 재즈', gem: 'sapphire' },
    ],
  },
  {
    id: 15,
    text: '10년 후 자신의 모습은?',
    options: [
      { text: '안정되고 평온한 삶', gem: 'pearl' },
      { text: '성공하고 인정받는 삶', gem: 'diamond' },
      { text: '열정적으로 도전하는 삶', gem: 'ruby' },
      { text: '지혜롭고 성숙한 삶', gem: 'sapphire' },
    ],
  },
];

// DOM 요소 참조
let resultContainer;
let fortuneTypeElement;
let gemImageElement;
let gemNameElement;
let gemMeaningElement;
let fortuneTextElement;
let fortuneButtons;
let questionContainer;
let questionTextElement;
let answerOptionsElement;
let currentQuestionIndex = 0;
let answers = [];
let selectedGem = null;
let quizSection;
let fortuneSection;
let quizStart;

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', () => {
  // DOM 요소 가져오기
  resultContainer = document.getElementById('result-container');
  fortuneTypeElement = document.getElementById('fortune-type');
  gemImageElement = document.getElementById('gem-image');
  gemNameElement = document.getElementById('gem-name');
  gemMeaningElement = document.getElementById('gem-meaning');
  fortuneTextElement = document.getElementById('fortune-text');
  fortuneButtons = []; // 나중에 fortuneSection 내에서 찾음
  questionContainer = document.getElementById('question-container');
  questionTextElement = document.getElementById('question-text');
  answerOptionsElement = document.getElementById('answer-options');
  quizSection = document.getElementById('quiz-section');
  fortuneSection = document.getElementById('fortune-section');
  quizStart = document.getElementById('quiz-start');

  // 보석 찾기 시작 버튼 이벤트
  document.getElementById('start-quiz-btn').addEventListener('click', startPersonalizedQuiz);

  // 배포 URL 설정
  const deployUrlElement = document.getElementById('deploy-url');
  deployUrlElement.textContent = window.location.href;
  deployUrlElement.style.cursor = 'pointer';
  deployUrlElement.addEventListener('click', () => copyToClipboard(window.location.href, '배포 주소'));

  // 이벤트 위임을 사용하여 버튼 클릭 이벤트 처리
  if (fortuneSection) {
    const fortuneNav = fortuneSection.querySelector('nav');
    if (fortuneNav) {
      fortuneNav.addEventListener('click', (e) => {
        if (e.target.classList.contains('fortune-btn')) {
          const type = e.target.getAttribute('data-type');
          if (type) {
            // 나만의 보석 찾기를 먼저 완료해야 운세를 볼 수 있음
            if (selectedGem) {
              showFortune(type);
              updateActiveButton(e.target);
            } else {
              // 보석을 찾지 않았다면 먼저 퀴즈를 시작
              alert('먼저 "나만의 보석 찾기"를 완료해주세요!');
              startPersonalizedQuiz();
            }
          }
        }
      });
    }
  }

  // 공유 버튼 이벤트
  document.getElementById('copy-result-btn').addEventListener('click', copyResult);
  document.getElementById('share-link-btn').addEventListener('click', shareLink);
  document.getElementById('copy-url-btn').addEventListener('click', () => copyToClipboard(window.location.href, '주소'));

  // URL 파라미터로 결과 공유 처리
  handleSharedResult();

  // 페이지 로드 시 공유 링크가 아닌 경우, 나만의 보석 찾기 안내
  if (!window.location.search.includes('share=')) {
    // 초기에는 보석 찾기 섹션만 표시
    quizSection.classList.remove('hidden');
    fortuneSection.classList.add('hidden');
    questionContainer.classList.add('hidden');
    resultContainer.classList.add('hidden');
  }
});

// 운세 표시 함수 (나만의 보석 찾기 결과를 기반으로)
function showFortune(type) {
  // selectedGem이 없으면 작동하지 않음
  if (!selectedGem) {
    alert('먼저 "나만의 보석 찾기"를 완료해주세요!');
    startPersonalizedQuiz();
    return;
  }

  // 해당 타입의 운세 배열에서 랜덤 선택
  const fortunes = fortuneData[type];
  if (!fortunes || fortunes.length === 0) {
    console.error(`운세 데이터가 없습니다: ${type}`);
    return;
  }
  const randomFortune =
    fortunes[Math.floor(Math.random() * fortunes.length)];

  // 선택된 보석을 기반으로 운세 표시
  fortuneTypeElement.textContent = fortuneTypeLabels[type] || type;
  gemImageElement.src = selectedGem.image;
  gemImageElement.alt = `${selectedGem.name} 이미지`;
  gemNameElement.textContent = selectedGem.name;
  gemMeaningElement.textContent = selectedGem.meaning;
  fortuneTextElement.textContent = randomFortune;

  // 결과 컨테이너 표시 (애니메이션)
  resultContainer.classList.remove('hidden');
  questionContainer.classList.add('hidden');
  
  // 이미지 로드 오류 처리
  gemImageElement.onerror = function() {
    this.src = 'https://via.placeholder.com/400/8B7EC8/E0DFFF?text=' + encodeURIComponent(selectedGem.name);
  };
}

// 활성 버튼 업데이트
function updateActiveButton(activeButton) {
  if (fortuneSection) {
    const allButtons = fortuneSection.querySelectorAll('.fortune-btn');
    allButtons.forEach((btn) => {
      btn.classList.remove('active');
    });
    activeButton.classList.add('active');
  }
}

// 개인화된 퀴즈 시작
function startPersonalizedQuiz() {
  currentQuestionIndex = 0;
  answers = [];
  quizStart.classList.add('hidden');
  questionContainer.classList.remove('hidden');
  showQuestion(0);
}

// 질문 표시
function showQuestion(index) {
  if (index >= questions.length) {
    calculateResult();
    return;
  }

  const question = questions[index];
  questionTextElement.textContent = question.text;
  answerOptionsElement.innerHTML = '';

  question.options.forEach((option, optionIndex) => {
    const optionElement = document.createElement('button');
    optionElement.className = 'answer-option';
    optionElement.textContent = option.text;
    optionElement.dataset.gem = option.gem;
    optionElement.addEventListener('click', () => selectAnswer(optionElement, option.gem, index));
    answerOptionsElement.appendChild(optionElement);
  });

  // 진행률 업데이트
  const progress = ((index + 1) / questions.length) * 100;
  document.getElementById('progress-fill').style.width = `${progress}%`;
  document.getElementById('current-question').textContent = index + 1;
}

// 답변 선택 (자동으로 다음 질문으로 이동)
function selectAnswer(optionElement, gem, questionIndex) {
  // 모든 옵션에서 selected 클래스 제거
  document.querySelectorAll('.answer-option').forEach((opt) => {
    opt.classList.remove('selected');
  });

  // 선택된 옵션에 selected 클래스 추가
  optionElement.classList.add('selected');

  // 현재 질문의 답변 저장
  answers[questionIndex] = gem;

  // 짧은 딜레이 후 자동으로 다음 질문으로 이동
  setTimeout(() => {
    currentQuestionIndex = questionIndex + 1;
    showQuestion(currentQuestionIndex);
  }, 300); // 0.3초 후 자동 이동
}

// 결과 계산
function calculateResult() {
  // 각 보석별 점수 계산
  const gemScores = {};
  answers.forEach((gem) => {
    gemScores[gem] = (gemScores[gem] || 0) + 1;
  });

  // 가장 높은 점수를 받은 보석 찾기
  let maxScore = 0;
  let selectedGemId = 'diamond'; // 기본값

  Object.keys(gemScores).forEach((gem) => {
    if (gemScores[gem] > maxScore) {
      maxScore = gemScores[gem];
      selectedGemId = gem;
    }
  });

  // 동점인 경우 랜덤 선택
  const topGems = Object.keys(gemScores).filter(
    (gem) => gemScores[gem] === maxScore,
  );
  selectedGemId = topGems[Math.floor(Math.random() * topGems.length)];

  selectedGem = gemstoneData.find((gem) => gem.id === selectedGemId);

  // 개인화된 운세 메시지 생성
  const personalizedMessages = [
    `당신의 선택을 통해 ${selectedGem.name}이 당신의 운명을 빛내줄 것입니다.`,
    `${selectedGem.name}의 에너지가 당신의 삶에 긍정적인 변화를 가져다 줄 것입니다.`,
    `당신의 성향과 ${selectedGem.name}의 특성이 완벽하게 어울립니다.`,
    `${selectedGem.name}은 당신의 내면을 반영하며, 앞으로의 여정을 안내해줄 것입니다.`,
  ];

  const randomMessage =
    personalizedMessages[
      Math.floor(Math.random() * personalizedMessages.length)
    ];

  // 결과 표시
  showPersonalizedResult(selectedGem, randomMessage);
}

// 개인화된 결과 표시
function showPersonalizedResult(gem, message) {
  // 보석 찾기 완료 후 운세 섹션으로 전환
  quizSection.classList.add('hidden');
  fortuneSection.classList.remove('hidden');
  questionContainer.classList.add('hidden');
  resultContainer.classList.remove('hidden');

  // 기본적으로 "오늘의 운세" 표시
  fortuneTypeElement.textContent = '오늘의 운세';
  gemImageElement.src = gem.image;
  gemImageElement.alt = `${gem.name} 이미지`;
  gemNameElement.textContent = gem.name;
  gemMeaningElement.textContent = gem.meaning;
  
  // 오늘의 운세 메시지 표시
  const dailyFortunes = fortuneData.daily;
  const dailyFortune = dailyFortunes[Math.floor(Math.random() * dailyFortunes.length)];
  fortuneTextElement.textContent = `${message}\n\n${dailyFortune}`;

  gemImageElement.onerror = function() {
    this.src =
      'https://via.placeholder.com/400/8B7EC8/E0DFFF?text=' +
      encodeURIComponent(gem.name);
  };

  // URL에 결과 정보 추가 (공유 링크 생성용)
  const shareData = {
    gem: gem.id,
    type: 'personalized',
  };
  const shareUrl = `${window.location.origin}${window.location.pathname}?share=${encodeURIComponent(JSON.stringify(shareData))}`;
  window.history.replaceState({}, '', shareUrl);

  // "오늘의 운세" 버튼 활성화
  const dailyBtn = fortuneSection.querySelector('[data-type="daily"]');
  if (dailyBtn) {
    updateActiveButton(dailyBtn);
  }
}

// 결과 복사
function copyResult() {
  if (!selectedGem) {
    showCopyFeedback('복사할 결과가 없습니다.');
    return;
  }

  const resultText = `✨ ${fortuneTypeElement.textContent} ✨

보석: ${selectedGem.name}
의미: ${selectedGem.meaning}
운세: ${fortuneTextElement.textContent}

${window.location.href}`;

  copyToClipboard(resultText, '결과');
}

// 링크 공유
function shareLink() {
  const shareData = {
    gem: selectedGem.id,
    type: 'personalized',
  };
  const shareUrl = `${window.location.origin}${window.location.pathname}?share=${encodeURIComponent(JSON.stringify(shareData))}`;
  copyToClipboard(shareUrl, '공유 링크');
}

// 클립보드에 복사
function copyToClipboard(text, type) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showCopyFeedback(`${type}가 복사되었습니다!`);
    });
  } else {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showCopyFeedback(`${type}가 복사되었습니다!`);
    } catch (err) {
      showCopyFeedback('복사에 실패했습니다.');
    }
    document.body.removeChild(textArea);
  }
}

// 복사 피드백 표시
function showCopyFeedback(message) {
  const feedback = document.getElementById('copy-feedback');
  feedback.textContent = message;
  feedback.classList.remove('hidden');
  setTimeout(() => {
    feedback.classList.add('hidden');
  }, 2000);
}

// 공유된 결과 처리
function handleSharedResult() {
  const urlParams = new URLSearchParams(window.location.search);
  const shareParam = urlParams.get('share');

  if (shareParam) {
    try {
      const shareData = JSON.parse(decodeURIComponent(shareParam));
      if (shareData.type === 'personalized' && shareData.gem) {
        const sharedGem = gemstoneData.find((gem) => gem.id === shareData.gem);
        if (sharedGem) {
          const personalizedMessages = [
            `당신의 선택을 통해 ${sharedGem.name}이 당신의 운명을 빛내줄 것입니다.`,
            `${sharedGem.name}의 에너지가 당신의 삶에 긍정적인 변화를 가져다 줄 것입니다.`,
            `당신의 성향과 ${sharedGem.name}의 특성이 완벽하게 어울립니다.`,
            `${sharedGem.name}은 당신의 내면을 반영하며, 앞으로의 여정을 안내해줄 것입니다.`,
          ];
          const randomMessage =
            personalizedMessages[
              Math.floor(Math.random() * personalizedMessages.length)
            ];
          selectedGem = sharedGem;
          showPersonalizedResult(sharedGem, randomMessage);
        }
      }
    } catch (e) {
      console.error('공유 링크 파싱 오류:', e);
    }
  }
}

