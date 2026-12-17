const quiz = {
  title: '14주차 - Azure AI 서비스',
  questions: [
    {
      question: '다음 중 Azure에서 제공하는 AI 서비스와 주요 기능이 올바르게 연결되지 않은 것은?',
      correct_answer: 'Azure AI Translator – 텍스트 감정 분석 및 키워드 추출',
      options: [
        'Azure AI Speech – 음성 인식 및 텍스트 음성 변환',
        'Azure AI Vision – 이미지 및 비디오 분석, 객체 감지, OCR',
        'Azure AI Translator – 텍스트 감정 분석 및 키워드 추출',
        'Azure AI Document Intelligence – 문서에서 텍스트 및 구조 추출',
      ],
      explanation:
        'Azure AI Translator는 100개 이상의 언어 텍스트 번역과 실시간 음성 번역을 제공하며, 감정 분석과 키워드 추출은 Azure AI Language의 기능이다.',
    },
    {
      question: '다음 중 Azure AI Language에서 제공하는 주요 기능으로 가장 적절한 것은?',
      correct_answer: '텍스트의 감정 분석, 키워드 추출 및 언어 감지 기능',
      options: [
        '이미지에서 객체를 탐지하고 얼굴을 인식하는 기능',
        '텍스트의 감정 분석, 키워드 추출 및 언어 감지 기능',
        '음성을 텍스트로 변환하고 화자를 인식하는 기능',
        'PDF 문서의 이미지 해상도를 높이는 기능',
      ],
      explanation:
        'Azure AI Language는 자연어 처리 및 이해 기능을 제공하며, 감정 분석, 키워드 추출, 언어 감지 등 텍스트 분석 기능을 지원한다.',
    },
    {
      question: '다음 중 Azure AI Vision과 Azure AI Speech의 기능을 올바르게 설명한 것은?',
      correct_answer:
        'Vision은 이미지 및 비디오 분석을 담당하고 Speech는 음성 인식과 텍스트 음성 변환을 담당한다.',
      options: [
        'Vision은 음성 번역을 담당하고 Speech는 이미지의 객체를 탐지한다.',
        'Vision은 이미지 및 비디오 분석을 담당하고 Speech는 음성 인식과 텍스트 음성 변환을 담당한다.',
        'Vision은 텍스트 감정 분석을 담당하고 Speech는 문서 구조 추출을 담당한다.',
        'Vision과 Speech는 모두 데이터베이스 관리 기능을 제공한다.',
      ],
      explanation:
        'Azure AI Vision은 이미지 및 비디오 분석, 객체 감지, 얼굴 인식, OCR을 제공하고, Azure AI Speech는 Speech-to-Text와 Text-to-Speech를 제공한다.',
    },
    {
      question:
        'Azure Language Service를 활용하여 고객센터의 질문 답변 서비스를 제작하려고 한다. 이때 Knowledge Base(지식 베이스)의 주요 역할로 가장 적절한 것은?',
      correct_answer:
        '고객의 질문과 답변에 활용할 지식 정보를 저장하고 질문에 대응할 수 있도록 구성하는 것이다.',
      options: [
        '고객의 질문과 답변에 활용할 지식 정보를 저장하고 질문에 대응할 수 있도록 구성하는 것이다.',
        '웹사이트의 디자인과 화면 배치를 자동으로 생성하는 것이다.',
        '서버의 CPU와 메모리 사용량을 모니터링하는 것이다.',
        '데이터베이스 서버의 네트워크 연결을 관리하는 것이다.',
      ],
      explanation:
        'Knowledge Base는 PDF, Excel, Text, Word, Web page 등에서 내용을 읽어와 생성하며, 학습과 테스트를 거쳐 고객 질문에 답변하는 데 사용된다.',
    },
    {
      question:
        '한 기업이 기존 FAQ 문서와 웹페이지의 정보를 활용하여 고객 문의에 자동으로 답변하는 서비스를 개발하려고 한다. 가장 적절한 서비스는?',
      correct_answer: 'Azure Language Service',
      options: ['Azure AI Vision', 'Azure AI Translator', 'Azure Language Service', 'Azure AI Speech'],
      explanation:
        'Azure Language Service는 FAQ 문서나 웹페이지 등의 내용으로 Knowledge Base를 만들고, 이를 바탕으로 질문에 답변하는 QnA 서비스를 만들 수 있다.',
    },
    {
      question:
        'Azure Language Service로 웹사이트 고객센터를 구축할 때, 질문 입력부터 답변까지의 동작 과정으로 옳은 것은?',
      correct_answer:
        'Knowledge Base를 구축, 학습, 테스트, 배포한 뒤, 사용자의 질문에 Language Service가 Knowledge Base에서 답변을 찾아 웹사이트에 돌려준다.',
      options: [
        '사용자의 질문을 Azure AI Vision이 이미지로 변환한 뒤 OCR로 답변을 만든다.',
        'Knowledge Base 없이 사용자의 질문을 그대로 데이터베이스 서버에 저장만 한다.',
        'Azure AI Translator가 질문을 번역한 결과를 그대로 답변으로 보여준다.',
        'Knowledge Base를 구축, 학습, 테스트, 배포한 뒤, 사용자의 질문에 Language Service가 Knowledge Base에서 답변을 찾아 웹사이트에 돌려준다.',
      ],
      explanation:
        '구성은 고객 웹사이트, Azure Language Service, Knowledge Base이다. Language Studio에서 프로젝트를 만들고 FAQ나 웹페이지로 Knowledge Base를 구축, 학습, 테스트, 배포해 웹사이트에 통합한다.',
    },
  ],
};

export default quiz;
