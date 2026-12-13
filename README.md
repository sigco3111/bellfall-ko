# 벨폴 (Bellfall) 한국어 패치

눈 덮인 산사의 뜰 세 곳에서 파수꾼을 물리치고 종을 울려 태양을 되찾는 3D 검술 게임입니다. 한국어 패치는 본편과 전투 해설 페이지의 화면 문구를 바꿉니다. 원본의 코드 동작과 게임 규칙은 바꾸지 않았습니다.

- 원작: Tyler Nishida, [thats2easyyy/bellfall](https://github.com/thats2easyyy/bellfall)
- 기준 커밋: `8dd5fa48c9a8dfceb8a64b40e9c25b61dd17305c`
- 패치에는 3D 모델, 텍스처, 원본 오디오, 빌드된 게임이 들어 있지 않습니다. 원본 소스에 적용해서 본인의 환경에서 빌드하세요. 원본의 자산별 이용 조건은 원본 `LICENSE`와 `THIRD-PARTY-NOTICES.txt`를 확인하세요.

## 설치와 실행

Node.js 22.12 이상 및 Git이 필요합니다. 원본을 복제한 뒤 기준 커밋을 체크아웃하고, 압축 파일의 `bellfall-ko.patch`를 복제 폴더 밖에 둔 상태에서 다음 명령을 실행하세요.

```sh
git clone https://github.com/thats2easyyy/bellfall.git
cd bellfall
git checkout 8dd5fa48c9a8dfceb8a64b40e9c25b61dd17305c
git apply --check ../bellfall-ko.patch
git apply ../bellfall-ko.patch
npm ci
npm start
```

브라우저에서 `http://127.0.0.1:43172/`를 여세요. WebGL 2와 하드웨어 가속을 지원하는 브라우저가 필요합니다. 전투 해설은 같은 서버의 `/Bellfall-technique.html`에서 열 수 있습니다. 빌드 후엔 `Bellfall.html`과 `Bellfall-technique.html`을 브라우저에서 직접 열 수도 있습니다. 공개 배포된 원작에서 들을 수 있는 ElevenLabs 녹음곡 4개는 원본 소스에 없으므로 소스 빌드에서는 실시간 연주가 재생됩니다.

## 조작

| 동작 | 키 |
|---|---|
| 이동, 달리기 | WASD, Shift |
| 시점 돌리기 | 마우스 드래그 또는 방향키 |
| 연속 베기, 강공격 | J 또는 좌클릭, L (길게 눌러 충전) |
| 방어, 회피 | K 또는 우클릭, Space |
| 낙천격 또는 종 울리기 | E |
| 음파 발사, 종울림 발동 | R, Q (게이지가 찼을 때) |
| 조준 고정, 일시 정지 | F, Esc |

처음이라면 메인 메뉴에서 **게임 방법 → 수련장 입장**을 선택하세요.

게임 코드는 원작의 MIT 라이선스를 따릅니다. 패치에 포함된 한글 글꼴은 Noto Sans KR의 한글 부분집합이며 SIL OFL 1.1로 제공됩니다. 글꼴과 함께 해당 라이선스 전문이 적용됩니다.
