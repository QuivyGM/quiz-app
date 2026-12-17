const quiz = {
  title: '10주차 - Azure Functions 실습',
  questions: [
    {
      question: 'Azure Function의 주요 특징은 무엇인가요?',
      correct_answer: '이벤트 기반으로 코드를 실행하는 서버리스 컴퓨팅 서비스',
      options: [
        '이벤트 기반으로 코드를 실행하는 서버리스 컴퓨팅 서비스',
        '데이터베이스 백업 및 복원 서비스',
        '머신러닝 모델 학습을 위한 전용 플랫폼',
        '가상 머신을 생성 및 관리하기 위한 서비스',
      ],
      explanation:
        'Azure Functions는 인프라 관리 부담 없이 이벤트 기반 애플리케이션을 구축할 수 있게 해주는 서버리스 컴퓨팅 플랫폼이다.',
    },
    {
      question: 'Azure Function을 사용하여 처리할 수 있는 이벤트 유형이 아닌 것은 무엇인가요?',
      correct_answer: '가상 머신 OS 업데이트',
      options: ['HTTP 요청', '데이터베이스 변경 이벤트', '타이머 기반 트리거', '가상 머신 OS 업데이트'],
      explanation:
        'Azure Function은 HTTP 요청, 데이터베이스 변경, 타이머 등의 이벤트를 처리하며, 가상 머신 OS 업데이트는 처리 대상이 아니다.',
    },
    {
      question: 'Azure Functions에서 Consumption Plan의 장점으로 가장 적절한 것은?',
      correct_answer:
        '함수가 실행되지 않을 때는 비용이 들지 않고, 요청에 따라 자동으로 확장된다.',
      options: [
        '항상 켜진 인스턴스가 있어 콜드 스타트가 발생하지 않는다.',
        '함수가 실행되지 않을 때는 비용이 들지 않고, 요청에 따라 자동으로 확장된다.',
        '고정된 VM을 직접 관리하여 성능을 세밀하게 조정할 수 있다.',
        '사용량과 관계없이 매월 고정 요금만 지불한다.',
      ],
      explanation:
        'Consumption Plan은 함수가 실행된 시간에만 비용이 발생하고, 요청이 많아지면 자동으로 확장되어 서버를 직접 관리할 필요가 없는 기본 서버리스 호스팅 방식이다.',
    },
    {
      question: 'Azure Function의 Consumption Plan은 어떤 특징을 가지나요?',
      correct_answer: '사용한 만큼만 비용이 청구되는 요금제',
      options: [
        '사용한 만큼만 비용이 청구되는 요금제',
        '고정된 리소스를 제공하는 요금제',
        '사용자 정의 네트워크 설정을 지원하지 않는 요금제',
        '가상 머신을 사용하여 스케일링을 설정하는 요금제',
      ],
      explanation: 'Consumption Plan은 함수가 실행된 만큼만 비용을 내고, 필요에 따라 자동으로 확장된다.',
    },
    {
      question: 'Azure Function의 Trigger는 어떤 역할을 하나요?',
      correct_answer: '함수 실행을 트리거하는 이벤트 소스',
      options: [
        '함수 내 로그를 출력하는 설정',
        '함수 간 데이터 공유를 위한 저장소',
        '함수 실행을 트리거하는 이벤트 소스',
        '함수의 연결된 네트워크 설정',
      ],
      explanation:
        '트리거는 함수의 실행을 시작하는 이벤트로, 각 함수에는 하나의 트리거가 있으며 HTTP 요청, 타이머, 큐 메시지 등의 이벤트가 발생하면 함수가 실행된다.',
    },
    {
      question: 'Azure Function에서 Timer Trigger는 주로 어떤 작업에 사용되나요?',
      correct_answer: '특정 시간 간격으로 함수 실행',
      options: ['특정 시간 간격으로 함수 실행', '데이터베이스 복구 작업', 'HTTP 요청 처리', '클러스터 상태 모니터링'],
      explanation: 'Timer Trigger는 지정된 시간 간격에 따라 함수를 자동으로 실행한다.',
    },
    {
      question: 'Azure Function을 Visual Studio Code에서 개발할 때 필요한 확장은 무엇인가요?',
      correct_answer: 'Azure Functions Extension',
      options: [
        'Azure DevOps Extension',
        'Azure Functions Extension',
        'Azure Kubernetes Extension',
        'Azure Database Extension',
      ],
      explanation:
        'VS Code에 Azure Functions Extension과 Core Tools를 설치하면 Azure Portal에 접속하지 않고도 로컬에서 함수를 개발하고 테스트할 수 있다.',
    },
    {
      question:
        '(추가 실습1) Blob Trigger로 업로드된 파일이 실행 파일인지 판별할 때 사용한 방법으로 옳은 것은?',
      correct_answer: '파일 내용의 앞 2바이트가 실행 파일 시그니처 b"MZ"인지 확인한다.',
      options: [
        '파일 확장자가 .exe인지만 확인한다.',
        '파일 크기가 일정 용량 이상인지 확인한다.',
        '파일 내용의 앞 2바이트가 실행 파일 시그니처 b"MZ"인지 확인한다.',
        '파일 이름에 setup이 포함되어 있는지 확인한다.',
      ],
      explanation:
        '확장자는 바꿀 수 있으므로 myblob.read()로 내용을 읽어 앞 2바이트가 b"MZ"인지 확인하고, 실행 파일이면 로그를 남긴 뒤 azure-storage-blob 라이브러리로 삭제하였다.',
    },
    {
      question:
        '(추가 실습2) Blob Storage에 업로드된 CSV 파일의 점수를 분석할 때 사용한 방법으로 옳은 것은?',
      correct_answer:
        'myblob.read()로 읽어 decode("utf-8-sig") 후 csv.DictReader로 열 이름 기준으로 읽었다.',
      options: [
        'myblob.read()로 읽어 decode("utf-8-sig") 후 csv.DictReader로 열 이름 기준으로 읽었다.',
        'CSV 파일을 이미지로 변환한 뒤 OCR로 점수를 추출하였다.',
        '파일 앞 2바이트를 검사하여 점수를 계산하였다.',
        'Timer Trigger로 매일 자정에 Blob 목록만 출력하였다.',
      ],
      explanation:
        '.csv 파일만 분석하도록 조건을 바꾸고, io.StringIO()와 csv.DictReader()로 읽은 score 값으로 학생 수, 평균, 최고, 최저 점수를 계산해 로그로 출력하였다.',
    },
  ],
};

export default quiz;
