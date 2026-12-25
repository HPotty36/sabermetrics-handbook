# 확인한 사실 (2026-10-15, 2026-10-23·2026-10-28 보강)

원 자료를 직접 열어 대조한 값이다. 새로 확인한 값은 날짜와 출처를 붙여 여기에 추가한다.

## 리그 평균 (MLB 정규시즌)

| 지표 | 2026 | 2025 | 출처 |
|---|---|---|---|
| wOBA | .316 | .313 | FanGraphs Guts. Savant 리그 페이지도 .316 (2026-10-23 확인, 예전 기록의 .317은 잘못) |
| 출루율 | .318 | .315 | FanGraphs |
| BABIP | .290 | .291 | FanGraphs |
| FIP 상수 | 3.100 | 3.135 | FanGraphs Guts |
| K% | 22.1% | 22.2% | FanGraphs |
| BB% | 8.9% | 8.4% | FanGraphs |
| 배럴 (타구 대비) | 7.7% | 8.6% | Baseball Savant (FanGraphs도 같음) |
| 하드히트% | 38.6% | 40.9% | Baseball Savant |
| 평균 타구 속도 | 88.8mph | 89.4mph | Baseball Savant |
| 포심 평균 구속 | 94.8mph (역대 최고) | 94.5mph | Baseball Savant Statcast Search(포심, 정규시즌, 리그 단위)와 AP 보도가 같다. FanGraphs 기준은 94.6 / 94.3 |
| 포심 평균 회전수 | 2,314rpm | 2,323rpm | Baseball Savant Statcast Search(위와 같은 조건). AP 보도는 2025년을 2,322rpm으로 적었다 |
| 타율 | .244 | .245 | Baseball-Reference 리그 평균 행. Savant 리그 페이지도 같다 |
| 평균자책점 | 4.17 | 4.15 | Baseball-Reference 리그 평균 행 (같은 행의 FIP는 4.18 / 4.16) |
| 수비율 | .985 | .986 | Baseball-Reference 리그 평균 행 |
| 평균 배트 스피드 | 72.1mph | 71.8mph | Baseball Savant 배트 트래킹 리그 행, 경쟁 스윙 기준 (전체 스윙 기준은 2026년 70.3mph) |
| 빠른 스윙 비율 (75mph 이상) | 26.6% | 24.6% | Baseball Savant 배트 트래킹 리그 행, 경쟁 스윙 기준 |
| CSW% (C+SwStr%) | 27.0% | 27.2% | FanGraphs |

- FanGraphs Guts: https://www.fangraphs.com/guts.aspx?type=cn
- Baseball Savant 리그: https://baseballsavant.mlb.com/league?season=2026
- Baseball Savant 포심 리그 평균: https://baseballsavant.mlb.com/statcast_search?hfPT=FF%7C&hfGT=R%7C&hfSea=2026%7C&player_type=pitcher&group_by=league&chk_stats_velocity=on&chk_stats_spin_rate=on
- Baseball Savant 배트 트래킹 리그: https://baseballsavant.mlb.com/leaderboard/bat-tracking?minSwings=q&seasonStart=2026&seasonEnd=2026&type=league&gameType=Regular
- Baseball-Reference: https://www.baseball-reference.com/leagues/majors/2026-standard-batting.shtml (pitching, fielding도 같은 형식). 2025는 연도만 바꾼다.
- 2026년은 2025년보다 장타 지표가 뚜렷하게 낮고 볼넷은 늘었다. 원인은 확인하지 않았다.

## 정의

- **블라스트**: 스퀘어드업 비율(%) + 배트 스피드(mph) ≥ 164. 별도의 75mph 하한은 없다. 2024년 기준 경쟁 스윙의 10%, 타구의 27%. https://www.mlb.com/glossary/statcast/bat-tracking-blasts
- **빠른 스윙**: 75mph 이상. https://www.mlb.com/glossary/statcast/fast-swing-rate
- **스퀘어드업**: 실제 타구 속도 ≥ 배트 스피드와 투구 속도로 낼 수 있는 최대치의 80%. https://www.mlb.com/glossary/statcast/squared-up
- **배트 스피드**: 배트 끝에서 6인치 안쪽 지점의 속도. 선수 평균은 경쟁 스윙(가장 빠른 90% + 60mph 이상이면서 타구 90mph 이상인 스윙)으로 계산. MLB 용어집 페이지는 없고 Savant 리더보드 설명이 원본. https://baseballsavant.mlb.com/leaderboard/bat-tracking
- **배트 트래킹 공개**: 2024년 5월 13일. 데이터는 2023 올스타 휴식기 이후부터.
- **2025년 5월 스윙 지표**: https://baseballsavant.mlb.com/changelog/2025-05-20-swing-path-attack-angle
  - 스윙 패스 틸트: 접촉 직전 40ms 배트 궤적의 기울기, 평균 약 32°
  - 어택 앵글: 접촉 순간 스위트 스팟의 수직 각도, 평균 약 10°
  - 이상적 어택 앵글 비율: 5~20° 스윙 비율, 약 50%
  - 어택 디렉션: 좌우 방향, 평균 약 2° 당겨치는 쪽
- **2025년 3월**: 인터셉트(접촉) 지점, 타격 자세 데이터.
- **2026년 6월 스윙 타이밍** (2026-10-23 다시 확인): 변경 기록 날짜는 2026년 6월 9일. https://baseballsavant.mlb.com/changelog/2026-06-09-swing-timing-miss-distance
  - 분류: 위아래 Over / Lined Up / Under, 좌우 Tied Up / Centered / Flail, 시간 Early / On Time / Late
  - 판정 기준값은 변경 기록에는 없고 리더보드에 있다: 배럴이 공과 위아래 ±2인치 안이면 Lined Up, 좌우 ±4인치 안이면 Centered, 완벽한 타이밍에서 ±7ms 안이면 On Time. https://baseballsavant.mlb.com/leaderboard/bat-tracking/swing-timing-miss-distance
  - Perfect Contact%: 전체 스윙 중 공을 맞혔고 세 가지가 모두 좋은 스윙의 비율. Flawed Swing%: 전체 스윙 중 헛스윙이면서 세 가지 중 하나도 좋지 않은 스윙의 비율.
  - Miss Distance: 가장 가까워진 순간 배트의 배럴 쪽 절반과 공 사이 거리(인치). 헛스윙만, 번트 제외.
- **Stuff+**: Eno Sarris·Max Bay가 만들고 Sarris·Owen McGrattan이 관리. 입력값은 릴리스 포인트, 구속, 수직·수평 무브먼트, 회전수, 주 패스트볼과의 구속·무브먼트 차이, axis differential(회전만으로 예상한 움직임과 실제 움직임의 차이, seam-shifted wake). 로케이션 제외. 공 하나 단위(pitch level)로 10점 = 1 표준편차(2026-12-02 정정: 예전 기록의 ‘구종 단위’, ‘회전축 차이’는 잘못 읽은 것. 아래 ‘2026-12-02 3차 리뷰 대조’). Pitching+는 별도 모델. 2026년에도 공개 중. 입문서에 익스텐션·팔 각도는 입력값으로 적혀 있지 않다(2026-10-23). Stuff+는 시즌 첫 80구 무렵부터, Location+는 400구쯤부터 안정된다고 적었다. https://library.fangraphs.com/pitching/stuff-location-and-pitching-primer/
- **CSW%**: (루킹 스트라이크 + 헛스윙) ÷ 전체 투구, 파울팁 포함. Pitcher List의 Nick Pollack이 2018년에 만들고 Alex Fast가 2019년 4월 소개 글을 씀. https://pitcherlist.com/csw-rate-an-intro-to-an-important-new-metric
- **IVB**: 중력을 뺀 회전에 의한 수직 움직임. 포심 평균 약 +16인치 (2024). https://www.mlb.com/glossary/statcast/induced-vertical-break
- **VAA**: FanGraphs 글(Alex Chamberlain, 2022)은 원래 각도에 구간을 두지 않고, 투구 높이를 보정한 ‘VAA Above Average’로 견준다. 포심은 ±1σ ±0.5°. https://blogs.fangraphs.com/a-visualized-primer-on-vertical-approach-angle-vaa/ (2026-12-02 정정: 예전 기록의 ‘포심 평균 약 −4.8~−5.0°, −4° 이상 평평, −5.5° 이하 가파름’은 글에 없다. 2026-10-15에 검색 결과만 보고 적은 것이었다.)
- **xwOBA**: 타구 속도 + 발사각. 2019년부터 일부 타구에 스프린트 스피드 반영. 볼넷·삼진·사구는 실제 값. https://www.mlb.com/glossary/statcast/expected-woba
- **배럴**: 98mph 이상, 98mph에서 26~30°, 116mph에서 8~50°. 비슷한 타구 타율 .500·장타율 1.500 이상. 2016년 도입. https://www.mlb.com/glossary/statcast/barrel
- **OAA**: 외야는 포구 확률 기반, 내야는 2020년 추가. https://www.mlb.com/glossary/statcast/outs-above-average

## FanGraphs Library (열리는 것 확인)

- https://library.fangraphs.com/offense/woba/
- https://library.fangraphs.com/offense/wrc/
- https://library.fangraphs.com/pitching/fip/
- https://library.fangraphs.com/pitching/babip/
- https://library.fangraphs.com/misc/war/
- https://library.fangraphs.com/offense/ops/
- 2026-10-23 추가: https://library.fangraphs.com/pitching/era/ , https://library.fangraphs.com/pitching/xfip/ , https://library.fangraphs.com/pitching/siera/ , https://library.fangraphs.com/pitching/era-fip-xfip/ , https://library.fangraphs.com/offense/rate-stats/ , https://library.fangraphs.com/pitching/rate-stats/ , https://library.fangraphs.com/stats-to-avoid-batting-average/

## 2026-10-23 원문 대조

2026-10-15에 검색으로만 확인했던 내용을 원문 페이지를 열어 대조했다. 아래와 다른 내용은 용어 본문에서 고쳤다.

### 정의와 설명 (원문과 맞음)

- **타율**: 안타 ÷ 타수. 타수에서 타격방해도 뺀다. FanGraphs ‘Stats to Avoid’는 볼넷을 빼고 모든 안타를 같게 친다는 점을 비판한다. https://www.mlb.com/glossary/standard-stats/batting-average , https://library.fangraphs.com/stats-to-avoid-batting-average/
- **ERA**: 9 × 자책점 ÷ 이닝. 자책 여부는 실책이나 포일 없이도 났을 점수인지에 대한 기록원의 판단이다. 주자를 남기고 내려간 투수는 그 주자의 자책점을 떠안는다. https://www.mlb.com/glossary/standard-stats/earned-run-average , https://www.mlb.com/glossary/standard-stats/earned-run
- **K%**: 투수는 삼진 ÷ 상대 타자 수, 타자는 삼진 ÷ 타석. K/9는 상대 타자 수를 보지 않는다. 타자 K%는 60타석 안팎이면 의미가 생긴다(BB%는 120타석). https://library.fangraphs.com/offense/rate-stats/ , https://library.fangraphs.com/pitching/rate-stats/
- **수비율**: (자살 + 보살) ÷ (자살 + 보살 + 실책). 실책은 ‘평균적인 수비수라면 처리했어야 할 플레이’라는 기록원의 판단(본문 표현을 ‘평범한’에서 고쳤다). https://www.mlb.com/glossary/standard-stats/fielding-percentage
- **xFIP**: 피홈런 대신 뜬공 × 리그 평균 HR/FB. FIP와 같은 상수. 구장·리그를 보정한 xFIP-가 있다. 투수가 HR/FB를 거의 통제하지 못한다는 가정. https://library.fangraphs.com/pitching/xfip/
- **SIERA**: FanGraphs 수정판은 타석당 삼진·볼넷과 (땅볼 − 뜬공)에 제곱항·곱셈항을 쓴다. MLB 용어집의 처음 식은 내야 뜬공도 뺀다(본문에 보탰다). 삼진이 많은 투수는 BABIP와 HR/FB가 낮다. Baseball Prospectus에서 처음 나왔고 FanGraphs가 고쳤다. 지난 결과로 추정하는 지표이며 구장 보정이 들어 있다. https://library.fangraphs.com/pitching/siera/ , https://blogs.fangraphs.com/new-siera-part-two-of-five-unlocking-underrated-pitching-skills/
- **타구 속도·하드히트%**: 모든 인플레이 타구(아웃·안타·실책)에서 잰다. 하드히트는 95mph 이상, 이 속도부터 타구 속도가 ‘의미를 갖기’ 때문이라고 적었다. https://www.mlb.com/glossary/statcast/exit-velocity , https://www.mlb.com/glossary/statcast/hard-hit-rate
- **구속**: 손을 떠날 때의 최고 속도. PITCHf/x는 홈에서 50피트 지점에서 쟀다. 체감 구속은 익스텐션을 반영한다. https://www.mlb.com/glossary/statcast/velocity
- **회전수·액티브 스핀**: 손을 떠날 때의 rpm. 액티브 스핀의 직접 측정은 2020시즌부터이고, 움직임에서 역산하던 예전 방식도 따로 공개된다(본문을 ‘지금은’에서 ‘2020시즌부터’로 고쳤다). https://www.mlb.com/glossary/statcast/active-spin , https://baseballsavant.mlb.com/leaderboard/active-spin

