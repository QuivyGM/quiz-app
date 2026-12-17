const quiz = {
  title: '13주차 - AKS / ACR / Web App for Containers',
  questions: [
    {
      question: '다음 중 AKS(Azure Kubernetes Service)에 대한 설명으로 옳지 않은 것은?',
      correct_answer: '사용자가 쿠버네티스의 모든 관리 구성 요소를 직접 설치하고 운영해야 한다.',
      options: [
        '컨테이너화된 애플리케이션을 배포하고 관리하기 위한 관리형 쿠버네티스 서비스이다.',
        '쿠버네티스 환경을 운영하는 데 필요한 관리 부담을 줄일 수 있다.',
        '사용자가 쿠버네티스의 모든 관리 구성 요소를 직접 설치하고 운영해야 한다.',
        '고가용성, 확장성 및 이식성이 필요한 컨테이너 기반 애플리케이션을 운영하는 데 활용할 수 있다.',
      ],
      explanation:
        'AKS는 관리되는 쿠버네티스 서비스로, 대부분의 부담을 Azure에 오프로딩하여 쿠버네티스 관리의 복잡성과 운영 부담을 줄여준다.',
    },
    {
      question: '다음 중 ACR(Azure Container Registry)에 대한 설명으로 가장 적절한 것은?',
      correct_answer:
        '컨테이너 이미지를 빌드하고 저장하며 관리할 수 있는 관리형 프라이빗 레지스트리 서비스이다.',
      options: [
        '컨테이너 이미지를 빌드하고 저장하며 관리할 수 있는 관리형 프라이빗 레지스트리 서비스이다.',
        '컨테이너의 실행 상태에 따라 Pod의 개수를 자동으로 조절하는 서비스이다.',
        '컨테이너 내부의 애플리케이션을 실행하기 위한 가상 머신 서비스이다.',
        '컨테이너 기반 애플리케이션의 HTTP 요청을 처리하는 웹 서버 서비스이다.',
      ],
      explanation:
        'ACR은 Docker Registry 2.0 기반의 관리형 레지스트리로, Azure에 호스트된 프라이빗 레지스트리에서 컨테이너 이미지를 빌드, 저장, 관리할 수 있다.',
    },
    {
      question: 'AKS와 ACR의 역할과 연계 방식에 대한 설명으로 옳은 것은?',
      correct_answer:
        'ACR에 이미지를 push하여 저장하고, AKS가 ACR의 이미지를 가져와 애플리케이션을 배포하고 운영한다.',
      options: [
        'AKS에 이미지를 저장하고, ACR이 그 이미지로 컨테이너를 실행한다.',
        'ACR은 Pod 개수를 자동 조절하고, AKS는 Dockerfile을 자동 작성한다.',
        'ACR에 이미지를 push하여 저장하고, AKS가 ACR의 이미지를 가져와 애플리케이션을 배포하고 운영한다.',
        'AKS와 ACR은 연계할 수 없으므로 이미지는 항상 Docker Hub에만 저장해야 한다.',
      ],
      explanation:
        'AKS는 컨테이너를 실행하고 운영하는 관리형 쿠버네티스 서비스이고, ACR은 그 컨테이너의 이미지를 보관하는 프라이빗 레지스트리이다.',
    },
    {
      question: 'Azure Web App for Container Service의 주요 기능은 무엇인가요?',
      correct_answer: '컨테이너 기반의 앱을 배포하고 운영하는 서비스',
      options: [
        '가상 머신을 관리하는 서비스',
        '컨테이너 기반의 앱을 배포하고 운영하는 서비스',
        '데이터베이스 마이그레이션 서비스',
        '보안 정책을 설정하는 서비스',
      ],
      explanation:
        'Web App for Containers는 Azure App Service의 일부로, 컨테이너화된 웹 애플리케이션을 쉽게 배포하고 실행할 수 있는 관리형 호스팅 환경을 제공한다.',
    },
    {
      question: 'Azure Portal 대신 Azure CLI로 클라우드 리소스를 관리할 때의 장점으로 적절하지 않은 것은?',
      correct_answer: 'Windows 전용 GUI 도구라서 명령어를 외울 필요가 없다.',
      options: [
        'Portal에 접속하지 않고도 대부분의 관리 작업을 빠르고 정확하게 할 수 있다.',
        '명령을 셸 스크립트로 묶어 반복 작업을 자동화할 수 있다.',
        'Linux, macOS, Windows, Cloud Shell 등 여러 환경에서 사용할 수 있다.',
        'Windows 전용 GUI 도구라서 명령어를 외울 필요가 없다.',
      ],
      explanation:
        'Azure CLI는 Azure에 연결하고 리소스에 관리 명령을 실행하는 플랫폼 간 명령줄 도구이다.',
    },
    {
      question: 'Azure Web App for Containers의 장점으로 옳은 것은?',
      correct_answer: 'CI/CD 통합으로 소스 코드가 바뀔 때마다 앱을 자동으로 업데이트할 수 있다.',
      options: [
        'OS 패치와 부하 분산을 사용자가 직접 처리해야 한다.',
        'CI/CD 통합으로 소스 코드가 바뀔 때마다 앱을 자동으로 업데이트할 수 있다.',
        '트래픽이 늘어나도 수평 및 수직 확장을 지원하지 않는다.',
        'Docker Hub나 ACR의 이미지는 사용할 수 없고 소스 코드만 배포할 수 있다.',
      ],
      explanation:
        'Docker Hub나 ACR의 이미지로 빠르게 배포하고 OS 패치, 용량 프로비저닝, 부하 분산을 플랫폼이 처리한다. CI/CD 통합으로 자동 업데이트되며, 수평 및 수직 자동 스케일링을 지원한다.',
    },
    {
      question: '다음 중 Azure Web App for Containers에 대한 설명으로 옳지 않은 것은?',
      correct_answer:
        '웹 애플리케이션을 배포하기 위해 사용자가 반드시 별도의 쿠버네티스 클러스터를 직접 구축해야 한다.',
      options: [
        'Azure App Service의 일부로 컨테이너 기반 웹 애플리케이션을 위한 관리형 호스팅 환경을 제공한다.',
        '웹 애플리케이션을 배포하기 위해 사용자가 반드시 별도의 쿠버네티스 클러스터를 직접 구축해야 한다.',
        'Docker Hub 또는 Azure Container Registry에 저장된 컨테이너 이미지를 활용하여 웹 애플리케이션을 배포할 수 있다.',
        '운영체제 패치, 용량 프로비저닝, 부하 분산 등의 인프라 관리 부담을 줄일 수 있다.',
      ],
      explanation:
        'Web App for Containers는 Docker Hub나 ACR의 이미지를 가져와 바로 배포하며, 플랫폼이 인프라 관리를 처리하므로 별도의 쿠버네티스 클러스터가 필요 없다.',
    },
    {
      question:
        'Azure Web App for Containers에서 CI/CD(Continuous Integration/Continuous Delivery 또는 Deployment)를 활용하는 주요 목적으로 가장 적절한 것은?',
      correct_answer:
        '컨테이너 이미지의 빌드 및 배포 과정을 자동화하여 애플리케이션을 효율적으로 업데이트하기 위해',
      options: [
        '컨테이너 이미지의 저장 공간을 물리적으로 확장하기 위해',
        '웹 애플리케이션의 모든 소스코드 오류를 자동으로 수정하기 위해',
        '컨테이너 이미지의 빌드 및 배포 과정을 자동화하여 애플리케이션을 효율적으로 업데이트하기 위해',
        '컨테이너를 사용하지 않고 애플리케이션을 실행하기 위해',
      ],
      explanation:
        'CI/CD 기능을 통해 컨테이너 이미지 배포를 자동화하고, 소스 코드가 변경될 때마다 애플리케이션을 자동으로 업데이트할 수 있다.',
    },
    {
      question:
        'A 기업은 Docker로 웹 애플리케이션을 컨테이너 이미지로 생성하였다. 이 이미지를 Azure의 프라이빗 저장소에 보관하고, 별도의 쿠버네티스 클러스터 없이 웹 서비스를 운영하려고 한다. 가장 적절한 Azure 서비스의 조합은?',
      correct_answer: 'Azure Container Registry + Azure Web App for Containers',
      options: [
        'Azure Container Registry + Azure Web App for Containers',
        'Azure Container Registry + Azure Kubernetes Service',
        'Azure Kubernetes Service + Azure CLI',
        'Azure CLI + Azure Container Registry',
      ],
      explanation:
        'ACR은 이미지를 보관하는 Azure의 프라이빗 레지스트리이고, Web App for Containers는 ACR의 이미지를 가져와 별도의 클러스터 없이 웹 앱을 배포할 수 있다.',
    },
  ],
};

export default quiz;
