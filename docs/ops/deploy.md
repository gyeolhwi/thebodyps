---
id: ops-deploy
title: 배포·aws-ubuntu-1 서버에 더바디 리뉴얼 시안 올리기와 업데이트
category: ops
summary: demo/ 정적 시안을 aws-ubuntu-1 서버에서 nginx 컨테이너로 띄우고 Caddy 프록시에 연결해 thebodyps.hwiii.com으로 여는 절차, 수정 반영, 확인, 되돌리기를 실행 위치별 명령으로 정리한다
keywords: [배포, deploy, 서버, aws-ubuntu-1, Docker, Compose, nginx, Caddy, 프록시, thebodyps.hwiii.com, 업데이트, git pull, 되돌리기, noindex]
related_files: [compose.yml, demo/index.html]
last_updated: "2026-12-21"
---
# 배포·aws-ubuntu-1 서버에 더바디 리뉴얼 시안 올리기와 업데이트

주소: https://thebodyps.hwiii.com (검색엔진 노출 차단 `noindex`)

서버 공통 구조(Caddy 프록시, `proxy` 네트워크, 방화벽)는 [aws-ubuntu 레포](https://github.com/gyeolhwi/aws-ubuntu)에 있다. 이 문서는 그 구조가 이미 갖춰져 있다고 보고 이 사이트만 다룬다.
실행 위치: **[맥]** 내 컴퓨터 터미널, **[서버]** `ssh aws-ubuntu-1` 접속 후.

## 구조

```
브라우저 → Caddy(_proxy, 443) → proxy 네트워크 → thebodyps-web-1(nginx:80) → demo/
```

- `compose.yml`: `nginx:alpine`이 `./demo`를 읽기 전용으로 서빙한다. 외부 포트(`ports:`)는 열지 않는다.
- 컨테이너 이름은 `폴더명-서비스명-1` 규칙에 따라 `thebodyps-web-1`이다. Caddy가 이 이름으로 찾아온다.

## 처음 올리기

**1. [서버] 코드 받기와 실행**

```sh
ssh aws-ubuntu-1
cd ~/services
git clone https://github.com/gyeolhwi/thebodyps.git
cd thebodyps
docker compose up -d
docker compose ps        # STATUS가 Up이면 성공
```

**2. [맥] 프록시에 주소 연결** (aws-ubuntu 레포 폴더에서)

`proxy/Caddyfile`에 아래 블록을 추가하고 커밋한다.

```
thebodyps.hwiii.com {
	header X-Robots-Tag "noindex, nofollow"
	reverse_proxy thebodyps-web-1:80
}
```

```sh
scp proxy/Caddyfile aws-ubuntu-1:services/_proxy/
ssh aws-ubuntu-1 'cd ~/services/_proxy && docker compose exec -w /etc/caddy caddy caddy reload'
```

**3. [맥] 확인**

```sh
curl -I https://thebodyps.hwiii.com
```

기대 결과: `HTTP/2 200`, `x-robots-tag: noindex, nofollow`. 처음 접속할 때 Caddy가 인증서를 받느라 몇 초 걸릴 수 있다.

## 수정 반영

`demo/`를 고치고 GitHub에 푸시한 뒤:

```sh
# [맥]
ssh aws-ubuntu-1 'cd ~/services/thebodyps && git pull'
```

폴더를 그대로 연결해 두었기 때문에 재시작 없이 바로 반영된다. `compose.yml`을 바꿨을 때만 `docker compose up -d`를 다시 실행한다.

## 되돌리기

```sh
# [서버] 이전 버전으로
cd ~/services/thebodyps && git log --oneline -5 && git checkout <커밋>
# 원래대로: git checkout main && git pull

# [서버] 사이트 내리기
cd ~/services/thebodyps && docker compose down
# → aws-ubuntu 레포 proxy/Caddyfile에서 thebodyps 블록을 지우고 2단계 방법으로 반영
```
