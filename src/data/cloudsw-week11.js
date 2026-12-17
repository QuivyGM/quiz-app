const quiz = {
  title: '11주차 - Docker',
  questions: [
    {
      question: 'Docker 컨테이너의 주요 사용 사례는 무엇인가요?',
      correct_answer: '서로 다른 시스템에서 일관되고 격리된 환경을 실행하기 위해',
      options: [
        '서로 다른 시스템에서 일관되고 격리된 환경을 실행하기 위해',
        '네트워크 성능을 모니터링하기 위해',
        '모바일 애플리케이션을 개발하기 위해',
        '서버의 물리적 백업을 생성하기 위해',
      ],
      explanation:
        'Docker는 애플리케이션과 실행에 필요한 종속성을 컨테이너라는 표준화된 단위로 묶어, 원하는 곳에 같은 환경으로 배치할 수 있다.',
    },
    {
      question: 'docker ps 명령어의 기능은 무엇인가요?',
      correct_answer: '실행 중인 컨테이너 목록을 표시',
      options: [
        '실행 중인 컨테이너 목록을 표시',
        '모든 컨테이너 중지',
        '모든 Docker 이미지 목록 표시',
        '사용하지 않는 이미지 제거',
      ],
      explanation:
        'docker ps는 현재 실행 중인 도커 컨테이너 목록을 출력하는 명령어이며, 이미지 목록은 docker images로 확인한다.',
    },
    {
      question: 'Docker 이미지와 컨테이너의 차이점으로 옳은 것은?',
      correct_answer:
        '이미지는 애플리케이션과 종속성을 묶은 것이고, 컨테이너는 docker run으로 이미지를 실행한 것이다.',
      options: [
        '컨테이너는 Dockerfile 자체이고, 이미지는 컨테이너의 로그 파일이다.',
        '이미지는 애플리케이션과 종속성을 묶은 것이고, 컨테이너는 docker run으로 이미지를 실행한 것이다.',
        '이미지는 실행 중인 프로세스이고, 컨테이너는 Registry에 저장되는 파일이다.',
        '이미지와 컨테이너는 같은 개념으로, 이름만 다르다.',
      ],
      explanation:
        '이미지는 Dockerfile로 생성하거나 docker pull로 가져오며 Registry에 저장할 수 있다. 컨테이너는 docker run으로 그 이미지를 실행해 원하는 곳에 실행 환경을 배치한 것이다.',
    },
    {
      question: 'docker run 명령어의 주요 기능은 무엇인가요?',
      correct_answer: '컨테이너를 생성하고 실행',
      options: ['컨테이너를 생성하고 실행', '컨테이너를 중지', '이미지 목록을 조회', '사용하지 않는 데이터 제거'],
      explanation: 'docker run은 도커 컨테이너를 실행시키는 명령어로, -it, --name 등의 옵션과 함께 사용한다.',
    },
    {
      question:
        '다음 Docker 명령어에 대한 설명으로 옳지 않은 것은? (docker run -it -d --name demo1 ubuntu:18.04)',
      correct_answer: 'ubuntu:18.04에서 18.04는 생성할 컨테이너 이미지의 이름을 의미한다.',
      options: [
        '-it 옵션은 대화형 터미널을 사용할 수 있도록 설정하는 옵션이다.',
        '-d 옵션은 컨테이너를 백그라운드에서 실행하도록 설정하는 옵션이다.',
        '--name demo1은 생성할 컨테이너의 이름을 지정하는 옵션이다.',
        'ubuntu:18.04에서 18.04는 생성할 컨테이너 이미지의 이름을 의미한다.',
      ],
      explanation:
        '이미지는 이미지:태그 형식으로, ubuntu가 이미지 이름이고 18.04는 버전을 나타내는 태그이다.',
    },
    {
      question: 'Dockerfile 명령어와 역할의 연결로 옳지 않은 것은?',
      correct_answer: 'EXPOSE – 컨테이너가 시작될 때 실행할 명령을 지정',
      options: [
        'FROM – 기본 이미지를 지정',
        'COPY – 파일을 컨테이너 안으로 복사',
        'EXPOSE – 컨테이너가 시작될 때 실행할 명령을 지정',
        'ENV – 환경 변수를 지정',
      ],
      explanation:
        'Dockerfile은 docker build로 이미지를 만드는 설정 파일이다. FROM은 기본 이미지, WORKDIR은 작업 디렉터리, COPY는 파일 복사, RUN은 빌드 중 실행할 명령, ENV는 환경 변수, EXPOSE는 열어줄 포트, CMD는 컨테이너 시작 시 실행할 명령을 지정한다.',
    },
    {
      question: '다음 중 Docker Registry에 대한 설명으로 가장 적절한 것은?',
      correct_answer: 'Docker 이미지를 저장하고 관리하며, 필요한 환경에 이미지를 제공하는 저장소이다.',
      options: [
        'Docker 컨테이너의 실행 상태를 모니터링하는 서비스이다.',
        'Dockerfile을 자동으로 작성해 주는 서비스이다.',
        'Docker 이미지를 저장하고 관리하며, 필요한 환경에 이미지를 제공하는 저장소이다.',
        '실행 중인 Docker 컨테이너에 컴퓨팅 자원을 자동으로 할당하는 서비스이다.',
      ],
      explanation:
        'Docker 이미지는 Registry에 저장했다가 필요한 곳에 공급할 수 있으며, docker push로 올리고 docker pull로 가져온다.',
    },
    {
      question: '애플리케이션 개발 및 배포에서 Docker를 사용하는 장점으로 적절하지 않은 것은?',
      correct_answer: '컨테이너마다 별도의 게스트 OS 전체를 설치해야 하므로 더 가볍다.',
      options: [
        '실행 환경이 컨테이너에 함께 들어 있어 어디서든 같은 환경으로 실행된다.',
        '애플리케이션을 빠르게 구축, 테스트, 배포할 수 있다.',
        '이미지를 Registry에 저장해 두고 원하는 곳에 필요한 만큼 배치할 수 있다.',
        '컨테이너마다 별도의 게스트 OS 전체를 설치해야 하므로 더 가볍다.',
      ],
      explanation:
        'Docker는 애플리케이션과 종속성을 컨테이너로 묶어 신속하게 구축, 테스트, 배포하게 해주는 오픈소스 컨테이너 플랫폼이다. 어디서든 같은 환경, 빠른 배포, Registry를 통한 배치가 장점이다.',
    },
    {
      question:
        '(추가 실습1) python:3.11-slim 기반으로 /app에서 app.py를 실행하고 환경 변수 USER_NAME을 설정하는 Dockerfile로 옳은 것은?',
      correct_answer:
        'FROM python:3.11-slim / WORKDIR /app / COPY app.py . / ENV USER_NAME=이름 / CMD ["python", "app.py"]',
      options: [
        'FROM python:3.11-slim / WORKDIR /app / COPY app.py . / EXPOSE USER_NAME=이름 / CMD ["python", "app.py"]',
        'FROM python:3.11-slim / WORKDIR /app / COPY app.py . / ENV USER_NAME=이름 / CMD ["python", "app.py"]',
        'RUN python:3.11-slim / WORKDIR /app / COPY app.py . / ENV USER_NAME=이름 / CMD ["python", "app.py"]',
        'FROM python:3.11-slim / COPY /app / WORKDIR app.py / ENV USER_NAME=이름 / FROM ["python", "app.py"]',
      ],
      explanation:
        'FROM으로 기본 이미지, WORKDIR로 작업 디렉터리, COPY로 app.py 복사, ENV로 환경 변수, CMD로 시작 명령을 지정한다.',
    },
  ],
};

export default quiz;
