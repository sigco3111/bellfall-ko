# 벨폴 (Bellfall) 한국어판

[![벨폴 한국어판 대표 화면: 눈 덮인 산사의 기사와 한국어 시작 메뉴](./1-bellfall-title.jpg)](https://sigco3111.github.io/bellfall-ko/)

세 개의 종을 울려 태양을 되찾는 3D 검술 게임입니다. 눈 덮인 산사를 오르며 파수꾼을 물리치고, 종을 울려 다음 구역으로 가세요.

## 주요 기능

- 눈 덮인 산사를 오르며 파수꾼과 싸우고 세 개의 종을 울리는 3인칭 검술 모험
- 연속 베기, 차지 공격, 방어와 회피, 음파와 종울림을 쓰는 전투
- 한국어 메뉴와 전투 안내, 수련장, 축복 선택, 최종 보스에 도전하는 정상 결투
- 동작별 재생, 뼈대 및 와이어프레임을 볼 수 있는 별도 검격 해부 페이지

## 바로 플레이

- [벨폴 한국어판](https://sigco3111.github.io/bellfall-ko/) · 브라우저에서 바로 플레이
- [검격 해부](https://sigco3111.github.io/bellfall-ko/12-Bellfall-knight-technique.html) · 검술 동작별 재생 및 뼈대, 와이어프레임 보기

즉시 플레이판은 원본 Tripo 모델을 포함하지 않습니다. 기사와 파수꾼의 갑옷, 검 모델을 교체했습니다. 최종 보스와 종, 건물, 배경은 기존 공개판의 저폴리 대체 모델 그대로입니다. 타격 판정과 타이밍은 바뀌지 않았습니다. 본편 규칙과 한국어 메뉴, 수련장, 전투, 축복, 검술 해설은 유지됩니다. 데스크톱 WebGL 2 지원 브라우저와 하드웨어 가속을 권장합니다.

## 실행 화면

공개 한국어판에서 직접 캡처했습니다.

![첫 구역 잿불 뜰의 실제 플레이 화면](./2-bellfall-gameplay.jpg)

![오프닝 장면 잠든 산의 한국어 자막](./3-bellfall-intro.jpg)

## 설치와 실행

공개판은 위의 플레이 링크에서 별도 설치 없이 실행됩니다. 저장소를 받아 로컬에서 실행하려면 저장소 폴더에서 정적 서버(`python3 -m http.server 8000`)를 시작한 뒤 브라우저에서 `http://localhost:8000/`을 여세요.

### 원본 그래픽으로 플레이

[한국어 패치 ZIP](./4-bellfall-ko-patch.zip)을 받아 설명서대로 원본 Git 체크아웃에 적용하면 원래 그래픽을 유지한 한국어판을 로컬에서 빌드할 수 있습니다. 패치에는 3D 모델, 텍스처, 원본 음원이나 빌드된 게임이 들어 있지 않습니다. 빌드에는 Node.js 22.12 이상과 Git이 필요합니다.

압축을 풀고 `bellfall-ko.patch`를 복제 폴더의 한 단계 위에 둔 상태에서 아래 명령을 실행하세요. 실행 후 `http://127.0.0.1:43172/`를 여세요.

```sh
git clone https://github.com/thats2easyyy/bellfall.git
cd bellfall
git checkout 8dd5fa48c9a8dfceb8a64b40e9c25b61dd17305c
git apply --check ../bellfall-ko.patch
git apply ../bellfall-ko.patch
npm ci
npm start
```

## 조작

| 동작 | 키 |
|---|---|
| 이동, 달리기 | WASD, Shift |
| 시점 | 마우스 드래그 또는 방향키 |
| 연속 베기, 강공격 | J 또는 좌클릭, L (길게 눌러 충전) |
| 방어, 회피 | K 또는 우클릭, Space |
| 낙천격 또는 종 울리기 | E |
| 음파 발사, 종울림 발동 | R, Q (게이지가 찼을 때) |
| 조준 고정, 일시 정지 | F, Esc |

처음이라면 **게임 방법 → 수련장 입장**을 선택하세요.

## 기술 메모

- GitHub Pages의 `index.html`은 공개 플레이판인 `11-Bellfall-knight.html`로 연결됩니다. 검격 해부 페이지는 `12-Bellfall-knight-technique.html`입니다.
- 교체 기사 리그의 걷기·달리기 모션에서 무릎 굽힘과 팔의 흔들림을 수정했습니다. 게임 규칙과 타격 판정은 그대로입니다.

## 출처와 라이선스

원작: Tyler Nishida, [thats2easyyy/bellfall](https://github.com/thats2easyyy/bellfall), 기준 커밋 `8dd5fa48c9a8dfceb8a64b40e9c25b61dd17305c`. 게임 코드는 원작의 MIT 라이선스를 따릅니다. 기존 저폴리 모델 코드는 이 저장소의 `5-replacement-models.js`에 남아 있습니다. 검술 동작은 원작에서도 사용한 Quaternius CC0 모션을 새 기사 리그에 맞춰 다시 가공했습니다. 배경 텍스처와 악기 소리는 원작 저장소의 절차 생성 자료이며, ElevenLabs 녹음 4곡은 포함하지 않았습니다. 번들에 원작 MIT, Three.js, Noto Sans KR(SIL OFL) 등 관련 고지를 넣었습니다.


- 기사와 파수꾼 갑옷: Patch의 [anymove Knight](https://patch.gg/create/toolbox/assets/anymove:knight), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). AI로 생성한 모델과 재질을 한국어판 리그에 맞게 가공했습니다. 동작은 Quaternius CC0 자료를 새 리그에 맞춰 조정했습니다.
- 검: Vairek의 [PBR Arming Sword](https://store.godotengine.org/asset/vairek/pbr-arming-sword/), CC0 1.0. 텍스처 크기와 손잡이 위치를 조정했습니다.
- 별도 [에셋 고지](./13-THIRD-PARTY-NOTICES.txt). CC0 표기는 위 교체 자산과 명시된 동작 자료에만 해당하며 원작의 3D 모델이나 녹음 파일에 적용되지 않습니다.