### FanGraphs Library 경험칙 표 (2026-10-23)

| 등급 | ERA | FIP¹ | xFIP² | SIERA | ERA-·FIP-·xFIP-³ | 타자 K% | 투수 K% |
|---|---|---|---|---|---|---|---|
| Excellent | 2.50 | 3.20 | 2.90 | 2.90 | 70 | 10.0% | 27.0% |
| Great | 3.00 | 3.50 | 3.20 | 3.25 | 80 | 12.5% | 24.0% |
| Above Average | 3.40 | 3.80 | 3.50 | 3.75 | 90 | 16.0% | 22.0% |
| Average | 3.75 | 4.20 | 3.80 | 3.90 | 100 | 20.0% | 20.0% |
| Below Average | 4.00 | 4.40 | 4.10 | 4.20 | 110 | 22.0% | 17.0% |
| Poor | 4.30 | 4.70 | 4.40 | 4.50 | 115 | 25.0% | 15.0% |
| Awful | 4.60 | 5.00 | 4.70 | 5.00 | 125 | 27.5% | 13.0% |

1. ‘2016년 득점 환경 기준’이라고 적혀 있다. 2. 표 머리글이 ‘FIP’로 적혀 있다. 3. 선발 투수 기준, 불펜은 대체로 더 낮다.
나머지 표는 기준 시즌이 없고 2010~2016년 무렵에 만들어졌다. ERA·FIP·xFIP 표의 ‘Average’(3.75~4.20)와 K% 표의 20%는 2026 실제 평균(ERA 4.17, K% 22.1%)과 맞지 않는다.

**ERA·FIP·xFIP의 `scale`**: 시즌에 따라 움직이지 않는 ERA-·FIP-·xFIP- 표(평균 = 100)를 2026 리그 평균자책점 4.17에 곱해 환산했다(계산값, 구장 보정 없음). 70 → 2.92, 80 → 3.34, 90 → 3.75, 110 → 4.59, 125 → 5.21. FIP 평균은 정의상 리그 ERA와 같으므로 같은 구간을 쓴다(FanGraphs FIP 페이지). SIERA와 K%는 기준 시즌이 없는 표뿐이라 `scale`을 붙이지 않았다.

### 확인 결과 ‘없음’으로 정리한 것

- FanGraphs ‘Pitch Brains’: FanGraphs 블로그·라이브러리·RotoGraphs에서 찾을 수 없다.
- Pitcher List의 공식 리그 평균 CSW%: 2026년 글과 용어집, 리더보드 어디에도 리그 전체 값이 없다. 위 27.0%는 FanGraphs C+SwStr%로 둔다.
- Stuff+ 버전 변경 내용: FanGraphs는 2026-02-03 채팅에서 Eno Sarris가 Stuff+를 갱신했다고만 알렸다. 무엇이 바뀌었는지 설명한 글은 없다.

## 2026-10-28 새 용어 35개

출루율, 장타율, ISO, BB%, K-BB%, ERA+, WHIP, 발사각, 스위트 스팟%, 체이스%, 헛스윙%, 스프린트 스피드, 송구 속도, 팝 타임, xBA, xERA, 스윙 길이, 스퀘어드업%, 어택 디렉션, 스윙 틸트, 익스텐션, 팔 각도, 액티브 스핀, FRV, 블로킹, 프레이밍, 주루 득점 가치, RE24, WPA, LI, BsR, DRS, Location+, Pitching+, ABS 챌린지를 쓰면서 원문을 열어 확인했다. 원문에 접근하지 못해 뺀 후보는 없다. www.fangraphs.com 본 사이트는 여전히 막혀 있어서(403) FanGraphs 지표는 FanGraphs Library의 정의만 쓰고, 평균이 정의로 정해진 것(0, 100, 1.0)만 수치 기준에 넣었다.

### 리그 평균 (MLB 정규시즌)

| 지표 | 2026 | 2025 | 출처 |
|---|---|---|---|
| 장타율 | .400 | .404 | Baseball-Reference 리그 평균 행. Savant 리그 페이지도 같다 |
| ISO | .156 | .159 | 장타율 − 타율로 계산 (위 두 행) |
| K-BB% | 13.3% | 13.8% | Baseball-Reference 리그 평균 행으로 계산: (삼진 − 볼넷) ÷ 타석. 2026은 (1357 − 545) ÷ 6128, 2025는 (1355 − 513) ÷ 6098 |
| WHIP | 1.30 (1.304) | 1.29 (1.289) | Baseball-Reference 투구 리그 평균 행 |
| 평균 발사각 | 13.9° | 13.5° | Baseball Savant 리그 페이지 MLB 행 |
| 스위트 스팟% (발사각 8~32°) | 33.7% | 34.1% | Baseball Savant 리그 페이지 MLB 행 (기대 기록 리더보드의 MLB 행은 2026년 33.6%) |
| xBA | .243 | .243 | Baseball Savant 리그 페이지 MLB 행 |
| 체이스% | 30.5% | 28.2% | Baseball Savant 리그 페이지 MLB 행. 같은 행의 존 안 투구 비율은 47.5% / 50.6% |
| 헛스윙% (스윙 대비) | 25.1% | 25.3% | Baseball Savant 리그 페이지 MLB 행 |
| 스윙 길이 | 7.32ft | 7.31ft | Baseball Savant 배트 트래킹 리그 행(경쟁 스윙) |
| 스퀘어드업% | 스윙 대비 24.7%, 접촉 대비 32.3% | 25.5%, 33.4% | 같은 리그 행 |
| 어택 디렉션 | 2.1° 당겨 치는 쪽 | 1.8° | Baseball Savant 스윙 궤적 리그 행 (`attack_direction_pullopp` −2.13 / −1.76, 음수가 당겨 치는 쪽) |
| 스윙 틸트 | 32.3° | 32.2° | 같은 리그 행 |
| 포심 익스텐션 | 6.5ft | 6.5ft | Baseball Savant Statcast Search(포심, 정규시즌, 리그 단위). 전체 구종은 2026년 6.4ft |
| 팔 각도 | 우투 37.1°, 좌투 38.0° | | Baseball Savant 팔 각도 리더보드의 2026 리그 행 |
| 팝 타임 (2루 도루 시도) | 1.94초 | | Baseball Savant 팝 타임 리더보드(2루 시도 5회 이상 포수 94명, 송구 2,500개)의 평균. 리더보드 설명문은 ‘MLB 평균 2.0초’라고 적었다 |
| 스프린트 스피드 | 27ft/s | | Savant 리더보드 설명문 ‘경쟁 주루의 MLB 평균 27ft/s’. 2026 리더보드(10회 이상, 567명)의 선수 평균은 27.4ft/s |
| 섀도 존 루킹 스트라이크 비율 | 46.5% | | Baseball Savant 포수 프레이밍 리더보드 리그 행 |
| ABS 챌린지 성공률 | 53.9% (10,558번 중 5,686번, 2026-12-25) | | Baseball Savant ABS 대시보드(정규시즌). 타자 48.8%(4,766번), 포수 58.6%(5,613번), 투수 39.7%(179번) |

- Savant 리그: https://baseballsavant.mlb.com/league?season=2026 (2025는 연도만 바꾼다). MLB 행의 타석 183,849은 Baseball-Reference 팀 평균(6,128) × 30과 맞아 정규시즌만이다.
- 배트 트래킹 리그 행: 위 ‘리그 평균’ 표의 배트 트래킹 주소. 스윙 궤적: https://baseballsavant.mlb.com/leaderboard/bat-tracking/swing-path-attack-angle?gameType=Regular&minSwings=q&seasonStart=2026&seasonEnd=2026&type=league
- 익스텐션: https://baseballsavant.mlb.com/statcast_search?hfPT=FF%7C&hfGT=R%7C&hfSea=2026%7C&player_type=pitcher&group_by=league&chk_stats_velocity=on&chk_stats_release_extension=on
- 팔 각도: https://baseballsavant.mlb.com/leaderboard/pitcher-arm-angles?season=2026
- 팝 타임: https://baseballsavant.mlb.com/leaderboard/poptime?year=2026
- 스프린트 스피드: https://baseballsavant.mlb.com/leaderboard/sprint_speed?year=2026
- 프레이밍: https://baseballsavant.mlb.com/catcher_framing?year=2026
- ABS: https://baseballsavant.mlb.com/abs?year=2026&gameType=regular&level=mlb (주소에 `gameType=regular`가 없으면 포스트시즌이 나온다)

### 수치 기준(`scale`)의 구간

FanGraphs 경험칙 표의 평균이 2026 실제 평균과 맞는 것은 표를 그대로 썼고, 맞지 않거나 표가 없는 것은 2026 Baseball Savant 리더보드의 선수 분포(하위 10%, 가운데, 상위 10%, 계산값)로 구간을 정했다.

- 그대로 쓴 표 (FanGraphs Library):
  - 출루율: .390 / .370 / .340 / 평균 .320 / .310 / .300 / .290. 2026 실제 평균은 .318.
  - WHIP: 1.00 / 1.10 / 1.20 / 평균 1.30 / 1.40 / 1.50 / 1.60. 2026 실제 평균도 1.30.
  - WPA(주전 선수 기준): +6.0 / +3.0 / +2.0 / +1.0 / 0.0 / −1.0 / −3.0. 리그 평균은 정의상 0.
  - DRS: 골드글러브급 +15 / +10 / … / −10 / −15. 가운데 세 칸의 숫자는 페이지에서 읽히지 않아 쓰지 않았다. (2026-12-02에 다시 받은 글에서는 +5 / 0 / −5로 읽힌다. 눈금은 그대로 둔다.)
  - ERA+: ERA- 표(70 / 80 / 90 / 100 / 110 / 115 / 125, 선발 기준)를 ERA+ = 10000 ÷ ERA-로 바꿨다. 143 / 125 / 111 / 100 / 91 / 80.
- 표를 쓰지 않은 것: ISO(표 평균 .140, 실제 .156), BB%(표 평균 8.0%, 실제 8.9%), O-Swing%(표 평균 30%는 BIS 존 기준이라 Savant 체이스%와 존이 다르다).
- 2026 선수 분포 (Baseball Savant, 계산값):

| 지표 | 대상 | 하위 10% | 가운데 | 상위 10% |
|---|---|---|---|---|
| 장타율 | 규정 타석 타자 135명 | .359 | .427 | .500 |
| ISO | 같음 | .114 | .168 | .238 |
| BB% | 같음 | 5.7% | 9.2% | 13.2% |
| xBA | 같음 | .224 | .255 | .283 |
| 스위트 스팟% | 같음 | 30.4% | 34.3% | 38.7% |
| 체이스% | 같음 | 22.1% | 30.3% | 38.0% |
| 헛스윙% | 같음 | 15.3% | 23.9% | 32.4% |
| K-BB% | 규정 이닝 투수 46명 | 9.3% | 16.8% | 23.4% |
| 스프린트 스피드 | 경쟁 주루 10회 이상 567명 | 25.5 | 27.5 | 29.0 (ft/s) |
| 팝 타임 | 2루 시도 5회 이상 포수 94명 | 1.88 | 1.95 | 2.00 (초, 짧을수록 좋음) |
| 스윙 길이 | 배트 트래킹 규정 타자 209명 | 6.8 | 7.35 | 7.8 (ft) |
| 스퀘어드업% (스윙 대비) | 같음 | 20.0% | 25.0% | 31.7% |
| 포심 익스텐션 | 포심 300구 이상 투수 270명 | 6.0 | 6.5 | 6.9 (ft) |
| 팔 각도 | 팔 각도 리더보드 투수 276명 | 23.4° | 39.1° | 51.5° |
| 액티브 스핀 (구종별 가운데) | 액티브 스핀 리더보드(50구 이상) | 포심 90.5%, 싱커 87.2%, 체인지업 90.0%, 스플리터 85.6%, 커브 73.3%, 스위퍼 50.5%, 커터 47.0%, 슬라이더 31.7% | | |

- 커스텀 리더보드: https://baseballsavant.mlb.com/leaderboard/custom?year=2026&type=batter&min=q (투수는 `type=pitcher`). 배트 트래킹 선수 단위는 `type=batter`.
- 어택 디렉션(약 15° 당겨 치는 쪽 ~ 10° 밀어 치는 쪽), 스윙 틸트(약 20° ~ 50°), 스윙 길이(6ft 조금 아래 ~ 8.5ft 넘게)의 시즌 범위는 MLB 용어집 설명이다.

### 정의 (2026-10-28 원문 대조)

