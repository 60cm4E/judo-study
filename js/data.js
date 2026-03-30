const CATEGORIES=[{id:'cat1',name:'유도의 예법',icon:'🥋',color:'#4A90D9'},{id:'cat2',name:'금곡유도관 관훈',icon:'📜',color:'#E8A838'},{id:'cat3',name:'낙법',icon:'🤸',color:'#5BC0BE'},{id:'cat4a',name:'메치기-손기술선수',icon:'🤲',color:'#E05D5D'},{id:'cat4b',name:'메치기-틀어잡기선수',icon:'💪',color:'#D45D9E'},{id:'cat5',name:'굳치기',icon:'🔒',color:'#8B5CF6'}];
const QUESTIONS=[
// 1. 유도의 예법
{id:'e1',cat:'cat1',q:'유도의 예법은 상대방을 ____하고 나 자신을 겸손하게 낮추는 마음가짐으로 예를 갖춘다.',answer:'존중',hint:'ㅈㅈ',explanation:'상대방을 존중하고 나 자신을 겸손하게 낮추는 마음가짐으로 예를 갖춘다.',type:'fill'},
{id:'e2',cat:'cat1',q:'유도의 예법은 상대방을 존중하고 나 자신을 ____하게 낮추는 마음가짐으로 예를 갖춘다.',answer:'겸손',hint:'ㄱㅅ',explanation:'상대방을 존중하고 나 자신을 겸손하게 낮추는 마음가짐으로 예를 갖춘다.',type:'fill'},
{id:'e3',cat:'cat1',q:'예를 표하는 방법 2가지는 ____와(과) ____이(가) 있다.',answer:['입례','좌례'],hint:'ㅇㄹ / ㅈㄹ',explanation:'예를 표하는 방법은 입례와 좌례가 있다.',type:'multi'},
{id:'e4',cat:'cat1',q:'예를 표하는 방법 중 서서 하는 인사는?',answer:'입례',hint:'ㅇㄹ',explanation:'입례는 서서 하는 인사이다.',type:'fill'},
{id:'e5',cat:'cat1',q:'예를 표하는 방법 중 앉아서 하는 인사는?',answer:'좌례',hint:'ㅈㄹ',explanation:'좌례는 앉아서 하는 인사이다.',type:'fill'},
// 2. 금곡유도관 관훈
{id:'g1',cat:'cat2',q:'금곡유도관 관훈 첫 번째: 무.한.불.성(____): 땀이 없이는 아무것도 이뤄낼 수 없다.',answer:'無汗不成',altAnswers:['무한불성'],hint:'한자 4글자',explanation:'무.한.불.성(無汗不成): 땀이 없이는 아무것도 이뤄낼 수 없다.',type:'fill'},
{id:'g2',cat:'cat2',q:'금곡유도관 관훈: ____이(가) 없이는 아무것도 이뤄낼 수 없다.',answer:'땀',hint:'ㄸ',explanation:'땀이 없이는 아무것도 이뤄낼 수 없다.',type:'fill'},
{id:'g3',cat:'cat2',q:'금곡유도관 관훈 둘째: ____를 잘 갖춰 흔들림에 강한 사람이 되자.',answer:'기본기',hint:'ㄱㅂㄱ',explanation:'기본기를 잘 갖춰 흔들림에 강한 사람이 되자.',type:'fill'},
{id:'g4',cat:'cat2',q:'금곡유도관 관훈 둘째: 기본기를 잘 갖춰 ____에 강한 사람이 되자.',answer:'흔들림',hint:'ㅎㄷㄹ',explanation:'기본기를 잘 갖춰 흔들림에 강한 사람이 되자.',type:'fill'},
{id:'g5',cat:'cat2',q:'금곡유도관 관훈 셋째: 넘어지는 방법을 배워 상대방을 ____하는 마음을 갖자.',answer:'배려',hint:'ㅂㄹ',explanation:'넘어지는 방법을 배워 상대방을 배려하는 마음을 갖자.',type:'fill'},
{id:'g6',cat:'cat2',q:'금곡유도관 관훈 셋째: ____는 방법을 배워 상대방을 배려하는 마음을 갖자.',answer:'넘어지',altAnswers:['넘어지는'],hint:'ㄴㅇㅈ',explanation:'넘어지는 방법을 배워 상대방을 배려하는 마음을 갖자.',type:'fill'},
// 3. 낙법
{id:'n1',cat:'cat3',q:'갈색 띠 낙법 중 좌, 우 연속으로 하는 낙법은?',answer:'전방회전낙법',hint:'ㅈㅂㅎㅈㄴㅂ',explanation:'전방회전낙법을 좌, 우 연속으로 한다.',type:'fill'},
{id:'n2',cat:'cat3',q:'전방회전낙법은 ____, ____ 연속으로 한다.',answer:['좌','우'],hint:'ㅈ / ㅇ',explanation:'전방회전낙법을 좌, 우 연속으로 한다.',type:'multi'},
{id:'n3',cat:'cat3',q:'갈색 띠 낙법: 멀리 ____서 낙법하기',answer:'뛰면',altAnswers:['뛰면서'],hint:'ㄸㅁ',explanation:'멀리 뛰면서 낙법하기',type:'fill'},
{id:'n4',cat:'cat3',q:'갈색 띠 낙법 중 장애물을 넘어서 하는 낙법은?',answer:'장애물 낙법',altAnswers:['장애물낙법'],hint:'ㅈㅇㅁ ㄴㅂ',explanation:'장애물 낙법',type:'fill'},
{id:'n5',cat:'cat3',q:'갈색 띠 낙법 중 공중에서 회전하며 하는 낙법은?',answer:'공중회전낙법',altAnswers:['공중 회전 낙법'],hint:'ㄱㅈㅎㅈㄴㅂ',explanation:'공중회전낙법',type:'fill'},
// 4a. 메치기 - 손기술 선수
{id:'ms1',cat:'cat4a',q:'[손기술 선수] 손기술 4가지를 모두 쓰세요.',answer:['한팔업어치기','양팔업어치기','빗당겨치기','소매들어메치기'],hint:'ㅎ / ㅇ / ㅂ / ㅅ',explanation:'한팔업어치기(깃,소매), 양팔업어치기, 빗당겨치기, 소매들어메치기',type:'multi'},
{id:'ms2',cat:'cat4a',q:'[손기술 선수] 한팔업어치기에서 잡는 부위 2가지는?',answer:['깃','소매'],hint:'ㄱ / ㅅㅁ',explanation:'한팔업어치기(깃, 소매)',type:'multi'},
{id:'ms3',cat:'cat4a',q:'[손기술 선수] 허리기술 2가지를 모두 쓰세요.',answer:['허리껴치기','허리후리기'],hint:'ㅎㄹㄲ / ㅎㄹㅎ',explanation:'허리껴치기, 허리후리기',type:'multi'},
{id:'ms4',cat:'cat4a',q:'[손기술 선수] 발기술 3가지를 모두 쓰세요.',answer:['모두걸기','안다리후리기','안뒤축후리기'],hint:'ㅁ / ㅇ / ㅇ',explanation:'모두걸기, 안다리후리기, 안뒤축후리기',type:'multi'},
{id:'ms5',cat:'cat4a',q:'[손기술 선수] 연결기술: 안뒤축후리기 → ____ → 양팔업어치기',answer:'안다리후리기',hint:'ㅇㄷㄹㅎㄹㄱ',explanation:'안뒤축후리기 → 안다리후리기 → 양팔업어치기',type:'fill'},
{id:'ms6',cat:'cat4a',q:'[손기술 선수] 연결기술: 안뒤축후리기 → 안다리후리기 → ____',answer:'빗당겨치기',hint:'ㅂㄷㄱㅊ',explanation:'안뒤축후리기 → 안다리후리기 → 빗당겨치기',type:'fill'},
{id:'ms7',cat:'cat4a',q:'[손기술 선수] 연결기술: 안뒤축후리기 → 안다리후리기 → 양팔업어치기 → ____',answer:'한팔업어치기',hint:'ㅎㅍㅇㅇㅊ',explanation:'안뒤축후리기 → 안다리후리기 → 양팔업어치기 → 한팔업어치기',type:'fill'},
{id:'ms8',cat:'cat4a',q:'[손기술 선수] 연결기술: ____ → 양팔업어치기',answer:'밭다리후리기',hint:'ㅂㄷㄹㅎㄹㄱ',explanation:'밭다리후리기 → 양팔업어치기',type:'fill'},
{id:'ms9',cat:'cat4a',q:'[손기술 선수] 연결기술은 최소 ____가지 이상 특기 기술을 조합해야 한다.',answer:'3',altAnswers:['세','삼'],hint:'숫자',explanation:'3가지 이상 특기 기술 조합',type:'fill'},
// 4b. 메치기 - 틀어잡기 선수
{id:'mt1',cat:'cat4b',q:'[틀어잡기 선수] 손기술 2가지를 모두 쓰세요.',answer:['소매들어메치기','한팔업어치기'],hint:'ㅅ / ㅎ',explanation:'소매들어메치기, 한팔업어치기(깃, 소매)',type:'multi'},
{id:'mt2',cat:'cat4b',q:'[틀어잡기 선수] 허리기술 2가지를 모두 쓰세요.',answer:['허리후리기','허리껴치기'],hint:'ㅎㄹㅎ / ㅎㄹㄲ',explanation:'허리후리기, 허리껴치기',type:'multi'},
{id:'mt3',cat:'cat4b',q:'[틀어잡기 선수] 발기술 3가지를 모두 쓰세요.',answer:['안다리후리기','허벅다리걸기','안뒤축후리기'],hint:'ㅇ / ㅎ / ㅇ',explanation:'안다리후리기, 허벅다리걸기, 안뒤축후리기',type:'multi'},
{id:'mt4',cat:'cat4b',q:'[틀어잡기 선수] 연결기술: 안뒤축후리기 → 안다리후리기 → ____',answer:'허리후리기',hint:'ㅎㄹㅎㄹㄱ',explanation:'안뒤축후리기 → 안다리후리기 → 허리후리기',type:'fill'},
{id:'mt5',cat:'cat4b',q:'[틀어잡기 선수] 연결기술: 안뒤축후리기 → 안다리후리기 → ____',answer:'허벅다리걸기',hint:'ㅎㅂㄷㄹㄱ',explanation:'안뒤축후리기 → 안다리후리기 → 허벅다리걸기',type:'fill'},
{id:'mt6',cat:'cat4b',q:'[틀어잡기 선수] 연결기술: 안다리후리기 → ____',answer:'허리껴치기',hint:'ㅎㄹㄲㅊ',explanation:'안다리후리기 → 허리껴치기',type:'fill'},
{id:'mt7',cat:'cat4b',q:'[틀어잡기 선수] 연결기술: 밭다리후리기 → ____',answer:'허리후리기',hint:'ㅎㄹㅎㄹㄱ',explanation:'밭다리후리기 → 허리후리기',type:'fill'},
// 5. 굳치기
{id:'gk1',cat:'cat5',q:'굳치기 - 누르기 기술의 이름은?',answer:'위고쳐누르기',hint:'ㅇㄱㅊㄴㄹㄱ',explanation:'누르기: 위고쳐누르기',type:'fill'},
{id:'gk2',cat:'cat5',q:'굳치기 - 조르기 기술 3가지를 모두 쓰세요.',answer:['십자조르기','외십자조르기','역십자조르기'],hint:'ㅅ / ㅇ / ㅇ',explanation:'십자조르기, 외십자조르기, 역십자조르기',type:'multi'},
{id:'gk3',cat:'cat5',q:'굳치기 - 꺾기 기술의 이름은?',answer:'무릎대팔꿈치꺾기',altAnswers:['무릎꺾기','슬고'],hint:'ㅁㄹㄷㅍㄲㅊㄲ',explanation:'꺾기: 무릎대팔꿈치꺾기',type:'fill'},
{id:'gk4',cat:'cat5',q:'굳치기 - 실전기술의 이름은?',answer:'띠잡아 돌려 누르기',altAnswers:['띠잡아돌려누르기','띠잡아 돌려누르기'],hint:'ㄸㅈㅇ ㄷㄹ ㄴㄹㄱ',explanation:'실전기술: 띠잡아 돌려 누르기',type:'fill'},
{id:'gk5',cat:'cat5',q:'굳치기의 4가지 분류는 ____기, ____기, ____기, 실전기술이다.',answer:['누르','조르','꺾'],altAnswers:[['누르기','조르기','꺾기']],hint:'ㄴ / ㅈ / ㄲ',explanation:'누르기, 조르기, 꺾기, 실전기술',type:'multi'},
{id:'gk6',cat:'cat5',q:'굳치기 조르기 기술 중 반대 방향인 기술은?',answer:'역십자조르기',hint:'ㅇㅅㅈㅈㄹㄱ',explanation:'역십자조르기',type:'fill'},
{id:'gk7',cat:'cat5',q:'굳치기 조르기 기술 중 "외"가 붙는 기술은?',answer:'외십자조르기',hint:'ㅇㅅㅈㅈㄹㄱ',explanation:'외십자조르기',type:'fill'},
];
const DISTRACTOR_POOL={cat1:['합장','묵례','반례','절례','경례','큰절','배꼽인사','목례'],cat2:['인내','끈기','노력','정신','용기','강인함','결단력'],cat3:['후방회전낙법','측방낙법','전방낙법','비행낙법','점프낙법'],cat4a:['어깨로메치기','발뒤축걸기','업어치기','끌어안기','허리감기','다리걸기'],cat4b:['어깨로메치기','발뒤축걸기','업어치기','끌어안기','허리감기','다리걸기'],cat5:['가로누르기','곁누르기','배대조르기','삼각조르기','팔꿈치누르기','비틀꺾기']};
function getChosung(str){const cho=['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];let r='';for(const c of str){const code=c.charCodeAt(0)-44032;if(code>=0&&code<=11171)r+=cho[Math.floor(code/588)];else r+=c;}return r;}
