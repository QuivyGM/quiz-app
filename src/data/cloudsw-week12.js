const quiz = {
  title: '12주차 - 쿠버네티스',
  questions: [
    {
      question: '쿠버네티스의 Node는 무엇을 의미하나요?',
      correct_answer: '컨테이너를 실행하는 물리적 또는 가상 머신',
      options: [
        '컨테이너 이미지를 저장하는 레지스트리',
        '컨테이너를 실행하는 물리적 또는 가상 머신',
        '로그 데이터를 저장하는 볼륨',
        '네트워크 트래픽을 처리하는 컴포넌트',
      ],
      explanation:
        '노드는 Pod와 컨테이너가 실제로 실행되는 머신으로, 미니쿠베는 로컬 머신 하나를 단일 노드 클러스터로 만들어 쿠버네티스를 실행한다.',
    },
    {
      question: '쿠버네티스에서 Pod의 역할은 무엇인가요?',
      correct_answer: '컨테이너를 실행하기 위한 기본 단위',
      options: [
        '클러스터 노드의 상태를 모니터링하는 역할',
        '컨테이너를 실행하기 위한 기본 단위',
        '네트워크 정책을 설정하는 역할',
        '볼륨을 관리하는 역할',
      ],
      explanation:
        'Pod는 쿠버네티스에서 생성하고 관리할 수 있는 배포 가능한 가장 작은 컴퓨팅 단위로, 하나 또는 여러 개의 컨테이너를 감싸며 내부 컨테이너끼리 자원을 공유한다.',
    },
    {
      question: '쿠버네티스의 Pod와 Node의 차이로 옳은 것은?',
      correct_answer:
        'Pod는 하나 이상의 컨테이너를 감싼 최소 배포 단위이고, Node는 Pod가 실제로 실행되는 머신이다.',
      options: [
        'Pod는 하나 이상의 컨테이너를 감싼 최소 배포 단위이고, Node는 Pod가 실제로 실행되는 머신이다.',
        'Node는 컨테이너를 감싼 최소 배포 단위이고, Pod는 Node가 실행되는 머신이다.',
        'Pod는 컨테이너 이미지를 저장하는 레지스트리이고, Node는 네트워크 정책이다.',
        'Pod와 Node는 같은 개념으로, 클러스터 크기에 따라 이름만 달라진다.',
      ],
      explanation:
        'Pod는 배포 가능한 가장 작은 단위로 컨테이너를 감싸고 자원을 공유한다. Node는 Pod가 실행되는 머신이며, 쿠버네티스는 Pod 단위로 스케줄링하여 Node 위에서 실행한다.',
    },
    {
      question: 'minikube의 주요 목적은 무엇인가요?',
      correct_answer: '로컬 환경에서 쿠버네티스 클러스터를 실행하기 위해',
      options: [
        '다중 클러스터를 관리하기 위해',
        '로컬 환경에서 쿠버네티스 클러스터를 실행하기 위해',
        '쿠버네티스 버전 업데이트를 위해',
        '애플리케이션 로그를 분석하기 위해',
      ],
      explanation:
        '미니쿠베는 단일 노드 쿠버네티스 클러스터를 로컬 머신에서 실행할 수 있게 하는 경량 구현체로, 개발 및 테스트 목적으로 설계되었다.',
    },
    {
      question: 'kubectl describe pod 명령어는 무엇을 출력하나요?',
      correct_answer: '파드의 상세 정보와 이벤트 로그',
      options: ['이미지 레지스트리 정보', '네임스페이스 목록', '노드의 리소스 상태', '파드의 상세 정보와 이벤트 로그'],
      explanation:
        'kubectl describe는 쿠버네티스 리소스의 상세 정보, 설정, 실행 상태 및 이벤트(Event)를 확인하는 명령어이다.',
    },
    {
      question: '쿠버네티스에서 Pod를 정의하는 YAML 파일의 필수 필드로 옳은 것은?',
      correct_answer: 'apiVersion, kind, metadata, spec',
      options: [
        'version, type, labels, containers',
        'apiVersion, image, ports, replicas',
        'apiVersion, kind, metadata, spec',
        'kind, name, volume, service',
      ],
      explanation:
        'apiVersion은 API 버전, kind는 리소스 종류(Pod), metadata는 name, namespace, labels 등 리소스 정보, spec은 원하는 상태를 명시하며 containers 아래에 name과 image를 지정한다.',
    },
    {
      question: 'Service의 역할은 무엇인가요?',
      correct_answer: '파드를 외부 네트워크에 노출하거나 내부 통신을 제공',
      options: [
        '클러스터의 노드 정보를 표시',
        '파드를 외부 네트워크에 노출하거나 내부 통신을 제공',
        '볼륨을 설정하고 관리',
        '파드의 컨테이너 이미지를 빌드',
      ],
      explanation:
        'Service는 Pod를 외부에서 접근하기 쉽게 추상화한 리소스로, 클러스터 외부 혹은 내부에서 Pod에 접근할 때 Service를 통해 접근한다.',
    },
    {
      question: 'kubectl scale deployment 명령어의 주요 용도는 무엇인가요?',
      correct_answer: '배포된 파드의 개수를 동적으로 조정하기 위해',
      options: [
        '노드의 리소스를 확인하기 위해',
        '배포된 파드의 개수를 동적으로 조정하기 위해',
        '네트워크 정책을 설정하기 위해',
        '서비스 유형을 변경하기 위해',
      ],
      explanation: 'kubectl scale deployment는 --replicas 옵션으로 디플로이먼트가 유지할 파드 수를 조정한다.',
    },
    {
      question: '쿠버네티스에서 Service가 필요한 이유로 가장 적절한 것은?',
      correct_answer:
        'Pod는 다시 생성될 때마다 IP가 바뀌므로, 고정 IP로 Pod에 접근하고 트래픽을 분산하기 위해',
      options: [
        'Pod의 컨테이너 이미지를 빌드하기 위해',
        'Node의 CPU와 메모리를 늘리기 위해',
        'Pod의 로그를 영구적으로 저장하기 위해',
        'Pod는 다시 생성될 때마다 IP가 바뀌므로, 고정 IP로 Pod에 접근하고 트래픽을 분산하기 위해',
      ],
      explanation:
        'Pod는 언제든 죽었다 살아나며 IP가 재할당된다. Service는 고정 IP를 가지고 label로 Pod와 매칭되어 외부나 내부에서 Pod에 접근하게 하고 트래픽을 분산한다.',
    },
    {
      question:
        '(추가 실습1) nginx Pod의 기본 웹페이지를 자신만의 페이지로 바꾸기 위해 수행한 작업으로 옳은 것은?',
      correct_answer: 'kubectl exec로 컨테이너에 들어가 /usr/share/nginx/html/index.html을 수정하였다.',
      options: [
        'kubectl scale로 replicas를 0으로 바꾸었다.',
        'kubectl exec로 컨테이너에 들어가 /usr/share/nginx/html/index.html을 수정하였다.',
        'kubectl describe pod로 index.html을 덮어썼다.',
        'minikube delete 후 다시 시작하여 기본 페이지를 초기화하였다.',
      ],
      explanation:
        'nginx:alpine 이미지로 Pod를 만들고 8080 포트를 허용한 뒤 kubectl port-forward로 접속하게 하였다. 이후 kubectl exec로 index.html을 수정하고 브라우저에서 확인하였다.',
    },
  ],
};

export default quiz;