- **출루율**: (안타 + 볼넷 + 사구) ÷ (타수 + 볼넷 + 사구 + 희생플라이). 실책·야수선택·낫아웃 출루는 넣지 않고, 희생번트는 분모에서도 뺀다. Branch Rickey와 Allan Roth가 1940~50년대에 만들었고 1984년에 공식 기록이 됐다. FanGraphs는 출루율이 타율보다 평균 60포인트쯤 높고, 500타석쯤 지나야 앞으로를 예측한다고 적었다. https://www.mlb.com/glossary/standard-stats/on-base-percentage , https://library.fangraphs.com/offense/obp/
- **장타율**: (1루타 + 2루타×2 + 3루타×3 + 홈런×4) ÷ 타수. 볼넷·사구는 들어가지 않는다. https://www.mlb.com/glossary/standard-stats/slugging-percentage
- **ISO**: 장타율 − 타율 = (2루타 + 3루타×2 + 홈런×3) ÷ 타수. 구장·리그 보정이 없고, 550타석쯤 지나야 예측력이 생긴다(FanGraphs). https://www.mlb.com/glossary/advanced-stats/isolated-power , https://library.fangraphs.com/offense/iso/
- **BB%**: 타자는 볼넷 ÷ 타석, 투수는 볼넷 ÷ 상대 타자. 타자 BB%는 120타석쯤이면 의미가 생긴다. https://www.mlb.com/glossary/advanced-stats/walk-rate , https://library.fangraphs.com/offense/rate-stats/
- **K-BB%**: K% − BB%. FanGraphs Library의 K-BB% 주소(/pitching/k-bb/)는 페이지가 없어서, 정의는 투수 비율 지표 페이지(https://library.fangraphs.com/pitching/rate-stats/)와 Stuff+ 입문서(K-BB%가 남은 시즌 예측에 강하다는 설명)를 출처로 둔다.
- **ERA+**: 리그 평균자책점(구장 보정) × 100 ÷ 평균자책점. 100이 평균이고 클수록 좋다. MLB.com 편집부가 쓴 항목이다. https://www.mlb.com/glossary/advanced-stats/earned-run-average-plus
- **WHIP**: (볼넷 + 피안타) ÷ 이닝. 사구, 실책, 야수선택 출루는 넣지 않는다. 1979년 Daniel Okrent가 처음엔 ‘innings pitched ratio’라는 이름으로 만들었다. FanGraphs는 분모가 이닝이라 피출루율보다 거칠다고 적었다. https://www.mlb.com/glossary/standard-stats/walks-and-hits-per-inning-pitched , https://library.fangraphs.com/pitching/whip/
- **발사각**: 타구가 배트를 떠나는 수직 각도. 땅볼 10° 미만, 라인드라이브 10~25°, 뜬공 25~50°, 팝업 50° 초과. 타자 평균에서 번트는 뺀다. https://www.mlb.com/glossary/statcast/launch-angle
- **스위트 스팟**: 발사각 8~32°인 타구. Savant 리더보드 이름은 LA SwSp%. https://www.mlb.com/glossary/statcast/sweet-spot
- **체이스%**: 존 밖 투구에 스윙한 비율(존 밖 스윙 ÷ 존 밖 투구). FanGraphs의 O-Swing%와 계산은 같지만 존 정의가 다르다. https://library.fangraphs.com/offense/plate-discipline/ (MLB 용어집의 chase-rate, whiff-rate 주소는 빈 틀이었다)
- **헛스윙%(Whiff%)**: 헛스윙 ÷ 스윙. 헛스윙 ÷ 전체 투구는 SwStr%로 다르다(FanGraphs가 둘을 헷갈리지 말라고 적었다).
- **스프린트 스피드**: 가장 빠른 1초 구간의 초당 피트. 2017년 도입, 2018년에 타자의 1루 전력 질주를 더했다. 두 베이스 이상 달린 주루(장타 때 2루 주자는 제외)와 약한 땅볼 때 1루까지 달린 것 가운데 빠른 쪽 약 3분의 2를 평균한다. 30ft/s 이상이면 볼트. https://www.mlb.com/glossary/statcast/sprint-speed
- **송구 속도(Arm Strength)**: 한 플레이에서 가장 빠른 송구 속도(놓는 순간이 최고). 리더보드는 ‘전력 송구’ 평균으로, 1루수는 상위 1%, 2·3루수와 유격수는 상위 5%, 외야수는 상위 10%를 평균한다. 2020년 Hawk-Eye부터. 포수는 팝 타임 리더보드에 상위 10%로 따로 있다. https://www.mlb.com/glossary/statcast/arm-strength
- **팝 타임**: 공이 포수 미트에 닿은 순간부터 송구가 베이스 한가운데에 닿을(닿았을) 때까지. 풋워크, 빼는 시간(exchange), 송구 속도가 합쳐진 값이다. https://www.mlb.com/glossary/statcast/pop-time , https://baseballsavant.mlb.com/leaderboard/poptime
- **xBA**: 비슷한 타구 속도·발사각(약한 땅볼과 빗맞은 타구에는 스프린트 스피드도)의 타구가 2015년 이후 안타가 된 비율. 삼진은 실제 값을 더한다. 2017~18년의 Hit Probability가 2019년에 이 이름으로 바뀌었다. https://www.mlb.com/glossary/statcast/expected-batting-average
- **xERA**: xwOBA를 평균자책점 눈금으로 1:1 바꾼 값. 예측용이라기보다, 실제 ERA와 크게 다르면 들여다볼 신호라고 적었다. 리그 평균 xERA는 Savant에서 찾지 못해 수치 기준을 붙이지 않았다. https://www.mlb.com/glossary/statcast/expected-era
- **스윙 길이**: 배트 트래킹이 잡히기 시작한 순간(대개 접촉 150ms 전)부터 접촉까지 배트 머리가 3차원으로 움직인 거리의 합(ft). 2024년 첫 달에 평균보다 짧은 스윙은 헛스윙% 19%, 긴 스윙은 30%였다. https://www.mlb.com/glossary/statcast/swing-length
- **스퀘어드업**: 배트 스피드와 투구 속도로 낼 수 있는 최대 타구 속도 대비 실제 타구 속도. 80% 이상이면 스퀘어드업 스윙. 최대치는 배트 끝에서 4~9인치(스위트 스팟)에 맞았을 때만 나온다. 위 ‘정의’의 블라스트 항목과 같은 출처.
- **어택 디렉션**: 접촉 순간(헛스윙이면 배트와 공이 지나친 지점) 스위트 스팟이 좌우로 움직이던 방향. 홈에서 중견수 쪽 직선을 0°로 ‘당겨 치는 쪽(pull)’, ‘밀어 치는 쪽(oppo)’으로 적는다. 타이밍에 따라 크게 바뀐다. https://www.mlb.com/glossary/statcast/attack-direction
- **스윙 틸트(Swing Path Tilt)**: 접촉 직전 40ms 동안 배트가 그린 궤적이 땅과 이루는 각도. 0°는 완전히 평평, 90°는 골프 스윙. 좋고 나쁨이 아니라 스윙의 종류이고, 높은 공에는 평평해지고 낮은 공에는 가팔라진다. https://www.mlb.com/glossary/statcast/swing-path-tilt
- **익스텐션**: 투수판(홈에서 60피트 6인치)보다 몇 피트 앞에서 공을 놓았는지. 키가 크고 팔이 길수록 길다. 체감 구속에 들어간다. https://www.mlb.com/glossary/statcast/extension
- **팔 각도**: 공을 놓는 순간 던지는 쪽 어깨와 공을 이은 선이 수평선과 이루는 각도. 0°는 수평(사이드암), 90°는 완전히 위. 2020년 데이터부터 있다. 2024년 9월 Baseball Savant에 공개됐다(MLB.com 2024-09-25 기사 ‘newly released arm angle metrics’). 같은 기사에서 2024년 평균 릴리스 높이는 5.8피트. https://baseballsavant.mlb.com/leaderboard/pitcher-arm-angles , https://www.mlb.com/news/how-arm-slot-and-arm-angle-affect-pitches
- **FRV**: Statcast 수비 지표를 득점으로 바꿔 더한 값, 2018년부터(지표마다 2016년부터). 환산: OAA 1아웃 = 외야 0.9점·내야 0.75점, 송구 1점 = 1점, 블로킹 1개 = 0.25점, 프레이밍 1스트라이크 = 0.125점, 포수 송구 도루 저지 1개 = 0.65점, 병살 1개 = 0.4점, 1루수 포구 OAA 1개 = 0.75점. 2026년 10월부터 포수의 ABS 챌린지 가치도 들어간다(Savant 변경 기록 2026-10-08). https://www.mlb.com/glossary/statcast/fielding-run-value , https://baseballsavant.mlb.com/leaderboard/fielding-run-value , https://baseballsavant.mlb.com/changelog/2026-10-08-abs-leaderboard-update-frv
- **블로킹(Blocks Above Average)**: 투구마다 위치, 속도, 무브먼트, 포수 위치, 좌우로 폭투·포일이 될 확률을 매기고, 실제 폭투+포일과 기대치의 차이를 센다. 확률 10%짜리를 막으면 +0.10. 경기당 평균 40번의 블로킹 기회 기준 비율도 있다. 1개 = 0.25점. https://baseballsavant.mlb.com/leaderboard/catcher-blocking (MLB 용어집 catcher-blocking 주소는 빈 틀)
- **프레이밍**: 존 안팎 구역별 루킹 스트라이크 확률 모델로, 1스트라이크 = 0.125점. 섀도 존은 존 안쪽 공 하나 폭부터 바깥쪽 공 하나 폭까지. 2025년에 존과의 거리를 반영하도록 모델을 고쳤고, 새 모델은 2018년부터 있다. 2026년 ABS 이후에는 심판의 첫 판정으로 프레이밍을 매기고, 챌린지로 바뀐 몫은 ‘챌린지 기술’로 따로 센다. https://www.mlb.com/glossary/statcast/catcher-framing , https://baseballsavant.mlb.com/catcher_framing , https://baseballsavant.mlb.com/abs-metrics-documentation
- **주루 득점 가치(Baserunning Run Value)**: 도루(도루·보크 진루 +0.2점, 도루 실패·견제사 −0.45점, 투수·포수에 따른 성공 확률)와 도루가 아닌 추가 진루(주자 속도, 외야수 어깨, 위치, 거리로 성공 확률)를 합친 값. https://baseballsavant.mlb.com/leaderboard/baserunning-run-value (MLB 용어집 주소는 빈 틀)
- **RE24**: 아웃 수(0~2) × 주자 배치(8가지) = 24상황의 기대 득점으로, 타석 뒤 기대 득점 − 타석 전 기대 득점 + 그 타석의 득점. 리그 평균 0. 점수 차와 이닝은 보지 않는다. 도루·폭투 진루는 주자에게, 나머지는 타자와 투수에게만 준다. 수비는 모두 투수 몫. FanGraphs 예시 표(경기당 4.15점 환경)에서 무사 1루 0.831, 무사 1·3루 1.798. 9~10점 = 1승. https://library.fangraphs.com/misc/re24/
- **WPA**: 플레이 뒤 승리 확률 − 플레이 전 승리 확률. 타자와 투수가 정반대로 나눠 갖고, 이긴 팀 합계는 +0.5, 진 팀은 −0.5. 평균 0, +1 = 평균보다 1승. 예측력은 없다. 수비는 모두 투수 몫. https://library.fangraphs.com/misc/wpa/ , https://www.mlb.com/glossary/advanced-stats/win-probability-added
- **LI**: Tom Tango가 만든 지수. 이 타석에서 승리 확률이 얼마나 크게 움직일 수 있는지를 평균 상황과 견준 값으로 평균 1.0. 0.85 미만 낮음, 2.0 이상 높음. 실제 상황의 10%가 2를 넘고 60%가 1보다 낮다. 큰 순간에는 10 가까이 간다. https://library.fangraphs.com/misc/li/ , https://www.mlb.com/glossary/advanced-stats/leverage-index
- **BsR**: wSB(도루 득점) + UBR(도루가 아닌 주루) + wGDP(병살 회피). 리그 평균 0, 약 10점 = 1승, FanGraphs WAR의 주루 부분. 도루는 3분의 2쯤 성공해야 득이 된다. UBR은 2002년부터. https://library.fangraphs.com/offense/bsr/
- **DRS**: Baseball Info Solutions(BIS)가 사람 손으로 기록한 타구 위치·종류 데이터로(FanGraphs Library 기준. 지금 회사 이름은 확인하지 않았다), 같은 포지션 평균 대비 몇 점을 막았는지. 범위(rPM), 송구(rARM), 병살(rGDP), 번트(rBU), 홈런 훔치기(rHR, 1개 1.6점), 도루 억제(rSB) 등을 더한다. 사람이 위치를 기록해서 오차가 있다. https://library.fangraphs.com/defense/drs/ , https://www.mlb.com/glossary/advanced-stats/defensive-runs-saved
- **Location+**: 볼카운트와 구종을 보정해 공이 들어간 위치만 평가한다. 구속·무브먼트는 넣지 않는다. 구종마다 100이 평균. 400구쯤 지나야 안정된다. 투수 단위 표준편차는 선발 3.34, 불펜 5.87(2026-12-02 추가).
- **Pitching+**: Stuff+와 Location+의 가중 평균이 아니라, 공의 물리 특성·위치·볼카운트·타자 좌우를 함께 넣은 세 번째 모델. 공 하나 단위로 10점 = 1 표준편차이고, 투수 단위 표준편차는 선발 4.94, 불펜 6.61(2026-12-02 정정: 예전 기록의 ‘구종 단위’는 잘못). 남은 시즌 예측에서 작은 표본일 때 K-BB%보다 낫다고 적었다. 불펜은 약 250구, 선발은 약 400구부터 시즌 전 예상치보다 잘 맞힌다. 위 두 항목 모두 https://library.fangraphs.com/pitching/stuff-location-and-pitching-primer/
- **ABS 챌린지**: 2026시즌부터. 타자, 투수, 포수만 신청할 수 있고(감독·코치·다른 선수는 안 됨), 팀마다 경기당 2번으로 시작해 실패 두 번이면 더 못 한다. 연장전은 남은 챌린지 없이 이닝을 시작하는 팀만 그 이닝에 1번을 받는다(2026-12-25에 바로잡음). 존은 폭 17인치, 위는 선수 키(맨발)의 53.5%, 아래는 27%이고, 홈플레이트 앞이 아니라 한가운데를 지날 때 판정한다. 야수가 등판했을 때는 챌린지가 없다. KBO는 2024시즌에 각 나라 최상위 프로 리그 가운데 처음으로 ABS를 들였고 볼·스트라이크 판정 자체를 기계가 한다(Lee 외, arXiv 2407.15779 초록). Savant는 2026년 2월에 대시보드와 리더보드를 열었다. 챌린지 기회(신청할 수 있는 판정)는 전체 투구의 약 50%, ‘해 볼 만한’ 공은 약 5%라고 적었다. https://baseballsavant.mlb.com/abs , https://baseballsavant.mlb.com/abs-metrics-documentation , https://baseballsavant.mlb.com/changelog/2026-02-26-abs-challenge-dashboard-leaderboard

## 2026-10-29 용어 그림

그림(`src/components/fig/terms/`)에 쓴 숫자는 위에 있는 값과 아래뿐이다. 나머지는 그림마다 ‘가상의 예’라고 밝혔다.

- **wOBA 2013 시즌 가중치**: 고의4구를 뺀 볼넷 0.690, 사구 0.722, 단타 0.888, 2루타 1.271, 3루타 1.616, 홈런 2.101. FanGraphs Library wOBA 페이지가 예로 든 식(2026-10-29 확인). 가중치는 해마다 다시 계산한다. https://library.fangraphs.com/offense/woba/
- 계산값(그림 설명에 계산값이라고 적었다):
  - 회전수: 2026 포심 평균 94.8mph, 2,314rpm, 익스텐션 6.5피트로 홈까지 54피트를 느려지지 않는다고 치면 0.39초, 약 15바퀴.
  - 주루 득점 가치: 도루 성공 +0.2점, 실패 −0.45점이면 본전 성공률은 0.45 ÷ 0.65 ≈ 69%.
  - RE24: FanGraphs 예시 표의 무사 1루 0.831 → 무사 1·3루 1.798, 득점 0이면 +0.967. (2026-12-02: FanGraphs 페이지의 예 그대로라 그림을 2사 2루 적시 단타로 바꿨다. 아래 ‘2026-12-02 3차 리뷰 대조’.)
  - ERA+: 2026 리그 평균자책점 4.17, 가상의 투수 3.34(구장 보정 없음)면 125.
  - LI: 실제 상황의 60%가 1보다 낮고 10%가 2를 넘으니 1~2는 30%.
- 옆에서 본 투구 그림의 포심은 2026 포심 평균 익스텐션(6.5피트), 2024 평균 릴리스 높이(5.8피트), 포심 평균 IVB(약 16인치, 2024)로 만든 가상의 길이다. 홈에서의 각도는 약 −5°로 2026 포심 평균(아래 −4.6°)보다 조금 가파르다. (2026-12-02 정정: 예전 기록의 ‘FanGraphs 글의 포심 평균 −4.8~−5.0°’는 글에 없다.)

## 2026-10-29 평균 시즌

평균 설명에 기준 시즌이 없던 넷(어택 앵글, IVB, VAA, 스프린트 스피드)을 원 자료로 다시 확인해 채웠다.

| 지표 | 2026 | 2025 | 출처 |
|---|---|---|---|
| 어택 앵글 | 10.1° | 10.0° | Baseball Savant 스윙 궤적 리그 행(`attack_angle` 10.12 / 10.03, 경쟁 스윙 297,747 / 297,284개). 같은 행의 이상적 어택 앵글(5~20°) 비율은 50.9% / 51.0% |
| 포심 IVB | 15.6인치 | 15.8인치 | Baseball Savant Statcast Search(포심, 정규시즌, 리그 단위)의 ‘Vertical Movement w/o Gravity’. 같은 행의 포심은 219,172 / 226,410개, 평균 구속 94.8 / 94.5mph, 릴리스 높이 5.77 / 5.82피트 |
| 포심 VAA | −4.6° (−4.645°) | −4.7° (−4.696°) | 계산값. 아래 |
| 스프린트 스피드 | Statcast 기준값 27.0ft/s, 2026 리더보드 선수 평균 27.4ft/s | | 위 ‘2026-10-28 새 용어 35개’와 같다. 27.0은 시즌 값이 아니라 Savant 리더보드 설명문이 적은 경쟁 주루의 MLB 평균이다 |

- VAA: Savant는 VAA를 리그 값으로 내지 않고, FanGraphs 본 사이트(Pitch Info VAA)는 이 환경에서 막혀 있다. 그래서 Statcast Search의 투구 단위 자료(CSV, 포심, 정규시즌)를 주 단위로 받아 투구마다 계산하고 평균했다. 2026은 219,172개, 2025는 226,410개로 위 IVB 행의 포심 수와 같다.
  - 식(FanGraphs ‘A Visualized Primer on Vertical Approach Angle’과 같은 방법): 투구 추적의 기준면 y = 50피트에서 홈 앞 y = 17/12피트까지, vy_f = −√(vy0² − 2·ay·(50 − 17/12)), t = (vy_f − vy0) ÷ ay, vz_f = vz0 + az·t, VAA = −arctan(vz_f ÷ vy_f).
  - 가운데 값도 −4.646° / −4.695°로 평균과 거의 같다. (2026-12-02 정정: 예전에 견준 ‘2021~2024년 글의 −4.8~−5.0°’는 확인되지 않은 값이라 뺐다.)
  - 주소: https://baseballsavant.mlb.com/statcast_search/csv?all=true&hfPT=FF%7C&hfGT=R%7C&hfSea=2026%7C&player_type=pitcher&game_date_gt=2026-04-01&game_date_lt=2026-04-07&type=details (날짜만 바꿔 가며 받았다)
- IVB: https://baseballsavant.mlb.com/statcast_search?hfPT=FF%7C&hfGT=R%7C&hfSea=2026%7C&player_type=pitcher&group_by=league&chk_stats_api_break_z_induced=on
- 어택 앵글: 위 ‘2026-10-28 새 용어 35개’의 스윙 궤적 리그 단위 주소(2025는 연도만 바꾼다).

## 2026-10-29 원문 대조 (7개)

2026-10-15 뒤로 원문을 다시 열지 않았던 BABIP, 블라스트, OAA, OPS, WAR, wRC+, xwOBA를 출처를 열어 대조했다. 다른 것은 WAR 눈금 이름 둘뿐이라 고쳤다.

- **BABIP**: 식 (H − HR) ÷ (AB − K − HR + SF), 투수 BABIP는 해마다 흔들리고 리그 평균으로 돌아간다, 타자는 리그 평균보다 본인 통산과 견준다, 라인드라이브가 안타가 잘 된다 — FanGraphs Library와 맞다. 2026 리그 BABIP는 Baseball-Reference 리그 평균 행으로 계산하면 .2896(2025 .2907)이라 .290이 맞다(FanGraphs Guts는 여전히 막혀 있다). https://library.fangraphs.com/pitching/babip/ , https://www.baseball-reference.com/leagues/majors/2026-standard-batting.shtml
- **블라스트**: 스퀘어드업 % × 100 + 배트 스피드 ≥ 164(두 값의 평균 82 이상), 2024시즌 경쟁 스윙의 10%·타구의 27% — MLB 용어집. 스퀘어드업은 낼 수 있는 최대 타구 속도의 80% 이상 — 용어집. 배트 스피드는 배트 끝에서 6인치, 경쟁 스윙은 가장 빠른 90% + 60mph 이상이면서 타구 90mph 이상, 빠른 스윙 75mph, 자료는 2023시즌 후반기부터 — Savant 배트 트래킹 리더보드. 공개는 MLB.com 기사(‘What you need to know about Statcast bat tracking’)의 게시일 2024-05-13.
- **OAA**: 2020년 전에는 외야만, 외야는 포구 확률(필요 거리, 시간, 방향, 2018년부터 펜스 근처), 내야는 공까지 거리·시간·주자가 가는 베이스까지 거리·타자 주력 — MLB 용어집(OAA, Catch Probability). 포구 확률 25% 공을 잡으면 +0.75, 놓치면 −0.25는 용어집의 75% 예(+.25 / −.75)와 같은 계산이다(2026-12-02: 용어집 예를 뒤집은 것이라 본문 예를 35%로 바꿨다). 송구와 프레이밍은 OAA가 아니라 Fielding Run Value의 다른 항목이다 — FRV 용어집. 눈금(−10 약함, +5, +10, +15 리그 최상위)은 2026 Savant OAA 리더보드 규정 수비수 273명의 분포(하위 10% −8, 가운데 0, 상위 10% +10, 상위 5% +15, 최고 +26)와 맞는다.
- **OPS**: OBP + SLG, 두 식, 출루율 1포인트가 장타율의 약 1.8배, OPS+는 리그·구장 보정 100 기준 — FanGraphs Library. 경험칙 표 Excellent 1.000 / Great .900 / Above Average .800 / Average .710 / Below Average .670 / Poor .600 / Awful .570이 눈금(.600 / .700 / .800 / .900 / 1.000)과 맞다. 2026 리그 OPS는 Baseball-Reference 리그 평균 행 .719(출루율 .318 + 장타율 .400, 2025 .719)라 ‘대략 .700 언저리’가 맞다.
- **WAR**: 타격·주루·수비 득점 + 포지션 보정 + 리그 보정 + 대체 수준 득점을 승당 득점으로 나눈다, fWAR 투수는 FIP, Baseball-Reference는 실제 실점, 수비와 포지션 보정이 가장 불확실하다, 6.4와 6.1은 구분할 수 없다 — FanGraphs Library. 승당 득점은 ‘보통 9~10, 흔히 10점 = 1승’이고 득점 환경에 따라 달라진다(포지션 선수 WAR 페이지, 리그 9이닝당 득점 × 1.5 + 3). 2026 리그 경기당 득점 4.48(Baseball-Reference)이면 약 9.7이다(계산값). 경험칙 표가 Scrub 0~1 / Role Player 1~2 / Solid Starter 2~3 / Good Player 3~4 / All-Star 4~5 / Superstar 5~6 / MVP 6+라서, 눈금 4를 ‘핵심 주전’에서 ‘올스타급’(All-Star)으로, 5를 ‘올스타급’에서 ‘슈퍼스타급’(Superstar)으로 고쳤다.
- **wRC+**: wOBA → wRAA → 구장·리그 보정 → 투수를 뺀 리그 평균 대비 × 100, 포지션은 보정하지 않는다 — FanGraphs Library. 경험칙 표(Excellent 160 / Great 140 / Above Average 115 / Average 100 / Below Average 80 / Poor 75 / Awful 60)가 눈금과 맞다.
- **xwOBA**: 타구 속도·발사각, 2019년부터 ‘topped’·약한 타구에 시즌 스프린트 스피드, 2015년 이후 비슷한 타구의 결과, 볼넷·삼진·사구는 실제 값, 투수에게도 쓴다 — MLB 용어집. 대부분의 타구는 속도와 발사각만 쓴다고 적혀 있어 ‘타구 방향과 구장이 없다’와 맞는다.

## 2026-11-12 KBO 리그 평균

KBO 정규시즌 리그 합계(10팀, 팀당 144경기). Baseball-Reference의 KBO 리그 페이지 ‘League Totals’ 행에서 읽고, 2026년은 KBO 기록실 팀 기록의 정규시즌 합계와 대조했다(타석 56,732, 타율 .268, 평균자책점 4.66, 이닝 12,760⅔, 피홈런 1,366, 볼넷 5,319, 삼진 11,054가 같다).

| 지표 | 2026 | 2025 | 어떻게 |
|---|---|---|---|
| 타율 | .268 | .262 | 리그 합계 행 |
| 출루율 | .346 | .338 | 같음 |
| 장타율 | .404 | .389 | 같음 |
| OPS | .751 | .727 | 같음 |
| ISO | .136 | .127 | 계산: 장타율 − 타율 (루타·안타·타수) |
| BABIP | .317 (.3171) | .312 (.3122) | 계산: (H − HR) ÷ (AB − K − HR + SF) |
| BB% | 9.4% (9.38) | 9.1% (9.15) | 계산: 볼넷 ÷ 타석 |
| K% | 19.5% (19.48) | 19.7% (19.69) | 계산: 삼진 ÷ 타석 |
| K-BB% | 10.1% | 10.5% | 계산: (삼진 − 볼넷) ÷ 타석 |
| 평균자책점 | 4.66 | 4.31 | 리그 합계 행 |
| WHIP | 1.46 (1.457) | 1.40 (1.405) | 리그 합계 행 |
| 수비율 | .982 | .980 | 리그 합계 행 |
| FIP 상수 | 약 3.55 | 약 3.43 | 계산: 리그 ERA − (13×HR + 3×(BB + HBP) − 2×K) ÷ IP. KBO가 공표하는 값이 아니다 |
| 경기당 득점 | 5.07 | 4.73 | 리그 합계 행 |

- 2026: https://www.baseball-reference.com/register/league.cgi?id=163dcec5 , 2025: https://www.baseball-reference.com/register/league.cgi?id=4e296e3b
- KBO 기록실: https://www.koreabaseball.com/Record/Team/Hitter/Basic1.aspx , https://www.koreabaseball.com/Record/Team/Pitcher/Basic1.aspx (시리즈를 ‘KBO 정규시즌’으로 바꿔야 한다. 처음 열면 한국시리즈다)
- 같은 페이지의 2026 MLB OPS는 Baseball-Reference 리그 평균 행 .719(2025 .719)다. OPS의 수치 기준에 MLB 평균으로 넣었다.
- KBO 값을 넣지 못한 것: 타구·투구 추적 지표(KBO는 리그 단위 공개 자료가 없다), wOBA·wRC+·WAR(계산처마다 가중치와 방식이 다르고 STATIZ는 이 환경에서 열리지 않는다), xFIP·SIERA(뜬공·땅볼 자료가 필요하다).

## 2026-11-12 새 용어 2개

- **퀄리티 스타트**: 선발 투수가 6이닝 이상 던지고 자책점 3점 이하. 1985년 필라델피아 인콰이어러의 존 로(John Lowe)가 만들었고, 퀄리티 스타트를 하고 진 경기를 ‘tough loss’, 못 하고 이긴 경기를 ‘cheap win’이라고 불렀다. 6이닝 3자책점 = 평균자책점 4.50은 계산값. https://www.mlb.com/glossary/standard-stats/quality-start
- **파크 팩터**: 가장 단순한 계산은 한 팀의 홈구장 경기에서 양 팀이 낸 점수 ÷ 그 팀의 원정 경기에서 양 팀이 낸 점수, 홈과 원정의 상대가 다르면 조금 보정(MLB 용어집 ‘Ballpark Factor’). Statcast 파크 팩터는 100이 평균이고, 타자와 투수마다 좌우를 나눠 그 구장과 다른 구장의 결과를 견준다. 리더보드는 3시즌(2024–2026)을 묶어 보이고 득점·홈런·2루타·3루타·삼진 등 항목마다 값이 있다(Savant). FanGraphs는 5년 회귀 값을 쓰고 절반으로 줄여 보인다(‘105면 득점이 10% 더’), 선수가 홈에서 절반만 뛰기 때문에 보정에는 절반만 쓴다(FanGraphs Library). https://www.mlb.com/glossary/advanced-stats/park-factor , https://baseballsavant.mlb.com/leaderboard/statcast-park-factors , https://library.fangraphs.com/principles/park-factors/
- 열리지 않은 것: MLB 용어집의 runner-in-scoring-position, batting-average-against 페이지(빈 틀), KBO 기록실 팀 세부 기록(Basic2, 오류 페이지). 그래서 득점권 타율과 피안타율은 쓰지 않았다.

## 2026-11-19 리뷰 대조

내용 리뷰가 짚은 곳을 원문과 다시 대조했다. 원문을 연 용어 9개(프레이밍, DRS, RE24, LI, 퀄리티 스타트, CSW%, 배럴, IVB, BABIP)는 `checked`를 이날로 올렸다.

- 외부 문장을 옮긴 곳(‘지켜야 할 것’ 위반)을 다시 썼다.
  - 프레이밍: 1-0 카운트를 거친 타석 OPS .806, 0-1 .607(2025 MLB)은 MLB 용어집 문장을 옮긴 것이었다. 숫자는 맞아서 용어집을 출처로 밝히고 문장을 새로 썼다. https://www.mlb.com/glossary/statcast/catcher-framing
  - DRS: 용어집의 중견수 예(비슷한 타구를 60% 잡음, +0.4·−0.6)를 숫자만 바꿔 쓰고 있었다. 숫자 없는 설명으로 바꿨다. UZR과의 차이(난이도를 DRS는 그해, UZR은 여러 해 자료로 매김, 투수·포수 항목은 DRS만)는 FanGraphs Library DRS 페이지와 맞다. https://www.mlb.com/glossary/advanced-stats/defensive-runs-saved , https://library.fangraphs.com/defense/drs/
  - RE24: FanGraphs의 ‘주자 없을 때 2루타 약 .2점, 만루 2루타 약 2.5점’ 예를 옮긴 것이었다. 같은 페이지의 기대 득점표(경기당 4.15점)로 직접 계산한 값으로 바꿨다(계산값): 2사 주자 없음 0.095 → 2사 2루 0.305 = +0.21, 2사 만루 0.736 → 2사 2루 0.305 + 3점 = +2.57. 표의 무사 만루는 2.282, 1사 만루 1.520, 2사 만루 0.736이라 ‘만루에 올라와 다 막으면 +2.282’는 무사 만루로 고쳤다. https://library.fangraphs.com/misc/re24/
  - LI: FanGraphs의 ‘9회 말 1점 차 > 3회 1점 차’ 장면을 바꿨다. 1.0 보통, 2.0 이상 높음, 0.85 아래 낮음, 2를 넘는 상황 10%, 1보다 낮은 상황 60%는 FanGraphs가 든 값이라 출처를 밝혔다. https://library.fangraphs.com/misc/li/
  - 퀄리티 스타트: 첫 문장이 용어집 문장(‘A starting pitcher has two jobs’)을 따라가서 바꿨다. 6이닝 3자책점 = 평균자책점 4.50은 2026 MLB(4.17)보다 높고 2026 KBO(4.66)보다 낮다. https://www.mlb.com/glossary/standard-stats/quality-start
- 근거 기록이 없던 눈금 구간을 원 자료로 다시 정했다.
  - CSW%: Pitcher List 소개 글(2019)의 선발 한 경기 구간은 20~25% Poor, 25~30% Okay, 30~35% Good, 35~40% Excellent이고, 같은 글이 선발은 30%가 아주 좋지만 한 이닝을 던지는 불펜은 30%가 평균보다 조금 낮다고 적었다. 25·30은 이 표와 맞고, 근거가 없던 32 ‘지배적’은 뺐다. https://pitcherlist.com/csw-rate-an-intro-to-an-important-new-metric
  - 아래 셋은 2026 Baseball Savant 선수 분포(하위 10%, 가운데, 상위 10%, 계산값)로 바꿨다.

| 지표 | 대상 | 하위 10% | 가운데 | 상위 10% |
|---|---|---|---|---|
| 배럴 (타구 대비) | 규정 타석 타자 135명 | 3.5% | 8.8% | 13.7% |
| BABIP | 같음 | .258 | .292 | .336 |
| 포심 IVB | 포심 300구 이상 투수 267명 | 12.8 | 16.0 | 18.4 (인치) |

  - 배럴·BABIP: https://baseballsavant.mlb.com/leaderboard/custom?year=2026&type=batter&min=q&selections=pa,barrel_batted_rate,babip
  - IVB: https://baseballsavant.mlb.com/leaderboard/pitch-movement?year=2026&pitch_type=FF (`pitcher_break_z_induced`, 포심 300구 이상만)
  - 그 밖의 BABIP: FanGraphs Library는 리그 BABIP가 늘 .300 언저리이고 투수는 긴 기간으로 보면 .290~.310 밖이 드물다고 적었다(.260·.320은 가상의 예로만 나온다). https://library.fangraphs.com/pitching/babip/
  - VAA의 −3.5 ‘매우 평평함’은 근거가 없어 뺐다. (2026-12-02 정정: 남겨 둔 −4 평평, −5.5 가파름도 FanGraphs 글에 없어서 뺐다.)
  - Stuff+의 ‘120 엘리트’ 등 등급 이름은 입문서에 없다. 입문서에 있는 ‘구종 단위 10점 = 1 표준편차’로 눈금을 바꿨다(Location+·Pitching+와 같다). (2026-12-02 정정: 입문서의 ‘pitch level’은 구종이 아니라 공 하나 단위다. 눈금을 투수 단위 표준편차로 다시 그었다.)
  - 헛스윙%의 SwStr% 평균 9.5%는 FanGraphs Library 타석 규율 페이지의 평균 표(BIS 자료, 시즌 표기 없음)에 있다. https://library.fangraphs.com/offense/plate-discipline/
  - wOBA 본문의 ‘최근 가중치’(0.7, 0.9, 1.25, 1.6, 2.0)는 확인한 기록이 없어 위 2013 시즌 가중치로 바꿨다.
- SIERA 그림의 항(FanGraphs 판, Matt Swartz ‘New SIERA, Part Two’의 계수 표): 타석당 삼진, 삼진², 볼넷, 볼넷², 순땅볼(땅볼 − 뜬공), ±순땅볼²(땅볼이 많으면 +, 적으면 −), 삼진×볼넷, 삼진×순땅볼, 볼넷×순땅볼, 상수. Baseball Prospectus 판에는 볼넷²와 삼진×볼넷이 없다. https://blogs.fangraphs.com/new-siera-part-two-of-five-unlocking-underrated-pitching-skills/
- 리그·시즌을 밝혔다: BB%(2026 MLB 8.9%, KBO 9.4%), K-BB%(MLB 13.3%, KBO 10.1%), OPS(MLB .719, KBO .751), 출루율 − 타율(2026 MLB .318 − .244 = 74포인트, KBO .346 − .268 = 78포인트), 어택 디렉션 2.1°·스윙 틸트 32.3°·스윙 길이 7.32ft(위 2026-10-28 표의 2026 MLB 리그 행).

## 2026-12-02 3차 리뷰 대조

3차 내용 리뷰(2026-11-26)가 짚은 곳을 원문과 다시 대조했다. 원문을 다시 열어 숫자와 정의를 확인한 용어 10개(Stuff+, Location+, Pitching+, RE24, WPA, LI, 블로킹, OAA, DRS, SIERA)는 `checked`를 이날로 올렸다. 다른 용어는 글만 고쳤거나 일부 숫자만 확인해서 날짜를 그대로 둔다.

- **Stuff+·Location+·Pitching+** (FanGraphs Library 입문서, Owen McGrattan, 2023-03-10): ‘10 points … is a standard deviation on the pitch level. Once those numbers are summed up, the spread changes.’ 여기서 pitch level은 공 하나 단위다. 예전 기록과 본문의 ‘구종 단위’는 잘못 읽은 것이었다.
  - 투수 단위 표준편차(선발 / 불펜): Stuff+ 12.16 / 17.02, Location+ 3.34 / 5.87, Pitching+ 4.94 / 6.61. 눈금을 평균 ± 선발 1 표준편차로 다시 그었다(계산값): Stuff+ 88 / 112(범위 70~130), Location+ 97 / 103(범위 90~110), Pitching+ 95 / 105(범위 85~115).
  - 공 하나 단위 구종별 Stuff+ 평균(표준편차): 포심 99.2(18.3), 체인지업 87.2(16.4), 커브 105.5(16.8), 커터 102.1(14), 너클 커브 110.3(16.4), 싱커 92.5(13.6), 슬라이더 110.8(15.6), 스플리터 109.6(30.2). Pitching+ 구종별 표준편차는 6.2~10.3. Location+는 구종마다 100에 맞춰 표가 없다.
  - 계산값: 선발 Stuff+ 120은 (120 − 100) ÷ 12.16 ≈ 1.6 표준편차. 체인지업 120은 (120 − 87.2) ÷ 16.4 = 2.0, 슬라이더 120은 (120 − 110.8) ÷ 15.6 ≈ 0.6.
  - axis differential은 ‘회전만으로 예상한 움직임과 seam-shifted wake가 더해진 실제 움직임의 차이’다. 주 패스트볼과의 회전축 차이가 아니다. 주 패스트볼은 그 경기에서 가장 많이 던진 패스트볼이다.
  - 투수 전체 점수를 ‘던진 비중대로’ 합친다는 말은 입문서에 없어 뺐다.
  - 입문서의 2-0 / 1-2 슬라이더 예, 사람이 기록한 의도 자료가 예측에 보탬이 되지 않았다는 문장, ‘공 하나에는 위치가 구위보다 중요하다’는 문장을 거의 옮긴 Location+ 본문을 새로 썼다(3-0 / 0-2의 한가운데 포심).
  - 그림(`ModelInputs.astro`, 이 작업에서 고치지 않음)의 ‘회전축 차이 / gaps from … spin axis’도 axis differential을 잘못 옮긴 것이다.
- **VAA** (FanGraphs, Alex Chamberlain ‘A Visualized Primer on Vertical Approach Angle’, 2022): VAA를 정하는 주된 것은 구속, 투구 높이, 릴리스 포인트다. 높이를 보정한 ‘VAA Above Average’는 구종 안에서 정규분포에 가깝고, 포심의 표준편차 칸은 −3σ −1.5°, −2σ −1.0°, −1σ −0.5°, +1σ +0.5°, +2σ +0.9°, +3σ +1.4°다. 높이 보정 VAA가 평균보다 높으면 구속이 빠르거나 릴리스 포인트가 낮다고 적었다. 원래 각도로는 ‘−5.0°만으로는 알 수 있는 게 적다’는 예만 있고 구간은 없다.
  - 눈금: 근거가 없던 −5.5 ‘가파름’, −4.0 ‘평평함’을 빼고, 2026 평균(−4.6°)에서 0.5°씩 떨어진 −5.1, −4.1을 ‘평균보다 0.5° 가파름·평평함’으로 적었다(계산값). 같은 높이로 던진 공끼리 견줄 때의 뜻이라고 메모에 밝혔다.
  - 본문의 ‘긴 익스텐션이 평평한 각도를 만든다’는 글에 없어서 뺐다.
  - 2026 평균 −4.6°(투구 단위 자료로 계산)는 이번에 다시 계산하지 않았다. 그래서 VAA의 `checked`는 그대로다.
- **IVB**: 눈금 분포를 2026 Savant 포심 무브먼트 리더보드로 다시 계산했다. 포심 300구 이상 투수 267명, 하위 10% 12.8, 가운데 16.0, 상위 10% 18.4인치로 같다. 이 리더보드를 출처에 더했다. https://baseballsavant.mlb.com/leaderboard/pitch-movement?year=2026&pitch_type=FF 리그 평균 15.6(Statcast Search)은 다시 확인하지 못해 `checked`는 그대로다.
- **RE24** (FanGraphs Library, 경기당 4.15점 예시 표): 무사 / 1사 / 2사 순으로 주자 없음 0.461 / 0.243 / 0.095, 1루 0.831 / 0.489 / 0.214, 2루 1.068 / 0.644 / 0.305, 1·2루 1.373 / 0.908 / 0.343, 3루 1.426 / 0.865 / 0.413, 1·3루 1.798 / 1.140 / 0.471, 2·3루 1.920 / 1.352 / 0.570, 만루 2.282 / 1.520 / 0.736. 페이지가 든 예(무사 1루 단타 +0.967, 2사 2루타 약 .2점·만루 2루타 약 2.5점, 무사 만루 불펜 +2.282 / −0.72, ‘9회 동점과 4회 7점 차’)를 쓰던 본문과 그림을 새 장면으로 바꿨다. 계산값:
  - 2사 2루 적시 단타, 타자 1루: 0.214 − 0.305 + 1 = +0.909(본문과 그림).
  - 1사 1·3루 병살타로 이닝 끝: 0 − 1.140 = −1.140(타자 아웃이 세 번째 아웃이라 3루 주자의 득점은 인정되지 않는다).
  - 무사 2루 → 땅볼 진루로 1사 3루: 0.865 − 1.068 = −0.203.
  - 1사 1·2루를 물려받은 불펜 투수: 병살로 끝내면 0.908 − 0 = +0.908, 2루타로 두 점을 준 뒤 이닝을 끝내면 0.908 − 2 = −1.092(투수의 RE24는 타석마다 타자 값의 반대이므로 합은 시작 기대 득점 − 실점 − 끝 기대 득점 0).
- **WPA** (FanGraphs Library, MLB 용어집): 경기는 50%에서 시작한다(첫 타자 뜬공이면 홈 팀 50% → 약 52%), 타자와 투수가 정반대로 나눠 갖는다, 이긴 팀 선수 합 +0.5·진 팀 −0.5, 수비는 모두 투수 몫, +1 = 평균보다 1승, 예측력이 없다, 경험칙 표(주전 기준) +6.0 / +3.0 / +2.0 / +1.0 / 0.0 / −1.0 / −3.0이 눈금과 맞다. 페이지의 예(45% → 75% 홈런 +.30, 투수 −.30, ‘1-1 9회 홈런과 10-1 9회 홈런’)와 순서를 따르던 본문을 바꿨다. 쉬운 설명의 예는 이 용어 그림의 가상 경기(8회 말 2루타, 35% → 63%, +0.28)다.
- **LI** (FanGraphs Library): 평균 1, 0.85 아래 낮음, 2.0 이상 높음, 실제 상황의 10%가 2를 넘고 60%가 1보다 낮다, 큰 순간에는 10 가까이, pLI·phLI·gmLI·inLI·exLI의 뜻, 득점 환경에 따라 해마다 조금 바뀐다. 마지막 문장과 ‘대타·불펜’ 예를 옮긴 본문을 바꿨다.
  - 그림: FanGraphs가 준 경계는 1과 2뿐이라(0.85 미만의 비율은 없다) 묶음 이름을 ‘1 미만 12타석 / 1~2 6타석 / 2 이상 2타석’으로 바꾸고, 1 미만 12개 가운데 셋을 0.85~1(보통)에 놓았다. 예전 그림은 12개를 모두 0.85 아래에 두고 ‘낮음’이라 적어 60%가 낮은 레버리지인 것처럼 읽혔다.
- **블로킹** (Savant 포수 블로킹 리더보드): 공마다 폭투+포일 확률(투구 위치, 구속, 무브먼트, 포수 위치, 타자·투수 좌우), 실제와 기대의 차이, 경기당 40번 기준 비율, 1개 = 0.25점. 난이도는 막을 확률 95% 초과 Easy, 85~95% Medium, 85% 미만 Tough다. 페이지의 예(10%짜리 +0.10, 90%짜리 +0.90)와 입력 순서를 따르던 본문을 바꿨다.
  - 그림이 빠질 확률 10%인 공을 ‘쉬운 공’이라 했는데, 막을 확률 90%라 Savant 분류로는 Medium이다. 3%(막으면 +0.03, 빠뜨리면 −0.97)로 바꿨다. 본문 예: 빠질 확률 60%인 공을 막으면 +0.60, 빠뜨리면 −0.40. 어느 공이든 막았을 때와 빠뜨렸을 때의 차이는 p − (p − 1) = 1개.
- **OAA**: 2026 Savant OAA 리더보드(규정)를 CSV로 다시 받았다. 규정 수비수 273명(2루수 49, 유격수 46, 3루수 43, 중견수 41, 1루수 37, 좌익수 31, 우익수 26), 하위 10% −8, 가운데 0, 상위 10% +10, 하위 5% −10, 상위 5% +14(10-29 기록의 +15에서 조금 바뀜), 최저 −17, 최고 +26. 눈금은 그대로 두고, 메모를 ‘같은 포지션끼리’에서 ‘포지션 구분 없이 273명’으로 고쳤다. 본문 예(용어집 75% 예를 뒤집은 25%)를 35%로 바꿨다: 잡으면 1 − 0.35 = +0.65, 놓치면 −0.35.
- **DRS** (FanGraphs Library): 항목 rPM(범위), rARM(외야 송구), rGDP(병살), rBU(번트), rHR(홈런 훔치기, 1개 1.6점), rSB(도루 억제), 1~3년이면 꽤 믿을 만하다, BIS 자료, UZR과 난이도를 매기는 기간이 다르다. 경험칙 표는 +15 / +10 / +5 / 0 / −5 / −10 / −15로 읽힌다. 쉬운 설명의 ‘다들 잡는 공을 놓치면 크게 깎이고…’ 장면(OAA·블로킹과 되풀이)을 항목 설명으로 바꿨다.
- **SIERA** (Matt Swartz, ‘New SIERA, Part Two’): FanGraphs 판 계수 표에 ‘% innings as SP’ 0.367과 해마다 다른 연도 계수(2010 대비 −0.020 ~ +0.289)가 있다. 상수는 해마다 리그 평균자책점에 맞춰 바꾼다(2011년 −.210). 선발과 불펜을 다르게 다룬다고 적었다. 그림과 본문에 선발 이닝 비율을 더했다. 한국어 본문의 ‘식이 길어서 여기서는 구조만 적는다.’는 뺐다.
- **ABS 챌린지** (Savant ABS 지표 설명): 본전이 되는 확신은 0.2 ÷ (0.2 + 그 판정의 득점 가치), 득점 가치는 RE288로 정한다. 페이지의 예(0.3점 → 40%)를 쓰던 본문을 바꿨다. 계산값: 0.1점이면 0.2 ÷ 0.3 ≈ 67%, 0.8점이면 0.2 ÷ 1.0 = 20%. 챌린지 기회는 전체 투구의 약 50%, 해 볼 만한 공은 약 5%로 같다. ABS 대시보드(정규시즌)도 다시 열어 전체 10,557번 중 5,686번, 타자 4,765번 중 2,328번, 야수(포수·투수) 5,792번 중 3,358번이 뒤집힌 것을 확인했다. 포수와 투수를 나눈 값(58.6%, 39.7%)은 대시보드에서 따로 확인하지 못해 `checked`는 그대로다.
- **CSW%** (Pitcher List 소개 글, 2019): 시즌 값은 선발 10경기쯤에서 쓸 만해진다(‘becomes viable around a pitcher’s 10th start’). 선발 30%는 아주 좋지만 한 이닝 20구를 던지는 불펜의 30%는 평균보다 조금 낮다는 문장을 옮긴 쉬운 설명을 바꿨다. 리그 평균 27%(FanGraphs)는 다시 확인하지 못했다.
- **WHIP**: Baseball-Reference 2026 투구 리그 평균 행의 WHIP 1.304, MLB 용어집(사구·실책·야수선택 제외, 1979년 Daniel Okrent, 처음 이름 innings pitched ratio), FanGraphs Library(피출루율·피wOBA가 낫다, 경험칙 1.00 / 1.10 / 1.20 / 1.30 / 1.40 …)를 다시 열었다. 두 글의 순서와 표현을 따르던 본문을 바꿨다. KBO 평균은 다시 열지 않아 `checked`는 그대로다.
- **팝 타임** (MLB 용어집): 미트에 닿은 순간부터 베이스 한가운데까지, 한가운데 앞뒤에서 잡힌 송구는 송구 속도로 한가운데까지의 시간을 셈한다, 풋워크·exchange·송구 속도의 합. 용어집 문장을 따르던 본문 셋을 바꿨다. 2026 리더보드 숫자는 다시 계산하지 않았다.
- **익스텐션·액티브 스핀·송구 속도** (MLB 용어집): 정의는 같다. 용어집의 순서와 예(키 크고 팔 긴 투수, 미식축구 공, 달려오며 던지는 외야수, 세 번 튀는 송구)를 따르던 문장을 바꿨다. 익스텐션 계산값: 투수판에서 홈까지 60.5피트, 2026 포심 평균 6.5피트에서 놓으면 54피트, 7.0피트면 53.5피트라 약 0.9% 짧다.
- 검색 별칭: CSW%의 ‘헛스윙’, ‘루킹스트라이크’를 뺐다(헛스윙은 헛스윙%로, 루킹 스트라이크는 CSW%의 한국어 이름에 이미 있다). 헛스윙%에 ‘헛스윙’, ‘헛스윙 비율’, whiffs, swinging strike(s), K-BB%에 ‘삼진 볼넷’, ERA+에 era minus, K%에 k per 9, WPA에 clutch를 더했다.

## 2026-12-02 3차 리뷰 대조 (타격·스윙 지표 18개)

세 번째 내용 리뷰(2026-11-26)가 짚은 곳을 원문과 다시 대조했다. 원문을 다시 열어 숫자와 정의를 대조한 18개(스퀘어드업%, 어택 앵글, 어택 디렉션, 스윙 틸트, 스윙 길이, 발사각, 스위트 스팟%, 파크 팩터, 출루율, OPS, wRC+, BsR, 배럴, BABIP, 타율, xBA, 타구 속도, BB%)는 `checked`를 이날로 올렸다.

### 다시 받은 원 자료 (이날 다시 열었다)

- Baseball Savant 스윙 궤적 리그 행(CSV, 주소 끝에 `&csv=true`): https://baseballsavant.mlb.com/leaderboard/bat-tracking/swing-path-attack-angle?gameType=Regular&minSwings=q&seasonStart=2026&seasonEnd=2026&type=league (2025는 연도만 바꾼다)
  - 2026: `swing_tilt` 32.32, `attack_angle` 10.12, `attack_direction` −2.13(음수가 당겨 치는 쪽), `ideal_attack_angle_rate` 0.509, 경쟁 스윙 297,751
  - 2025: 32.22, 10.03, −1.76, 0.510, 297,284
- Baseball Savant 배트 트래킹 리그 행: https://baseballsavant.mlb.com/leaderboard/bat-tracking?minSwings=q&seasonStart=2026&seasonEnd=2026&type=league&gameType=Regular
  - 2026: 스퀘어드업 스윙 대비 24.73%, 접촉 대비 32.29%, 스윙 길이 7.320ft
  - 2025: 25.51%, 33.40%, 7.309ft
- Baseball Savant 배트 트래킹 규정 타자 209명: https://baseballsavant.mlb.com/leaderboard/bat-tracking?gameType=Regular&minSwings=q&seasonStart=2026&seasonEnd=2026&type=batter
  - 스퀘어드업(스윙 대비) 하위 10% 20.0 / 가운데 25.0 / 상위 10% 31.7, 스윙 길이 6.8 / 7.35 / 7.8ft (예전 기록과 같다)
- Baseball Savant 리그 페이지의 ‘MLB’ 행: https://baseballsavant.mlb.com/league?season=2026 , https://baseballsavant.mlb.com/league?season=2025
  - 2026: 타율 .244, 출루율 .318, 배럴 7.7%, 타구 속도 88.8mph, 발사각 13.9°, xBA .243, 스위트 스팟% 33.7
  - 2025: 타율 .245, 출루율 .315, 배럴 8.6%, 타구 속도 89.4mph, 발사각 13.5°, xBA .243, 스위트 스팟% 34.1
- Baseball Savant 커스텀 리더보드(규정 타석 135명):
  - 배럴·BABIP: https://baseballsavant.mlb.com/leaderboard/custom?year=2026&type=batter&min=q&selections=pa,barrel_batted_rate,babip — 배럴 3.5 / 8.8 / 13.7%, BABIP .258 / .292 / .336 (예전 기록과 같다)
  - 그 밖: https://baseballsavant.mlb.com/leaderboard/custom?year=2026&type=batter&min=q&selections=pa,on_base_percent,slg_percent,isolated_power,bb_percent,xba,sweet_spot_percent,oz_swing_percent,whiff_percent — 스위트 스팟% 30.4 / 34.3 / 38.7, xBA .224 / .255 / .283, BB% 5.7 / 9.2 / 13.2
- Baseball-Reference 리그 합계 행
  - MLB 2026: https://www.baseball-reference.com/leagues/majors/2026-standard-batting.shtml — 타율 .244, 출루율 .318, 장타율 .400, OPS .719. BB% = 16,337 ÷ 183,849 = 8.9%. BABIP = (39,849 − 5,575) ÷ (163,329 − 40,700 − 5,575 + 1,298) = .2896
  - MLB 2025: 출루율 .315, OPS .719, BB% = 15,379 ÷ 182,926 = 8.4%
  - KBO 2026: https://www.baseball-reference.com/register/league.cgi?id=163dcec5 — 타율 .268, 출루율 .346, OPS .751. BB% = 5,319 ÷ 56,732 = 9.4%. BABIP = (13,277 − 1,366) ÷ (49,548 − 11,054 − 1,366 + 437) = .3171
  - KBO 2025: https://www.baseball-reference.com/register/league.cgi?id=4e296e3b — 타율 .262, 출루율 .338, OPS .727. BB% = 5,123 ÷ 55,995 = 9.1%. BABIP = .3122
  - MLB 2026 투구: https://www.baseball-reference.com/leagues/majors/2026-standard-pitching.shtml — 득점 21,769, 이닝 43,079⅔(아웃 129,239)

### 용어별

- **스퀘어드업%**: MLB 용어집 ‘Squared-up Rate’(80% 이상이면 스퀘어드업, 최대 타구 속도는 배트 끝에서 4~9인치 안쪽에서만, 2024년 첫 달 스퀘어드업 타구 .371/.656, 아닌 타구 .126/.142)와 ‘Blasts’(스퀘어드업 비율 × 100 + 배트 스피드 ≥ 164)로 대조했다. https://www.mlb.com/glossary/statcast/squared-up , https://www.mlb.com/glossary/statcast/bat-tracking-blasts
  - 틀린 것: deep[2]의 ‘스퀘어드업에 빠른 스윙까지 겹친 타구는 블라스트’. 블라스트는 두 값의 합(≥ 164)으로 정하므로, 빠른 스윙(75mph 이상)이 아니어도 블라스트가 될 수 있고 빠른 스윙에 스퀘어드업이어도 아닐 수 있다. 가상의 예(70mph·94% = 164 → 블라스트, 80mph·82% = 162 → 아님)로 바꿨다.
- **어택 앵글**: MLB 용어집 ‘Attack Angle’, ‘Ideal Attack Angle’(이상적 범위 5~20°가 타자에게 가장 가치 있는 구간, 정타라면 각도가 높을수록 뜬공이 되기 쉽다). 2025년 5월 변경 기록, 2026년 6월 스윙 타이밍·Miss Distance 변경 기록도 맞다. https://www.mlb.com/glossary/statcast/attack-angle , https://www.mlb.com/glossary/statcast/ideal-attack-angle
  - 틀린 것: 흔한 오해의 답(‘배트 진입 각도가 공의 진입 각도(VAA)와 비슷할수록 정타 확률이 오른다’)은 출처 다섯 곳 어디에도 없고, 쓰인 대로면 부호도 맞지 않았다(포심 VAA는 2026 MLB −4.6°, 이상적 어택 앵글은 +5~20°). 용어집의 5~20°와 뜬공 이야기로 바꿨다.
- **어택 디렉션**: MLB 용어집 ‘Attack Direction’(중견수 쪽 0°, pull·oppo, 헛스윙이면 배트와 공의 길이 엇갈린 지점, 시즌 평균 약 15° pull ~ 10° oppo, 타이밍에 따라 크게 바뀐다)과 위 리그 행(2026 2.1° pull, 2025 1.8°). https://www.mlb.com/glossary/statcast/attack-direction
  - 고친 것: easy·deep 네 문단이 용어집을 차례대로 따라가고 있었다(‘가운데 0도 근처에 머무는 경우’는 용어집의 선수 예에서 온 문장). 우타자의 몸쪽·바깥쪽 공 장면, 리그 평균이 0이 아닌 뜻으로 다시 쓰고 범위는 용어집 출처를 밝혔다.
- **스윙 틸트**: MLB 용어집 ‘Swing Path (Tilt)’(0° 평평, 90° 골프, 시즌 평균 약 20~50°, 좋고 나쁨이 아니라 스윙의 종류, 높은 공 평평·낮은 공 가파름, 어택 앵글과의 차이)와 위 리그 행(2026 32.3°, 2025 32.2°). https://www.mlb.com/glossary/statcast/swing-path-tilt
  - 고친 것: easy[1], deep[0], deep[1]이 용어집 문장 순서를 따라갔다. 범위는 용어집 출처를 밝히고, ‘낮은 공을 많이 상대한 시즌’, ‘가파른 면에서도 접촉 순간은 수평일 수 있다’는 예로 다시 썼다.
- **스윙 길이**: MLB 용어집 ‘Swing Length’(배트 트래킹 시작(대개 150ms 전)부터 접촉까지 배트 머리의 3차원 이동 거리, 시즌 평균 6ft 조금 아래 ~ 8.5ft 넘게, 2024년 첫 달 짧은 스윙 .258/.359/헛스윙 19%, 긴 스윙 .235/.422/30%)와 위 리그 행·분포. https://www.mlb.com/glossary/statcast/swing-length
  - 고친 것: deep[2]가 용어집의 ‘겹치지만 완전하지 않다’를 따라갔다. 길이와 배트 스피드가 무엇을 재는지로 다시 썼다. 그림 설명의 ‘길면 배트 스피드를 내기 쉽다’는 출처가 없어 뺐다(용어집은 둘의 겹침이 완전하지 않다고만 적었다).
- **발사각**: MLB 용어집 ‘Launch Angle’(땅볼 10° 미만, 라인드라이브 10~25°, 뜬공 25~50°, 팝업 50° 초과, 타자 평균은 번트 제외, 투수 평균은 맞은 타구, 스위트 스팟 8~32°)와 Savant 리그 행(2026 13.9°, 2025 13.5°). https://www.mlb.com/glossary/statcast/launch-angle
  - 고친 것: easy[1], deep[1]이 용어집 문장을 따라갔다. 투수 쪽부터 쓰고 평균의 계산 범위는 출처를 밝혔다.
- **스위트 스팟%**: MLB 용어집 ‘Sweet Spot’(8~32°, Savant 표기 LA SwSp%, 하드히트%(95mph 이상)와 함께, 둘을 함께 보는 분류는 배럴)과 Savant 리그 행(2026 33.7%, 2025 34.1%), 규정 타석 분포. https://www.mlb.com/glossary/statcast/sweet-spot
  - 고친 것: easy[0](‘흔히 배트 중심에 맞았다고 할 때의…’)와 deep[0](‘용어집도 하드히트%와 함께 쓰라고 권한다… 배럴’)이 용어집 문장을 옮긴 것이었다. 가상의 약한 20° 타구 예로 다시 썼다.
- **파크 팩터**: MLB 용어집 ‘Ballpark Factor’(홈구장 경기 득점 ÷ 원정 경기 득점, 상대가 다르면 조금 보정), FanGraphs Library(5년 회귀, 절반으로 줄여 보임, 105 = 득점 10% 더, 보정에는 절반만), Savant 파크 팩터(100 평균, 타자·투수마다 좌우를 나눠 다른 구장과 견줌, `key_num_years_rolling` 3, 지금 2024–2026). https://www.mlb.com/glossary/advanced-stats/park-factor , https://library.fangraphs.com/principles/park-factors/ , https://baseballsavant.mlb.com/leaderboard/statcast-park-factors
  - 고친 것: deep[0]이 용어집 정의와 순서를 따라갔다. 정의는 수식에 있으므로, 팀 실력이 나눗셈에서 지워지는 까닭과 원정이 리그 나머지 구장의 섞음이라는 점으로 다시 쓰고 보정은 용어집 출처를 밝혔다. 검색 별칭 ‘PF’를 더했다.
- **출루율**: MLB 용어집 ‘On-base Percentage’(실책·야수선택·낫아웃 제외, 희생번트 제외, 1940~50년대 다저스의 Branch Rickey와 Allan Roth, 1984년 공식 기록), FanGraphs Library OBP(경험칙 표 .390 Excellent / .370 Great / .340 Above Average / .320 Average / .310 Below Average / .300 Poor / .290 Awful, 분모에 희생번트·타격방해 없음). 2026 MLB .318(2025 .315), KBO .346(2025 .338), 출루율 − 타율은 MLB 74포인트, KBO 78포인트. https://www.mlb.com/glossary/standard-stats/on-base-percentage , https://library.fangraphs.com/offense/obp/
  - 고친 것: easy[0](‘가장 기본적인 일은 아웃당하지 않는 것… 27개’)은 FanGraphs 첫 문장, deep[0]의 희생번트 이유(‘대개 벤치의 작전’)와 deep[1]의 역사 문장은 용어집 문장, ‘머니볼’ 구절은 FanGraphs 문장을 따라갔다. 이닝 단위 장면, 희생플라이가 출루율을 깎는 점으로 다시 쓰고, 희생번트의 이유와 머니볼 구절은 뺐다. 영어 검색 별칭 ‘on base’를 더했다(‘on-base’도 같은 이름으로 정규화된다).
- **OPS**: FanGraphs Library ‘OPS and OPS+’(출루율이 장타율보다 득점에 대략 두 배, ‘x1.8 to be exact’, 경험칙 표 1.000 / .900 / .800 / .710 / .670 / .600 / .570). 2026 MLB .719(2025 .719), KBO .751(2025 .727). https://library.fangraphs.com/offense/ops/
  - 틀린 것: deep[1]의 ‘1.7~1.8배쯤으로 보는 분석이 많다’는 출처가 없었다. ‘FanGraphs Library는 약 1.8배로 본다’로 고쳤다.
- **wRC+**: FanGraphs Library ‘wRC and wRC+’(야수 평균 100, 투수 제외 리그 wRC/PA로 나눔, 경험칙 표 160 Excellent / 140 Great / 115 Above Average / 100 Average / 80 Below Average / 75 Poor / 60 Awful). https://library.fangraphs.com/offense/wrc/
  - 틀린 것: 눈금 80의 이름이 ‘부진’(Poor)이었는데 표에서 80은 Below Average, Poor는 75다. ‘평균 이하’(Below average)로 고쳤다.
- **BsR**: FanGraphs Library ‘BsR’(BsR = wSB + UBR + wGDP, 도루 0.2점 고정, 도루 실패 runCS = 2 × 아웃당 득점 + 0.075, 성공률 약 3분의 2가 손익 경계, 0이 평균·9~10점이 1승, UBR은 2002년부터·그 전은 wSB만, 1950년대 전 도루 실패 기록은 믿기 어렵다). https://library.fangraphs.com/offense/bsr/
  - 틀린 것: 흔한 오해의 답(도루 40개·실패 25개 vs 20개·2개)은 FanGraphs의 예를 그대로 옮긴 것이었고, deep[1]도 FanGraphs의 ‘Things to Remember’를 거의 옮겼다.
  - 계산값: 2026 MLB 아웃당 득점 = 21,769 ÷ 129,239 = 0.168, runCS = 2 × 0.168 + 0.075 = 0.412 → 도루 실패 약 0.41점. 손익 경계 성공률 = 0.412 ÷ (0.2 + 0.412) = 67%라 FanGraphs의 ‘약 3분의 2’와 맞는다. 오해의 답을 이 계산으로 다시 썼다.
- **배럴**: MLB 용어집 ‘Barrel’(98mph 이상, 98mph에서 26~30°, 116mph에서 8~50°, 비슷한 타구 .500/1.500 이상)과 Savant 리그 행(2026 7.7%, 2025 8.6%), 위 커스텀 리더보드 분포. https://www.mlb.com/glossary/statcast/barrel
  - 고친 것: 눈금 메모의 2026 분포에 쓴 커스텀 리더보드(배럴·BABIP)가 `sources`에 없어서 더했다.
- **BABIP**: 리그 값(위 Baseball-Reference 계산 MLB .290, KBO .317·.312)과 분포를 다시 확인했다. FanGraphs Library BABIP(수비·운·실력 세 요인).
  - 고친 것: 분포에 쓴 커스텀 리더보드를 `sources`에 더했다. easy[0]의 ‘잘 맞은 타구가 정면으로·빗맞은 공이 떨어짐’ 장면은 타율, xBA, 타구 속도에도 있어서(네 곳) 여기서는 가상의 숫자 예(인플레이 타구 60개 중 18개 안타 = .300, 두 개 더 빠지면 .333)로 바꿨다. 이 장면은 xBA에만 남겼다.
- **타율**: MLB 용어집 ‘Batting Average’, 2026 MLB .244(2025 .245), KBO .268(2025 .262).
  - 고친 것: deep[1]의 같은 장면을 빼고, 타수에서 삼진과 홈런을 빼면 모두 인플레이 타구라 BABIP가 오르내리면 타율도 따라 움직인다는 설명으로 바꿨다.
- **xBA**: MLB 용어집 ‘Expected Batting Average’(2015년 이후 비슷한 타구, 2019년 1월부터 땅볼·약한 타구에 시즌 스프린트 스피드, 삼진을 더해 시즌 값, 2017~18년 Hit Probability), Savant 리그 행 .243(2025 .243), 분포. 글은 그대로다(장면을 여기에 남겼다). https://www.mlb.com/glossary/statcast/expected-batting-average
- **타구 속도**: MLB 용어집 ‘Exit Velocity’(안타·아웃·실책 모든 타구, 평균은 합 ÷ 타구 수, 투수에게도 쓴다), Savant 리그 행 88.8mph(2025 89.4mph). https://www.mlb.com/glossary/statcast/exit-velocity
  - 고친 것: easy[1]의 같은 장면을 빼고, 똑같은 단타라도 세기가 다른 두 타구(가상의 110mph 땅볼, 60mph 내야안타)와 투수 쪽 읽기로 바꿨다. 영어 검색 별칭 ‘exit velocities’를 더했다.
- **BB%**: MLB 용어집 ‘Walk Rate’(볼넷 ÷ 상대한 타자), FanGraphs Library ‘K% and BB%’(장타자는 볼넷·삼진이 모두 많고 투수가 피해 간다, 맞히는 타자는 둘 다 적다), 2026 MLB 8.9%(2025 8.4%), KBO 9.4%(2025 9.1%), 분포. https://www.mlb.com/glossary/advanced-stats/walk-rate , https://library.fangraphs.com/offense/rate-stats/
  - 고친 것: deep[2]가 FanGraphs의 ‘Power hitters tend to have high strikeout and walk rates… Contact hitters are the opposite’를 순서대로 옮기고 있었다(리뷰가 짚지 않은 것). K%와 나란히 보는 법으로 다시 쓰고 출처를 밝혔다. 검색 별칭 ‘9이닝당 볼넷’, ‘walks per nine’, ‘walks per 9’를 더했다.

### 눈금 이름 (2026-12-02, 정리하며)

- 출루율 .37·.39와 wRC+ 140·160의 이름을 FanGraphs Library 경험칙 표에 맞췄다: 출루율 .370 Great(‘아주 좋음’), .390 Excellent(‘최상급’), wRC+ 140 Great(‘아주 좋음’), 160 Excellent(‘최상급’). 예전의 ‘좋음/정상급’, ‘올스타급/리그 최정상’은 표에 없는 말이었다. https://library.fangraphs.com/offense/obp/ , https://library.fangraphs.com/offense/wrc/


## 2026-12-03 코드 리뷰 대조

코드 리뷰가 짚은 두 곳을 원문(2026-11-26에 받아 둔 사본)과 다시 대조했다.

- **Stuff+**: FanGraphs Library ‘Stuff+, Location+, and Pitching+ Primer’(2023). https://library.fangraphs.com/pitching/stuff-location-and-pitching-primer/
  - 원문: ‘10 points … is a standard deviation on the pitch level. Once those numbers are summed up, the spread changes.’ 그 아래 표는 선발·불펜 표준편차(Stuff+ 12.16·17.02, Location+ 3.34·5.87, Pitching+ 4.94·6.61)와 구종별 Stuff+ 평균·표준편차(포심 99.2·18.3, 체인지업 87.2·16.4, 커브 105.5·16.8, 커터 102.1·14, 너클 커브 110.3·16.4, 싱커 92.5·13.6, 슬라이더 110.8·15.6, 스플리터 109.6·30.2)다.
  - 고친 것: Stuff+는 원문이 실은 퍼짐(투수 단위 12.16·17.02, 구종별 13.6~30.2)이 모두 설계상의 10점보다 넓다. 그런데 본문은 ‘공 하나 단위로 10점이 1 표준편차’를 읽는 규칙처럼 적고, 같은 페이지에서 체인지업 120을 16.4로 ‘2개 위’라 했다(10점으로 계산하면 3.3개). 이제 ‘10점’은 설계상의 말로만 적고, 읽을 때는 원문이 실은 표준편차를 쓴다. 구종별 표를 ‘공 하나 단위 표’라고 부르던 것도 ‘구종별 표’로 고쳤다(원문은 표의 단위를 밝히지 않는다).
  - Location+·Pitching+는 투수 단위 표준편차(3.34·4.94 등)가 10보다 좁아서 ‘공 하나 단위로 10점, 투수 단위는 더 좁다’는 설명이 원문과 어긋나지 않는다. 그대로 둔다.
- **CSW%**: Pitcher List ‘CSW Rate: An Intro to an Important New Metric’(2019)의 선발 한 경기 표: Poor 20–25%, Okay 25–30%, Good 30–35%, Excellent 35–40%. https://pitcherlist.com/csw-rate-an-intro-to-an-important-new-metric
  - 고친 것: 눈금 25의 이름이 ‘낮음/Low’였지만 25는 Okay 구간이 시작하는 자리다. 30 ‘좋음/Good’과 같은 방식으로 ‘보통/Okay’로 고쳤다.
- 정의상 평균: Stuff+·Location+·Pitching+의 평균 설명을 다른 정의상 평균(wRC+, ERA+)처럼 ‘평균 100 (정의상)’으로 적는다.

## 2026-12-25 4차 리뷰 대조

네 번째 내용 리뷰가 짚은 곳을 원문과 다시 대조했다. 숫자와 정의를 원문에서 모두 다시 읽은 용어 11개(ABS 챌린지, FRV, ISO, 주루 득점 가치, 스프린트 스피드, 블라스트, BABIP, WPA, WHIP, ERA, ERA+)는 `checked`를 이날로 올렸다.

- **ABS 챌린지**: 연장전에 모든 팀이 이닝마다 한 번씩 새로 받는 것이 아니다. 남은 챌린지 없이 이닝을 시작하는 팀만 그 이닝에 한 번을 받는다. 전면 ABS는 2019년 애틀랜틱리그(독립 리그)와 2023·2024년 트리플A가 먼저 썼으므로, KBO는 ‘프로 리그 가운데 처음’이 아니라 각 나라 최상위 프로 리그 가운데 처음이다. https://www.mlb.com/news/abs-challenge-system-mlb-2026 (출처에 더했다)
  - 대시보드 합계가 한 건 늘었다: 10,558번 중 5,686번(53.9%). 타자 4,766번 중 2,328번(48.8%), 수비 쪽 5,792번 중 3,358번. 포수 58.6%·투수 39.7%의 분모 합(5,792)은 그대로다.
- **FRV**: 평균이 ‘같은 포지션 기준’이라는 설명은 틀렸다. MLB 용어집은 외야 포구 확률의 기준을 ‘average outfielder’로 적는다(https://www.mlb.com/glossary/statcast/outs-above-average). 2026 Savant OAA 리더보드 CSV(수비수 563명)를 주 포지션별로 더하면 중견수 +215, 유격수 +87, 2루수 +57, 좌익수 −98, 우익수 −84, 3루수 −91, 1루수 −93이다(계산값). 같은 포지션끼리 견줬다면 포지션마다 0에 가까워야 한다. 내야를 한데 묶는다는 말은 용어집에 없어서 본문에는 외야만 적고, 유격수와 1루수는 합계의 방향만 적었다.
- **ISO**: FanGraphs가 든 예(타율 .250·장타율 .450과 .350·.550)를 그대로 쓰고 있었다. 직접 만든 예로 바꿨다(.240·.420과 .310·.490, 둘 다 .180). 2026 MLB .400 − .244 = .156, KBO .404 − .268 = .136, 규정 타석 135명 분포 .114·.168·.238은 같았다.
- **주루 득점 가치**: 외야 뜬공에 홈으로 들어온 것은 득점과 희생플라이로 기록지에 남는다. 예를 2루에서 3루로 가는 태그업으로 바꿨다. 도루 +0.2, 도루 실패·견제사 −0.45는 Savant 리더보드 설명과 같았다.
- **스프린트 스피드**: 볼트는 30ft/s 이상이다(‘at least 30 ft/sec’, https://www.mlb.com/glossary/statcast/sprint-speed ). ‘30피트를 넘긴’을 고쳤다. 2026 리더보드 567명의 평균 27.4, 하위 10% 25.6(페이지는 0.5 단위로 25.5), 상위 10% 29.0.
- **블라스트**: 정의는 ‘스퀘어드업 비율 × 100 + 배트 스피드 ≥ 164’ 하나다. 빠른 스윙과 스퀘어드업이라는 두 조건을 각각 채워야 하는 것처럼 적은 요약, 쉬운 설명, 주제 소개를 고쳤다. https://www.mlb.com/glossary/statcast/bat-tracking-blasts
- **BABIP**: 식의 분모(AB − K − HR + SF)에는 파울플라이 아웃도 들어가므로 ‘페어 지역으로 날아간 타구’가 아니라 ‘인플레이 타구’로 적는다. 2026 규정 타석 135명 분포 .258·.292·.336은 같았다.
- **등급 이름**: WPA, ERA, FIP, xFIP, WHIP, ERA+의 눈금 이름을 FanGraphs 표에 맞췄다(Great ‘아주 좋음’, Excellent ‘최상급’). wRC+와 출루율은 2026-12-02에 고쳤다. 표의 값(WPA 3·6, WHIP 1.10·1.00, ERA-·FIP-·xFIP- 80·70)은 그대로다.
- **리그 평균**: Baseball-Reference 2026 MLB ERA 4.17·WHIP 1.304, 2025 4.15·1.289, KBO 2026 4.66·1.457, 2025 4.31·1.405. 모두 페이지와 같았다.
- **파크 팩터**: 이름에 ‘+’가 붙었다고 모두 구장 보정을 하지는 않는다(Stuff+ 등). wRC+, OPS+, ERA+, WAR만 적었다.
- **프레이밍**: ‘팀마다 두 번으로 시작하니 뒤집을 수 있는 공도 한정돼 있다’는 맞지 않는다(성공하면 줄지 않는다). 두 번 틀리면 끝이라고 고쳤다.

## 용어마다의 마지막 확인 날짜 (2026-10-29 정리)

용어 파일의 `checked`(화면의 ‘마지막 확인’)는 그 용어의 숫자와 정의를 출처의 원문과 마지막으로 대조한 날이다. 이 파일과 커밋 기록으로 정했다. 글만 다듬거나 관련 용어만 더한 날(2026-10-26·27, 2026-10-28의 기존 용어)은 세지 않는다.

- 2026-12-25 (11개): ABS 챌린지, FRV, ISO, 주루 득점 가치, 스프린트 스피드, 블라스트, BABIP, WPA, WHIP, ERA, ERA+(위 ‘2026-12-25 4차 리뷰 대조’).
- 2026-12-03 (2개): Stuff+, CSW%(위 ‘2026-12-03 코드 리뷰 대조’).
- 2026-12-02 (25개): 위 ‘2026-12-02 3차 리뷰 대조’의 Location+, Pitching+, RE24, LI, 블로킹, OAA, DRS, SIERA와 ‘2026-12-02 3차 리뷰 대조 (타격·스윙 지표 18개)’의 스퀘어드업%, 어택 앵글, 어택 디렉션, 스윙 틸트, 스윙 길이, 발사각, 스위트 스팟%, 파크 팩터, 출루율, OPS, wRC+, BsR, 배럴, 타율, xBA, 타구 속도, BB%.
- 2026-11-19 (3개): 프레이밍, 퀄리티 스타트, IVB(위 ‘2026-11-19 리뷰 대조’).
- 2026-10-29 (3개): VAA(위 ‘2026-10-29 평균 시즌’), WAR, xwOBA(위 ‘2026-10-29 원문 대조 (7개)’).
- 2026-10-28 (10개): 액티브 스핀, 팔 각도, 송구 속도, 체이스%, 익스텐션, K-BB%, 팝 타임, 장타율, 헛스윙%, xERA(위 ‘2026-10-28 새 용어 35개’).
- 2026-10-23 (10개): 배트 스피드, FIP, 수비율, 하드히트%, K%, 회전수, 스윙 타이밍, 구속, wOBA, xFIP(위 ‘2026-10-23 원문 대조’와 리그 평균 표의 2026-10-23 행).
- 날짜를 옮겨 간 기록: 2026-11-12의 파크 팩터, 2026-11-19의 배럴·BABIP·DRS·RE24·LI, 2026-10-29의 어택 앵글·OPS·wRC+·OAA, 2026-10-23의 타율·타구 속도·SIERA·Stuff+, 2026-10-28의 나머지는 2026-12-02로 옮겼다.

## 확인하지 못한 것 (2026-10-23 기준)

- MLB 용어집의 배트 스피드 페이지: 주소는 열리지만 여전히 빈 틀이다(제목 ‘@seo-title’). 배트 스피드 정의는 Savant 리더보드 설명을 원본으로 둔다.
- FanGraphs의 2026 리그 xFIP·SIERA: www.fangraphs.com이 이 작업 환경에서 봇 차단 페이지를 띄워 열지 못했다(FanGraphs Guts도 같아서 2026-10-15 값을 그대로 둔다).
- AP 구속 기사의 U.S. News 게재본은 이 환경에서 열리지 않아(502), 같은 기사의 ESPN 게재본으로 출처를 바꿨다.
