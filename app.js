'use strict'
const scenes = ['입국 전 학생','등록 전 학생','평소 학생','연장할 때 학생','신청 중','보완 요청','회사 E-9','결혼 F-6','처음부터','글이 왔을 때']
const goals = ['학교','회사','결혼','그 밖']
const stages = ['아직 한국 밖에 있어요','아직 등록 전이에요','등록을 신청하고 기다려요','등록증이 있어요']
const languages = ['한국어','English','中文','Tiếng Việt']
const groups = ['비자','증명서','집','일','학교와 시험','보험과 떠날 때']
const visas = ['종류 미입력','D-2','D-4','E-9','F-6','E-7','F-2','D-3','D-8','G-1','F-1','그 밖','E-7-4']
const online = ['D-2','D-4','E-9']
const visit = ['F-6','E-7','F-2','D-3','D-8','G-1','F-1','E-7-4']
const idCard = '외국인등록증'
const passport = '여권'
const records = '외국인등록 사실증명'
const registry = {}
function task(key,group,name,who,docs=[],flags=''){
  registry[key]={key,group,name,who,docs,paid:flags.includes('알'),visit:flags.includes('방'),instant:group===1,free:flags.includes('무')||group===1}
}
// 신청 목록은 구성.md, 서류·비용·기한은 서류표.md. 신청서는 ④에서 확인한다.
// 하이코리아 공지 2048. 재개 확인 시 false로 변경
const pauseUnregistered=true
const chargeEnabled=false
const homes=['집 계약','기숙사','아는 사람 집']
const proofs=['사는 곳 증명(집 계약서)','기숙사비 영수증','숙소제공 확인서']
const housing=proofs[0]
const schoolFiles=['재학증명서','성적증명서','등록금 납입증명서','통장 잔고증명서']
const identity=[passport,idCard]
task('register',0,'외국인등록','지문을 등록하러 갈 때 필요한 서류를 챙겨요.',[passport,'사진',housing],'방')
task('extend',0,'비자 연장','지금 비자로 더 머물 수 있게 신청해요.',[...identity,...schoolFiles,housing],'알')
task('study',0,'어학연수에서 유학으로 바꾸기','D-4에서 D-2로 변경을 신청해요.',[passport,'사진','표준입학허가서','학교 사업자등록증 또는 고유번호증 사본','성적·출석증명서','잔고증명서(발급 후 30일 안)'],'알')
task('work',0,'숙련기능인력으로 바꾸기','E-9에서 E-7-4로 변경을 신청해요.',['여권 사본','점수 자체 심사표','신상기술서','최근 2년 소득금액증명','한국어 증명','표준근로계약서','사업자등록증','회사 납세증명서','회사 지방세 납세증명서','4대보험 가입자명부','추천서','추천자 신분증','신원보증서'],'알')
task('passport',0,'여권 바뀐 것 신고','새 여권 정보를 신고해요.',['새 여권',idCard],'무')
task('return',0,'재입국 허가','한국을 떠났다가 다시 들어올 허가를 받아요.',identity)
task('fact',1,records,'외국인등록 기록을 받아요. 온라인은 무료예요.')
task('entry',1,'출입국 사실증명','한국에 드나든 기록을 받아요. 온라인은 무료예요.')
task('health',1,'건강보험 자격득실 확인서','건강보험 가입 이력을 받아요.')
task('tax',1,'납세증명서','세금 납부 사실을 증명하는 서류를 받아요.')
task('move',2,'이사 신고','등록외국인은 이사한 날부터 15일 안에 새 주소를 신고해요.',[idCard,housing],'무')
task('part',3,'아르바이트 허가','D-2·D-4는 일을 시작하기 전에 허가를 받아야 해요.',[...identity,'시간제취업확인서(사장 서명과 학교 담당자 확인)','표준근로계약서','사업자등록증 사본','사장 신분증 사본','한국어 성적 또는 영어 과정 증명','성적·출석증명서'],'알')
task('job',3,'일터 바꾸기','E-9로 일할 곳을 바꾸는 신청을 해요.',[...identity,housing,'고용허가서','표준근로계약서','사업자등록증'])
task('income',3,'5월 소득 신고','벌어들인 소득을 신고해요.',['지난해 소득 내역'],'무')
task('topic',4,'토픽 접수와 성적표','한국어 시험에 접수하거나 성적표를 받아요.',['사진',passport])
task('pay',5,'건강보험료 확인과 내기','건강보험료를 보고 납부해요.',['건강보험료 고지서'])
task('pension',5,'출국 때 연금 돌려받기','연금을 돌려받을 수 있는지 보고 방문을 준비해요.',[...identity,'항공권','본인 계좌 증명'],'방')
const jobs=Object.values(registry)
const letters=[
 ['체류기간 만료 안내',()=> '[출입국] 체류기간 만료 안내. '+pretty(s.expiration||date(38))+'까지 비자 연장을 신청하세요.','extend'],
 ['이사 신고 안내',()=> '[출입국] 이사한 날부터 15일 안에 새 주소를 신고하세요.','move'],
 ['학교 서류 제출',()=> '[학교] 이번 달 발급한 외국인등록 사실증명을 '+pretty(date(5))+'까지 학교 포털에 제출해 주세요.','fact'],
 ['건강보험료 납부',()=> '[국민건강보험공단] 건강보험료를 '+pretty(date(8))+'까지 납부하세요.','pay'],
 ['가짜 문자',()=> '[출입국] 오늘 안에 아래 링크에서 본인 인증을 하세요. https://example.invalid/verify'],
 ['할 일 없는 안내',()=> '[학교] 도서관 운영 시간 안내입니다. 평일 오전 9시에 열어요.'],
 ['내용이 빠진 글',()=> '[학교] 다음 주까지 해당 서류를 제출해 주세요.']
]
const phrases={
  '병원':['진료를 받으러 왔어요.','여기가 아파요.'],
  '은행':['통장을 만들고 싶어요.','카드를 잃어버렸어요.'],
  '학교':['수업을 신청하러 왔어요.','학생증을 찾으러 왔어요.'],
  '출입국':['방문 예약을 했어요.','외국인등록을 하러 왔어요.']
}
const settings=['내 정보','온 목적','오리알','언어와 알림','친구 추천','고객 문의','계정']

// 서류표.md 1~2. 같은 비자 안에서도 사유별로 준비물을 나눈다.
const family=['혼인관계증명서(상세)','배우자 주민등록등본']
const workReport='직업·연소득 신고서'
const workPermit=['고용허가서 사본','표준근로계약서 사본','사업자등록증 사본']
const details={
 'F-6':[['결혼 중',family],['결혼 중 · 자녀 있음',[...family,'가족관계증명서']],['자녀 양육',['자녀 기본증명서','가족관계증명서','양육 자료']],['이혼·사망·별거',['이혼 판결문이나 사망 증명 등 사유 자료']]],
 'E-9':[['첫 3년 뒤 · 재고용 확인서 받음',[...workPermit,'취업활동기간 연장확인서']],['첫 3년 뒤 · 확인서 받기 전',[...workPermit,'취업활동기간 연장확인서']],['그 밖의 계약 연장',workPermit],['구직 중 특례',['구직등록필증','출국각서']]],
 'F-2':[['국민 자녀 등 F-2-2',['가족관계 서류']],['영주자 배우자 F-2-3',['혼인이 적힌 가족관계 서류']],['난민 인정 F-2-4',[]],['F-2-5',['신원보증서','소득·경제활동 자료','기본소양 증명']],['F-2-99',['신원보증서','소득·경제활동 자료','기본소양 증명','신청 사유서']],['점수제 F-2-7',['소득·학력·한국어 점수 자료']]],
 'G-1':[['난민 신청·인도적 체류',[]],['산재',['진단서','근로복지공단 서류']],['질병·소송·체불·임신 등',['사정 증명','신원보증서']]],
 'F-1':[['친척 방문',['친척 등본','신원보증서']],['결혼이민자 부모',['사진','초청인 기본증명서','초청인 가족관계증명서','초청인 혼인관계증명서','초청인 등본','자녀 가족관계증명서']],['이혼 뒤 정리',['이혼이 적힌 혼인관계증명서','신원보증서','소명 자료']],['유학생 부모',['자녀 재학증명서','잔고증명서(3개월 예치)']]]
}
const extraDocs={
 'D-4':['재학증명서','성적증명서','출석증명서','통장 잔고증명서','연수계획서 또는 모집요강'],
 'E-7':['고용계약서','사업자등록증 또는 법인등기','고용보험 등 납부내역','회사 납세증명서','회사 지방세 납세증명서','소득금액증명 또는 원천징수부'],
 'E-7-4':['표준근로계약서','4대보험 가입자명부','추천서','추천자 신분증','신원보증서','최근 2년 소득금액증명'],
 'D-3':['연장 사유서','사업자등록증','공장등록증','회사 납세증명','현지법인 납세자료','임금·수당 대장','신원보증서','산재·건강·보증보험 자료'],
 'D-8':['사업자등록증','법인등기','주주명부','투자기업등록증','투자금 입금 자료','회사 납세증명','영업실적','사업장 사진','사업장 임대차계약서']
}
const familyGuide='등록증을 가지고 주민센터에서 배우자 등본을 직접 받을 수 있어요. 혼인관계증명서는 주민센터나 구청에서 직접 받을 수 있어요.'
const guidance={
 register:'학교에 다니면 학교 등록을 먼저 마치세요. 등록증이 나오는 날은 아직 몰라요.',
 extend:'신청하는 날 한국에 있어야 해요. 여권 만료일도 확인하세요.',
 study:'표준입학허가서부터 준비하세요. 비자가 끝나기 전, 새 학기 전에 신청해요. 부모님 잔고라면 가족관계 서류도 필요해요. 학교에 따라 한국어 점수가 필요해요.',
 work:'점수와 한국어 증명을 확인하고 회사 추천과 새 계약을 준비하세요. 출생연도 끝자리에 따라 월 1·6, 화 2·7, 수 3·8, 목 4·9, 금 5·0에 신청해요. 한국어 증명을 나중에 내도 되는지는 아직 몰라요.',
 passport:'바뀐 날부터 15일 안에 신고해요. 이름이나 국적이 바뀌었다면 증명도 필요해요.',
 return:'출국 전에 체류기간이 돌아올 날까지 남아 있는지 확인하세요. 입국 제한이 있으면 관할 사무소 방문이 필요해요.',
 fact:'본인이 인증하고 받아요.',entry:'본인이 인증하고 받아요.',
 health:'건강보험 가입자용이에요. 쓸 수 있는 인증서 종류와 걸리는 시간은 아직 몰라요.',
 tax:'밀린 세금이 있다면 먼저 내세요. 등록증이나 여권을 준비하세요. 외국인의 온라인 발급 절차와 수수료는 아직 몰라요.',
 move:'여권이나 등록증과 새 주소 증명이 필요해요. 기한이 지났다면 관할 출입국 방문 절차를 확인하세요.',
 part:'근로계약 뒤에 사장 서명과 학교 유학생 담당자 확인이 모두 필요해요. 허가를 받은 뒤 일을 시작하세요. 제조·건설 업체는 요건 준수 확인서가 필요할 수 있어요. 수수료는 안내가 달라 확정할 수 없어요.',
 job:'계약이 끝난 날부터 1개월 안에 고용센터에 사업장 변경을 신청해요. 신청서와 필요하면 여권 사본, 사유 확인서를 준비하세요. 신청일부터 3개월 안에 새 계약과 출입국 허가를 마쳐야 해요. 신원보증서도 필요할 수 있어요. 허가 뒤에 일하세요.',
 income:'5월 1일부터 31일까지 홈택스에서 신고해요. 등록번호와 로그인 방법, 환급받을 본인 계좌를 준비하세요. 추가 서류와 환급 날짜는 아직 몰라요.',
 topic:'시험 접수는 회원 가입 뒤에 해요. 여권이나 등록증을 준비하세요. 시험마다 일정과 응시료가 달라요.',
 pay:'지역가입자는 다음 달 보험료를 전달 25일까지 내요. 고지서나 등록번호를 준비하세요. 외국인의 온라인 납부 절차는 아직 몰라요.',
 pension:'납부 이력과 회사 퇴사 신고를 확인하세요. 출국 전에는 한 달 안에 출국하는 항공권이 필요해요. 수수료와 걸리는 시간은 아직 몰라요.'
}
const pensionGroups=['나라를 골라 주세요','독일·미국·캐나다·체코·헝가리·호주·프랑스·벨기에·불가리아·폴란드·슬로바키아·루마니아·오스트리아·인도·튀르키예·스위스·브라질·페루·룩셈부르크·슬로베니아·크로아티아·우루과이·필리핀·아르헨티나','가나·스리랑카·버뮤다·말레이시아·엘살바도르·인도네시아·케냐·카자흐스탄·트리니다드토바고·수단·콜롬비아·바누아투·튀니지·우간다·캄보디아·솔로몬군도·홍콩','벨리즈','그레나다·요르단·세인트빈센트그레나딘·짐바브웨·카메룬·태국·부탄·라오스','베트남·중국·몽골·우즈베키스탄·네팔·일본','그 밖']
const countries=pensionGroups.flatMap(group=>group.split('·'))
function applyTable(t){
 const k=t.key,v=visa()
 t.destination=({fact:'정부24',entry:'정부24',health:'국민건강보험공단',tax:'홈택스·정부24',income:'홈택스',pay:'국민건강보험공단',topic:'토픽 누리집',pension:'국민연금공단 지사'})[k]||(t.visit?'관할 출입국':'하이코리아')
 t.guide=guidance[k]
 if(['extend','register','study','work','passport','return','part','job'].includes(k))t.form=['register','study','work'].includes(k)?'신청서':'통합신청서'
 if(k==='register'){
  const extra={'D-2':['재학증명서'],'D-4':['재학증명서'],'E-9':['사업자등록증 사본','지정 병원 마약검사 확인서(3개월 안, 밀봉)'],'F-6':[...family,'직업 신고서',...(s.children?['가족관계증명서']:[])],'D-3':['사업자등록증','산재·보증보험 자료','건강진단서']}[v]
  if(extra)t.docs=[passport,'사진',...extra,housing]
  else if(s.visa||s.goal!==0)t.incomplete=true
  if(v==='F-6')t.guide=familyGuide
  if(!s.visa)t.guide+=' 비자에 따라 더 필요한 서류가 있어요. 나에서 비자 종류를 넣어 주세요.'
 }
 if(k==='extend'){
  const index=s['detail'+s.visa]||0
  if(v==='D-4'){
   t.docs=[...identity,...extraDocs[v],housing]
   t.guide+=' 다음 학기 등록 뒤 본인 이름으로 된 국내 계좌의 잔고를 증명하세요.'
  }else if(!student()){
   const extra=details[v]?.[index][1]||extraDocs[v]||[]
   t.docs=[...identity,housing,...(['E-9','F-6','E-7','E-7-4','F-2','D-8'].includes(v)?[workReport]:[]),...extra]
  }else t.guide+=' 등록금을 낸 뒤 재학증명서를 준비하세요. 수료생은 수료증명서와 지도교수 확인서도 확인하세요.'
  if(v==='E-9'){
   if(s.detail3==null)t.stop='재고용 확인서가 필요한 연장인지 골라 주세요.'
   t.guide='첫 3년이 끝나면 회사가 만료 7일 전까지 고용센터에 재고용 허가를 신청해야 해요. 확인서가 나온 뒤 연장하세요.'
   if(index===1)t.stop='고용센터의 취업활동기간 연장확인서가 먼저 필요해요.'
   if(index===3){t.fee='특례 대상은 면제';t.incomplete=true}
  }
  if(v==='F-6'){t.guide=familyGuide;if(index===3)t.incomplete=true}
  if(v==='F-2'&&index===5)t.guide+=' 먼저 80점 이상인지 계산하세요.'
  if(v==='E-7')t.guide+=' 일부 직종은 회사 신원보증서도 필요해요.'
  if(v==='E-7-4')t.guide+=' 한국어 증명을 미뤘다면 첫 연장 전에 내세요.'
  if(v==='D-8'){t.fee='면제';t.guide+=' 투자 유형에 따라 서류가 달라요.'}
  if(t.unknown){t.destination='비자에 따라 달라요';t.guide+=' 비자별 추가 서류는 아직 몰라요.'}
 }
 if(['study','work'].includes(k))t.fee='방문 기준 10만 원 · 온라인 금액은 낼 때 확인해요'
 if(k==='study'&&s.parentFunds)t.docs=[...t.docs,'가족관계 서류']
 if(k==='return'){
  if(!s.trip||s.trip===1){t.docs=[];t.form='';t.destination='해당 조건을 확인하세요.'}
  if(!s.trip)t.stop='돌아올 때까지의 기간을 골라 주세요.'
  if(s.trip===1)t.stop='등록외국인이 남은 체류기간 안에 돌아오면 보통 허가를 받지 않아도 돼요.'
  if(s.trip===2){t.fee='복수 방문 기준 5만 원';t.duration='3일'}
  if(s.trip===3){t.visit=true;t.destination='관할 출입국';t.docs=[...identity,'제한 사유 자료']}
 }
 if(k==='move')t.docs=[s.bag[idCard]?idCard:passport,housing]
 if(k==='part'){
  if(v==='D-4'||v==='D-2'&&s.exchange){
   t.guide+=' D-4-1·D-4-7과 D-2-8은 입국일이나 자격 변경일부터 6개월 뒤에 신청해요.'
   if(!s.courseStart||shift(s.courseStart,0,6)>date())t.stop=s.courseStart?pretty(shift(s.courseStart,0,6))+'부터 신청할 수 있어요.':'입국일이나 자격 변경일을 넣으세요.'
  }
 }
 if(k==='job')t.fee='근무처 변경 방문 기준 12만 원'
 if(k==='income')t.incomplete=true
 if(k==='topic')t.docs=['사진',s.bag[passport]?passport:s.bag[idCard]?idCard:passport]
 if(k==='topic'&&s.exam){t.docs=[];t.incomplete=true;t.guide='토픽 누리집에서 성적표를 받아요. 필요한 서류와 값은 아직 몰라요.'}
 if(k==='pension'&&v==='E-9')t.guide='E-9으로 낸 연금은 국적에 관계없이 신청할 수 있어요. '+t.guide
 if(k==='pension'&&v!=='E-9'){
  const country=countries[s.country||0],group=pensionGroups.findIndex(g=>g.split('·').includes(country))
  if(!group)t.stop='국민연금공단 표에서 국적에 따른 조건을 확인하세요.'
  if(group===3||group===4)t.guide+=' '+(group===3?'6개월':'1년')+' 이상 낸 경우에 해당해요.'
  if(group>=5)t.stop='공단 표에서 대상인지 확인할 수 없어요. 가입 당시 자격도 확인하세요.'
 }
 const eligible={study:['D-4'],work:['E-9'],job:['E-9'],part:['D-2','D-4']}[k]
 if(eligible&&!eligible.includes(v)){t.stop=eligible.join('·')+' 대상이에요. 현재 비자를 확인하세요.';t.edit=true}
 if(k==='pension'&&!s.visa){t.stop='내 정보에서 먼저 비자를 확인하세요.';t.edit=true}
}
function conditions(t){
 const k=t.key,v=visa()
 const choose=(text,key,list)=>select(text,key,list,s[key]||0)
 if(k==='extend'&&v==='E-9')return '<label>회사가 고용센터에 재고용 허가를 신청했나요?<select data-field="detail3">'+(s.detail3==null?'<option disabled selected>내 상황을 골라 주세요</option>':'')+opts(details[v].map(a=>a[0]),s.detail3)+'</select></label>'
 if(k==='extend'&&details[v])return choose('내 상황','detail'+s.visa,details[v].map(a=>a[0]))
 if(k==='register'&&v==='F-6')return choose('자녀가 있나요?','children',['없어요','있어요'])
 if(k==='study')return choose('누구의 잔고증명서인가요?','parentFunds',['내 것','부모님 것'])
 if(k==='return')return choose('언제 돌아오나요?','trip',['골라 주세요','1년 안','1년 넘고 2년 안','입국 제한이 있어요'])
 if(k==='part'&&student())return (v==='D-2'?choose('과정','exchange',['일반 유학','D-2-8']):'')+(v==='D-4'||s.exchange?input('입국일 또는 자격 변경일','courseStart','date'):'')
 if(k==='pension'&&v!=='E-9'&&s.visa)return choose('국적','country',countries)
 return ''
}

// 원문과 사진은 탭 안에서만 본다. 보관할 일에는 정해진 분류와 날짜만 옮긴다.
let draft='', photoURL=''
const monthOf=d=>d?.slice(0,7)||''
const paperMonth=d=>monthOf(s.issued?.[d]?.day)||s.months?.[d]||''
const showMonth=m=>m?pretty(m):'모름'
const answers=['이날까지 이것을 하세요','할 일이 안 적혀 있어요','가짜일 수 있어요. 링크를 누르지 마세요','알 수 없어요. 원문의 이 부분을 확인하세요']
function interpret(text){
 const raw=text.trim(),str=raw.replace(/\s+/g,' ')
 const sender=str.match(/^\[([^\]]{1,30})\]/)?.[1]||str.match(/^(국민건강보험공단|출입국|학교|대학교|하이코리아)(?:\s|:)/)?.[1]||'모름'
 const r={sender,kind:3,what:'할 일과 기한을 확인하세요.',when:'모름'}
 if(/https?:|www\.|[a-z0-9-]{1,63}\.[a-z]{2,}|링크|비밀번호|인증번호|송금|앱 설치/i.test(str))
  return {...r,kind:2,what:'공식 앱에서 직접 확인하세요.'}
 if(str.length>5000)return r
 if(/할 일이 없|제출하지 않아도|제출 불필요|별도 조치 없음/.test(str))
  return {...r,kind:1,what:'적혀 있지 않아요.',when:'없음'}
 const dates=[...str.matchAll(/(20\d\d)\s*[년./-]\s*(\d{1,2})\s*[월./-]\s*(\d{1,2})\s*일?\s*까지/g)]
 if(dates.length>1)return r
 if(dates.length){
  const [,y,m,d]=dates[0],day=[y,m.padStart(2,'0'),d.padStart(2,'0')].join('-')
  if(dateOf(new Date(day+'T12:00'))!==day)return r
  r.day=day;r.when=pretty(day)+'까지'
 }
 const requests=[
  ['extend',/(체류|비자).*연장.*신청/],
  ['move',/(이사|체류지 변경|전입).*신고/],
  ['passport',/여권.*(변경|바뀐).*신고/],
  ['pay',/건강보험료.*(납부|내세요)/],
  ...jobs.filter(t=>t.instant).map(t=>[t.key,str.includes(t.name)&&/제출|내세요/.test(str)])
 ].filter(([,pattern])=>typeof pattern==='boolean'?pattern:pattern.test(str))
 if(!requests.length&&/운영 시간|휴관|참고용/.test(str)&&!/제출|납부|신청|요청|신고/.test(str))
  return {...r,kind:1,what:'적혀 있지 않아요.',when:'없음'}
 if(requests.length!==1||/하지 마|취소|필요 없|완료|접수됨/.test(str))return r
 const k=requests[0][0]
 if(!r.day&&k==='move'&&/이사한 날부터 15일 안/.test(str))r.when='이사한 날부터 15일 안'
 else if(!r.day)return r
 // 글의 연장 기한이 내 만료일과 다르면 일을 만들지 않고 먼저 확인하게 한다.
 if(k==='extend'&&s.expiration&&r.day!==s.expiration)return {...r,clash:true,what:'글의 날짜와 내 만료일이 달라요.'}
 if(registry[k].instant){
  r.place=str.match(/(학교 포털|학교|회사|은행|국제처|행정실)에(?!서)/)?.[1]
  if(!r.place)return {...r,what:'서류를 어디에 내는지 확인하세요.'}
  const ym=str.match(/(20\d\d)년\s*(\d{1,2})월에?\s*발급/)
  r.month=/이번 달|이달/.test(str)?monthOf(date()):ym?ym[1]+'-'+ym[2].padStart(2,'0'):''
  if((r.month&&(+r.month.slice(-2)<1||+r.month.slice(-2)>12))||(!r.month&&/발급|개월|이내/.test(str)))return {...r,what:'발급한 달을 확인하세요.'}
 }
 return {...r,kind:0,k,what:registry[k].name+(r.place?' · '+r.place+'에 제출':'')}
}
function reader(set,v){
 const list=mail()
 if(v==='answer'&&draft){
  const r=interpret(draft)
  const excerpt=draft.trim().split(/[\n。]/).find(a=>/제출|기한|까지|신청/.test(a))||draft
  set(answers[r.kind],box(line('보낸 곳',esc(r.sender))+line('할 일',r.what)+line(r.clash?'글의 날짜':'기한',r.when)+(r.clash?line('내 만료일',pretty(s.expiration)):''))+
   (r.kind===3?note('“'+esc(excerpt.slice(0,90))+'”'):'')+
   sub('원문')+'<p class="original">'+esc(draft)+'</p>'+minor('next|21','다른 글 넣기'),
   r.k?main('follow',r.place?'낼 서류 확인하기':registry[r.k].name):r.clash?main('profile','내 만료일 확인하기'):main('back','글 다시 보기'))
  return
 }
 set('받은 글 넣기',note('이름과 번호를 가리고 넣으세요. 글 속 링크는 열지 않아요.')+
 '<label>사진에서 글 읽기<input type="file" data-message="1" accept="image/*"></label>'+
 (photoURL?'<img class="preview" alt="받은 글 사진" src="'+esc(photoURL)+'">':'')+
 '<label>받은 글 붙여 넣기<textarea rows="4" data-letter="1" placeholder="문자나 안내문을 여기에 넣으세요.">'+esc(draft)+'</textarea></label>'+
 select('받은 글 예시','letter',list.map(a=>a[0]),s.letter||0)+minor('example','예시 글 넣기')+minor('read|photo','사진 예시로 읽기'),
 main('read|text','글 읽기'))
}
const request=id=>s.requests.find(r=>r.id===id)
const matchPaper=r=>{
 const d=registry[r.k].name,month=monthOf(s.issued?.[d]?.day)
 return !!(s.bag[d]&&month&&(!r.month||month===r.month))
}
function followLetter(){
 const r=interpret(draft)
 if(!r.k)return
 if(!visible(r.k)){s.afterSetup=true;go(page(2));s.notice='등록 상태를 먼저 확인하세요.';return}
 if(!r.place){
  openTask(r.k)
  const j=s.tasks[r.k]
  if(!j.sent&&r.day)j.due=r.day
  return
 }
 let req=s.requests.find(a=>a.k===r.k&&a.place===r.place&&a.day===r.day&&a.month===r.month)
 if(!req){
  req={id:String(s.requests.length+1),k:r.k,place:r.place,day:r.day,month:r.month}
  s.requests.push(req)
 }
 go(page(21,'','request',req.id))
}
function submitScreen(set,r){
 if(!r){reader(set,'');return}
 const name=registry[r.k].name,day=s.issued?.[name]?.day,available=matchPaper(r)
 const title=r.status|| (available?'가진 서류를 먼저 보세요':r.place+'에 낼 서류')
 const detail=box(sub(name)+line('낼 곳',r.place)+line('기한',pretty(r.day))+line('요청한 발급월',showMonth(r.month))+
  (day?line('가진 서류 발급월',showMonth(monthOf(day))):note('아직 받은 서류가 없어요.')))
 set(title,detail+(r.status?note('같은 요청에 남긴 기록이에요.'):available?
 note((r.month?'발급한 달만 비교했어요.':'요청한 발급월은 글에 없어요.')+' 원문을 보고 '+r.place+'에 직접 내세요.')+minor('paper|'+name,'가진 서류 보기')+
 minor('marked|'+r.id,'직접 냈다고 표시하기')+minor('issue|'+r.id,'새로 발급받기'):
 day?note('발급한 달이 달라요.'):''),r.status?main('tab|5','홈으로'):available?
 main('confirmed|'+r.id,'공식 제출 내역 예시 넣기'):main('issue|'+r.id,info(r.k).destination+'에서 발급받기'))
}
const categories=['집','일','여권','학교','비자 연장됨']
const stepsFor=i=>[
 ['출입국 · 새 주소 확인하기','연장 서류 · 새집 증명 확인하기','은행 · 날짜가 맞는지 확인하기','통신사 · 날짜가 맞는지 확인하기'],
 [visa()==='E-9'?'고용센터 · 사업장 변경 신청 확인하기':'새 일터 · 계약과 허가 조건 확인하기','출입국 · 일할 수 있는 조건 확인하기','은행 · 날짜가 맞는지 확인하기'],
 ['출입국 · 여권 변경 신고','은행 · 날짜가 맞는지 확인하기','통신사 · 날짜가 맞는지 확인하기'],
 ['학교 · 새 등록일 확인하기','출입국 · 비자 종류와 학교 정보 확인하기','연장 서류 · 새 재학증명서 확인하기'],
 ['출입국 · 새 만료일 확인하기','은행 · 날짜가 맞는지 확인하기','통신사 · 날짜가 맞는지 확인하기']
][i]
const changedJob=i=>['move',visa()==='E-9'?'job':student()?'part':'','passport','',''][i]
const usable=d=>!!s.bag[d]&&!s.stale[d]&&(d!==idCard||s.stage===3)
const renewDocs=()=>info('extend').docs
function renewal(){
 const docs=renewDocs(),n=docs.filter(usable).length
 return '다음 연장 준비: 있는 것 '+n+' · 없는 것 '+(docs.length-n)
}
const reuse=d=>s.stale[d]?'옛집 증명 · 교체 필요':!s.visa?'비자 확인 필요':renewDocs().includes(d)?'다시 쓸 후보':'목록에 없음'
function markMove(day){
 if(!day||day>date()||day===s.lastMove)return
 s.lastMove=day
 for(const d of proofs){
  if(s.bag[d])s.stale[d]=true
  for(const [k,j] of Object.entries(s.tasks)){
   if(!j.done[d]||j.end)continue
   if(j.sent){if(k==='extend')j.old=d;continue}
   j.done[d]='';j.packed[d]=false
   j.old=d;j.at=page(10,k)
   s.stack=s.stack.filter(p=>p.k!==k)
  }
 }
}
function saveChange(i){
 const day=s.changeDay
 if(!day||!/^20\d\d-\d\d-\d\d$/.test(day)||dateOf(new Date(day+'T12:00'))!==day){s.notice='날짜를 넣어 주세요.';return}
 const future=day>date()
 if(i===4&&!future&&(!s.newExpiry||s.newExpiry<=day)){s.notice='새 만료일을 확인하세요.';return}
 if(!future){
  if(i===0){
   if(s.moved!==day)s.address=''
   markMove(day);s.moved=day
  }
  if(i===4)change('expiration',s.newExpiry)
  s.changes[i]=day
  if((i===0||i===2)&&s.stage===3){
   const k=changedJob(i)
   if(s.tasks[k]?.end&&s.tasks[k].changed===day){go(page(25,'','list',String(i)));return}
   if(!s.tasks[k]||s.tasks[k].end)s.tasks[k]=newJob(k)
   if(!s.tasks[k].sent){
    if(i===0&&s.tasks[k].changed!==day){
     s.tasks[k].at=page(8,k)
     s.stack=s.stack.filter(p=>p.k!==k)
    }
    s.tasks[k].due=i===0?shift(day,15):''
    s.tasks[k].changed=day
    if(!s.order.includes(k))s.order.push(k)
   }
  }
 }
 go(page(25,'','list',String(i)))
}
function changesScreen(set,v,x){
 const i=Number(x),day=s.changeDay,future=day>date()
 if(!v)set('무엇이 바뀌었어요?',categories.map((c,n)=>button('kind|'+n,c+(s.changes[n]?'<span>'+pretty(s.changes[n])+'</span>':''))).join(''))
 else if(v==='when')set(categories[i]+' · 언제부터인가요?',input(i===0?'새집에 들어간 날이나 예정일':'바뀐 날이나 예정일','changeDay','date')+
 (i===4?input('새 비자 만료일','newExpiry','date'):'')+minor('today','오늘'),main('plan|'+i,'할 일 순서 보기'))
 else{
  const k=changedJob(i),registered=s.stage===3
  const report=[0,2].includes(i)
  const done=report&&s.tasks[k]?.end&&s.tasks[k].changed===day
  const next=future?'':done?'history|'+s.tasks[k].id:report&&!registered?'profile':k?'open|'+k:i===3?'tab|18':'profile'
  set(categories[i]+' · 할 일 순서',line(future?'예정일':'바뀐 날',pretty(day))+
   (future?note(i===0?'아직 이사 전이에요. 새집에 들어간 뒤 날짜를 확인하세요.':'바뀐 뒤에 날짜를 다시 확인하세요.'):
   report&&!registered?note('등록 상태를 먼저 확인하세요.'):i===0?note('등록외국인은 이사한 날부터 15일 안에 신고해요. '+pretty(shift(day,15))+'까지예요.'):'')+
   (i===0&&Object.values(s.stale).some(Boolean)?note('이사 전 옛집 증명이 있어요. 새집 증명으로 바꾸세요.'):'')+
   '<ol>'+stepsFor(i).map(t=>'<li>'+t+'</li>').join('')+'</ol>'+
   (i===0?minor('renewal','연장 서류 보기'):'')+minor('back','날짜 고치기'),
   next?main(next,done?'신고 결과 보기':next==='profile'?'내 정보 확인하기':k?registry[k].name:'내 서류 보기'):main('tab|5','홈으로'))
 }
}
function exportData(){
 return {서류:Object.keys(s.bag).map(d=>({이름:d,종류:s.bag[d],발급월:paperMonth(d)||'모름',다음연장:reuse(d)})),
 접수증:s.receipts.map(({k,file,day,status,corrected})=>({신청:registry[k].name,file,day,status,corrected})),제출기록:s.requests.map(r=>({서류:registry[r.k].name,제출처:r.place,기한:r.day,요청한발급월:r.month,상태:r.status||'제출 전'})),변경일:Object.fromEntries(Object.entries(s.changes).map(([i,day])=>[categories[i],day]))}
}
function exportAll(){
 const data=JSON.stringify(exportData(),null,2)
 if(typeof document!=='undefined'&&document.createElement){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
  a.download='오리-내서류-'+date()+'.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 s.notice='서류와 접수·제출 기록을 파일로 준비했어요.'
}

const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const dateOf=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function date(days=0){const d=new Date();d.setDate(d.getDate()+days);return dateOf(d)}
// 관공서가 쉬는 토·일과 날짜가 고정된 공휴일은 방문일에서 뺀다. 설·추석과 대체휴일은 실제 예약 연결 때 받아야 한다.
const closed=['01-01','03-01','05-05','06-06','08-15','10-03','10-09','12-25']
function openDays(count=3){
 const out=[]
 for(let i=1;out.length<count;i++){const x=date(i),w=new Date(x+'T12:00').getDay();if(w%6&&!closed.includes(x.slice(5)))out.push(x)}
 return out
}
const withDay=x=>pretty(x)+' ('+'일월화수목금토'[new Date(x+'T12:00').getDay()]+')'
function until(x){
 if(!x)return '날짜 미입력'
 const days=Math.round((Date.parse(x)-Date.parse(date()))/86400000)
 return days===0?'오늘':days>0?days+'일 남음':-days+'일 지남'
}
const pretty=x=>x?x.split('-').map(Number).map((n,i)=>n+['년','월','일'][i]).join(' '):'미입력'
function shift(x,days,months=0){
 if(!x)return ''
 const [year,month,day]=x.split('-').map(Number)
 const d=new Date(year,month-1+months,1)
 d.setDate(Math.min(day,new Date(year,month+months,0).getDate())+days)
 return dateOf(d)
}
const begins=()=>shift(s.expiration,0,-4)
const expired=()=>!!s.expiration&&s.expiration<date()
const due=()=>s.expiration&&!expired()&&date()>=begins()
const limit=()=>shift(s.arrival,90)
const page=(n,k='',v='',x='')=>({n,k,v,x})
const newJob=k=>({at:page(8,k),done:{},charge:false,status:'',slot:'',packed:{},extra:[],fixed:false})
function start(i){
 const first=i===8, pre=i<2
 const s={scene:i,p:page(first?1:5),stack:[],requests:[],changes:{},stale:{},letter:i===9?2:0,goalSet:!first,goal:i===6?1:i===7?2:0,stage:first?-1:pre?i:3,lang:first?-1:0,receipts:[],homeType:-1,setup:first?1:0,visa:first||pre?0:i===6?3:i===7?4:1,
 name:'린 하나',expiration:first||pre?'':date(i===2||i===9?220:38),arrival:i===1?date(-12):i===0?date(12):'',
 bag:first?{}:pre?{[passport]:'신분증'}:{[idCard]:'신분증',[passport]:'신분증'},tasks:{},order:[],balance:false,log:'',alerts:true,group:-1,query:'',address:'',moved:'',notice:'',stored:true}
 if(i===9)s.p=page(21)
 if(i===4||i===5){
  const j=s.tasks.extend=newJob('extend')
  j.at=page(i===4?14:15,'extend');j.badDoc='재학증명서';j.status=i===4?'접수됨':'보완 요청';j.auth=false;j.deadline=date(7);j.destination='하이코리아';j.required=registry.extend.docs;s.homeType=0;j.charge=chargeEnabled;j.sent=true;j.collected=true
  j.done=Object.fromEntries(registry.extend.docs.map(d=>[d,'확인']))
  for(const d of schoolFiles)s.bag[d]='파일';s.bag[housing]='사진';record(s,'extend',j);s.receipts[0].status=j.status;s.order=['extend']
 }
 return s
}
function record(state,k,j){
 const id=String(state.receipts.length+1)
 j.id=id
 state.receipts.push({id,k,name:state.name,file:registry[k].name+' 접수증 예시.pdf',status:'접수됨',day:date()})
}
const receipt=id=>s.receipts.find(r=>r.id===id)
let s=start(8)
const visa=()=>visas[s.visa]
const student=()=>['D-2','D-4'].includes(visa())
const visible=k=>s.stage===3||!['fact','entry'].includes(k)
const catalog=()=>jobs.filter(t=>visible(t.key))
const mail=()=>letters.filter(a=>s.stage<0||visible(a[2]))
function info(k){
 const t={...registry[k]}
 if(k==='extend'){
  t.visit=visit.includes(visa())
  t.unknown=!online.includes(visa())&&!t.visit
  t.fee=t.unknown?'':visa()==='F-6'?'방문 3만 원':t.visit?'방문 6만 원':'방문 6만 원 · 온라인은 더 저렴해요'
  t.duration='15일 · 조사가 필요하면 60일'
 }
 if(k==='register'){
  if(s.goal===0&&!s.visa)t.docs=[passport,'사진','재학증명서',housing]
  t.fee='3만 5천 원'
 }
 applyTable(t)
 if(t.instant&&k!=='tax')t.fee='온라인 무료'
 if(s.homeType>=0)t.docs=t.docs.map(d=>d===housing?proofs[s.homeType]:d)
 if(s.tasks[k]?.required&&!s.tasks[k].end){
  t.docs=s.tasks[k].required;t.visit=!!s.tasks[k].visit;t.stop='';t.unknown=false;t.incomplete=false;t.form=s.tasks[k].form||t.form
 }
 if(!chargeEnabled||t.visit||expired()||!t.docs.length||t.unknown||t.incomplete||t.stop||s.tasks[k]?.blocked){t.paid=false;t.free=true}
 t.badge=['health','tax','pay'].includes(k)?'절차 확인':t.unknown||t.incomplete?'서류 준비':t.stop?'조건 확인':t.visit?'한 번 방문':t.instant?'앱에서 끝':'집에서 신청'
 t.cost=t.paid?'오리알 ○개':t.free&&!t.instant?'무료':''
 return t
}
const button=(action,label,cls='row',attrs='')=>'<button type="button" class="'+cls+'" data-do="'+esc(action)+'" '+attrs+'>'+label+'</button>'
const main=(a,l)=>button(a,l,'primary')
const minor=(a,l)=>button(a,l,'minor')
const line=(a,b)=>'<div class="line"><span>'+a+'</span><strong>'+b+'</strong></div>'
const note=t=>'<p>'+t+'</p>'
const sub=t=>'<h2>'+t+'</h2>'
const box=t=>'<section>'+t+'</section>'
const tag=t=>t?'<small>'+t+'</small> ':''
const item=k=>{
 const t=info(k)
 return button('open|'+k,'<b>'+t.name+'</b>'+tag(t.badge)+'<span>'+t.who+'</span>','service')
}
const quick=(k,l=registry[k].name)=>button('open|'+k,l+'<span aria-hidden="true">›</span>')
const opts=(list,i)=>list.map((x,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+x+'</option>').join('')
const select=(label,key,list,i)=>'<label>'+label+'<select data-field="'+key+'">'+opts(list,i)+'</select></label>'
const input=(label,key,type='text',hint='')=>'<label>'+label+'<input data-field="'+key+'" type="'+type+'" value="'+esc(s[key])+'" placeholder="'+hint+'" maxlength="40"></label>'
const choices=(list,key,i)=>list.map((v,j)=>button(key+'|'+j,v+(j===i?'<strong>선택됨</strong>':''),'choice'+(i===j?' chosen':''))).join('')
const profile=()=>line('이름',esc(s.name)||'미입력')+line('비자',visa())+line('만료일',pretty(s.expiration))+line('등록번호',s.stage===3&&s.bag[idCard]?'••••••-•••••••':'미입력')+line('여권 번호',s.bag[passport]?'•••••••••':'미입력')
function fields(){
 return input('이름','name')+select('비자 종류','visa',visas,s.visa)+input('비자 만료일','expiration','date')+input(s.stage===0?'입국 예정일':'입국일','arrival','date')
}
const groupOrder=()=>[[4,0,1,2,3,5],[3,0,1,2,4,5],[0,2,1,3,4,5],[0,1,2,3,4,5]][s.goal]
const needsHome=k=>info(k).docs.some(d=>proofs.includes(d))
const homeChoices=()=>sub('어디에 살아요?')+choices(homes,'housing',s.homeType)
const allDocs=k=>[...new Set([...info(k).docs,...s.tasks[k].extra])]
function packingList(k){
 const j=s.tasks[k],form=info(k).form
 return j.fixed?[j.badDoc]:[...(form?[form]:[]),...allDocs(k)]
}
const status=j=>expired()&&j.at.n===24?'서류 채우기':j.status==='접수됨'?'심사 중':j.status||(j.blocked?'서류만 준비':'')||({8:'알아보기',9:'내 정보 확인',10:'서류 채우기',11:'사진 확인',12:'마지막 확인',13:'공식 사이트',17:'방문 예약',24:'오리알'})[j.at.n]
// 알아보기만 연 것은 진행 중인 신청으로 치지 않는다.
const looking=j=>!j.changed&&!j.due&&j.at.n===8&&!j.blocked&&!j.charge&&!j.status&&!Object.keys(j.done).length
const active=()=>s.order.filter(k=>visible(k)&&!s.tasks[k].end&&!looking(s.tasks[k]))
const pausedFor=k=>pauseUnregistered&&s.stage!==3&&k!=='pension'
const offices=k=>k==='pension'?['국민연금공단 관할 지사']:['서울출입국·외국인청','수원출입국·외국인청','부산출입국·외국인청']
const visitTimes=['10:00','14:00','16:00']
const early=k=>k==='extend'&&s.expiration&&!due()&&!s.tasks.extend?.status
function priority(includeRequests=false){
 const arr=active()
 const supplement=arr.filter(k=>s.tasks[k].status==='보완 요청').sort((a,b)=>s.tasks[a].deadline.localeCompare(s.tasks[b].deadline))[0]
 if(supplement)return supplement
 const deadlines=[]
 for(const k of arr)if(s.tasks[k].due&&!s.tasks[k].sent&&k!=='move')deadlines.push([k,s.tasks[k].due])
 if(arr.includes('move')&&s.moved&&s.moved<=date()&&!s.tasks.move.sent)deadlines.push(['move',shift(s.moved,15)])
 if(s.stage===1&&(!s.tasks.register?.sent||s.tasks.register.end))deadlines.push(['register',limit()])
 if(s.stage===3&&due()&&(!s.tasks.extend?.sent||s.tasks.extend.end))deadlines.push(['extend',s.expiration])
 if(includeRequests)for(const r of s.requests)if(!r.status&&visible(r.k))deadlines.push(['request|'+r.id,r.day])
 if(deadlines.length)return deadlines.sort((a,b)=>a[1].localeCompare(b[1]))[0][0]
 return arr.find(k=>!s.tasks[k].sent)
}
function recommendations(){
 const picks=s.stage<2?['register','topic']:s.stage===2?['topic','health']:[
  ['part','topic','fact'],['job','tax','health'],['move','health','topic'],['move','tax','topic']
 ][s.goal]
 return [...new Set([priority(),...active(),...picks])].filter(k=>k&&!(k==='study'&&visa()==='D-2')&&!(k==='extend'&&expired())).slice(0,3)
}
function shortcuts(){
 if(s.stage===0)return button('open|register','외국인등록에 가져갈 것 챙기기')+quick('topic',s.goal===0?'토픽 접수':'토픽')+button('next|22','바로 쓰는 말<span>›</span>')
 const links=s.goal===1?quick('tax')+quick('health'):quick('fact')+quick('entry')
 if(s.stage<0)return sub('처음 설정')
 if(s.stage===2)return sub('등록증을 받으면')+button('profile','내 정보에 등록증 넣기')
 if(s.stage===1)return sub('등록 뒤에 할 수 있어요')+note('내 서류에 등록증을 보관하고 비자 만료일 알림을 받을 수 있어요.')+button('setting|3','날짜 알림 설정<span>›</span>')
 return sub('바로 받는 서류')+links
}
function home(){
 const arr=active(),k=priority(true),j=s.tasks[k]
 let title='',a='',l='',hint=''
 if(k?.startsWith('request|')){
  const r=request(k.split('|')[1])
  title=r.place+'에 서류 내기';hint=pretty(r.day)+'까지';a=k;l='이어서 하기'
 }else if(j?.status==='보완 요청'){
  title=j.badDoc+' 다시 내기';hint=pretty(j.deadline)+'까지 · '+j.destination
  a='resume|'+k;l='보완하기'
 }else if(expired()){
  title='비자 만료일이 지났어요';hint='하이코리아에서 체류 안내를 확인하세요.'
  a='profile';l='만료일 확인하기'
 }else if(k){
  a=(arr.includes(k)?'resume|':'open|')+k;l='이어서 하기'
  title=registry[k].name+' 마치기'
  if(j?.due)hint=pretty(j.due)+'까지'
  if(k==='move'&&s.moved&&s.moved<=date())hint='등록외국인 · '+pretty(shift(s.moved,15))+'까지'
  if(info(k).incomplete){title=registry[k].name+' · 서류만 준비';hint='확인된 서류만 보관해요.'}
  else if(j?.blocked){title=registry[k].name+' · 서류만 준비';hint='본인 인증을 마쳐야 낼 수 있어요.'}
  else if(j?.slot){title=withDay(j.slot)+' '+j.time;l='예약과 준비물 보기'}
  else if(j?.status==='준비 완료'){title='입국 뒤 방문을 준비하세요';l='입국일 입력하기';a='arrived'}
  else if(!arr.includes(k)){
   title=k==='register'?'외국인등록 방문 준비':'비자 연장 신청하기'
   l=k==='register'?'외국인등록 준비하기':'비자 연장 알아보기'
  }
  if(info(k).visit&&!info(k).incomplete)hint='한 번 방문'+(k==='register'?' · 지문을 등록해요':'')
 }else if(s.stage===2)hint='등록증을 기다리고 있어요.'
 else if(!due()&&s.expiration)hint=pretty(begins())+'부터 연장을 신청할 수 있어요.'
 const extra=button('changes','집·일·여권이 바뀌었어요')+button('renewal',renewal())
 const read=a?button('next|21','받은 글 넣기'):main('next|21','받은 글 넣기')
 const label=['입국 예정일','외국인등록 마지막 날','외국인등록',(s.visa?visa()+' · ':'비자 ')+'만료일'][s.stage]||'입국 상태'
 const d=[s.arrival,limit(),'',s.expiration][s.stage]
 const first=arr.find(y=>s.tasks[y].status==='접수됨')||arr[0]
 return '<div class="home"><div class="dates"><div>'+label+'<b>'+(d?pretty(d):['입국 전','등록 전','신청 후 대기','날짜 미입력'][s.stage]||'미선택')+'</b></div><strong>'+(d?until(d):'')+'</strong></div>'+
 '<div class="now">'+(title?sub(title):'')+(hint?note(hint):'')+(a?main(a,l):'')+read+extra+'</div>'+
 '<div class="progress">'+(arr.length>1?button('pending','전체 '+arr.length,'strip all','aria-label="진행 중인 신청 전체 '+arr.length+'개"'):'')+
 (first?button('resume|'+first,registry[first].name+'<span>'+status(s.tasks[first])+'</span>','strip'):'')+'</div>'+
 '<div class="quick">'+(s.setup?button('setup','내 상태로 시작'):shortcuts())+'</div></div>'
}
const instantDoc=d=>catalog().some(t=>t.instant&&t.name===d)
const fileDoc=d=>schoolFiles.includes(d)||['사진','출석증명서','연수계획서 또는 모집요강','성적·출석증명서','표준입학허가서'].includes(d)
const canCollect=d=>(d!==idCard||s.stage===3)&&(usable(d)||instantDoc(d))
const fee=t=>(t.cost?line('오리 이용료',t.cost):'')+(t.fee?line('정부 수수료',t.fee):'')
const reopen=k=>minor('stop|'+k,'그만두고 오리알 돌려받기')
function effects(){
 const {n,k,v}=s.p
 if(n===11&&v==='shot')return minor('blur','흐린 사진')
 const key=n===5?active().find(y=>s.tasks[y].status==='접수됨'):k,task=s.tasks[key]
 if(!task||task.end||![5,14].includes(n))return ''
 if(task.status!=='접수됨'||!task.id)return ''
 return minor('result|ok',registry[key].name+' · 결과 예시 넣기')+(!task.fixed&&allDocs(key).length?minor('result|more','보완 요청 예시 넣기'):'')+minor('result|no','불허 예시 넣기')
}
function view(){
 let {n,k,v,x}=s.p
 const t=k?info(k):null,j=s.tasks[k]
 if(k==='extend'&&expired()&&!j.sent)n=8
 let title='',body='',foot='',over=''
 const set=(h,b,f='',o='')=>{title=h;body=b;foot=f;over=o}
 const step=(i,h,b,f)=>set(h,b,f,tag(t.badge)+(i===1?'':t.name+' · ')+['','① 알아보기','② 내 정보 확인','③ 서류 채우기','④ 확인하고 내기','⑤ 결과'][i])
 const act=(a,l)=>main(a+'|'+k,l)
 if(n===1)set('언어를 골라 주세요',note('민지 님이 오리를 추천했어요.')+choices(languages,'lang',s.lang)+note('현재 화면은 한국어로 보여 드려요.'),s.lang<0?'':main('startChoice','다음'))
 if(n===2&&v==='start')set('어떻게 시작할까요?',main('next|21','받은 글로 시작')+button('setup','내 상태로 시작'))
 else if(n===2)set('지금 등록 상태가 어떻게 되나요?',choices(stages,'stage',s.stage),s.stage<0?'':main(s.goalSet?'next|4':'next|3','다음'))
 if(n===3)set('무슨 일로 왔나요?',choices(goals,'goal',s.goal),main('next|4','다음'))
 if(n===4){
 set(s.stage===3?'비자 만료일을 알려 주세요':s.stage===2?'등록증을 기다리고 있군요':'입국일을 알려 주세요',
 (s.stage<2?input(s.stage===0?'입국 예정일':'입국일','arrival','date'):s.stage===2?note('등록증을 받으면 내 정보에 넣어 주세요.'):input('비자 만료일','expiration','date'))+
 note('날짜는 나중에 내 정보에서 넣어도 돼요.')+minor('skip','건너뛰기'),main('finish',s.afterSetup?'받은 글로 돌아가기':'홈으로 가기'))
 }
 if(n===5)set('오리',home())
 if(n===6||n===7){
 const q=s.query.trim().replaceAll(' ','').toLowerCase()
 const hits=catalog().filter(z=>(z.name+z.who+groups[z.group]+(z.key==='extend'?visas.join(''):'')).toLowerCase().replaceAll(' ','').includes(q))
 const search='<form>'+input('신청 찾기','query','search','서류나 신청 이름')+minor('search','찾기')+'</form>'
 if(v==='pending')set('진행 중인 신청',active().map(key=>button('resume|'+key,registry[key].name+' · '+status(s.tasks[key]))).join('')||note('진행 중인 신청이 없어요.'),main('tab|6','새 신청 보기'))
 else if(n===7)set('찾기 결과',search+(hits.length?hits.map(z=>item(z.key)).join(''):note('찾는 일이 없어요. 다른 말로 찾아보세요.')),main('tab|6','모든 신청 보기'))
 else set('지금 나에게 필요한 것',recommendations().map(item).join('')+search+groupOrder().map(g=>{
  const expanded=s.group===g
  return button('group|'+g,groups[g]+'<span aria-hidden="true">'+(expanded?'−':'+')+'</span>','category','aria-expanded="'+expanded+'"')+
   (expanded?catalog().filter(z=>z.group===g).map(z=>item(z.key)).join(''):'')
 }).join(''),'','신청')
 }
 if(n===8){
 const late=k==='extend'&&expired()
 const prep=t.incomplete?'아는 서류만 보관해요.':t.visit?'가져갈 서류를 준비하세요.':t.unknown?'내 정보에서 비자 확인':'본인 인증 필요'
 if(late)step(1,'만료일이 지났어요',note('하이코리아에서 체류 안내를 확인하세요.'),main('profile','만료일 확인하기'))
 else if(k==='register'&&s.stage===2)step(1,'등록증을 기다리고 있어요',note('등록증을 받으면 내 정보에 넣어 주세요.'),main('profile','내 정보 보기'))
 else step(1,t.name,conditions(t)+(!t.incomplete&&!t.stop&&!t.visit&&!t.unknown&&!early(k)?sub('본인 인증을 할 수 있나요?')+minor('auth','인증이 안 돼요'):'')+
 note(early(k)?pretty(begins())+'부터 신청할 수 있어요.':t.who)+box((k==='extend'?line('현재 비자',visa()):'')+fee(t)+
 (t.duration?line('걸리는 날',t.duration):'')+
 (k==='extend'&&!t.visit&&!t.unknown?line('온라인 신청','평일 07~22시'):'')+
 (k==='register'?line('등록 기한','입국일부터 90일 안'):'')+line('낼 곳',t.destination)+line('준비',t.stop?'조건을 먼저 확인해요':prep))+
 (t.guide?note(t.guide):'')+(t.stop?box(note(t.stop)):'')+(t.incomplete?note('추가 준비물은 아직 몰라요. 아는 서류만 저장할 수 있어요.'):'')+
 (t.docs.length||t.form?sub('준비할 서류')+(t.form?note(t.form+'는 마지막에 내용을 확인해요.'):'')+note(t.docs.map(d=>needsHome(k)&&s.homeType<0&&d===housing?'사는 곳 증명':d).join(', ')):'')+
 (k==='extend'&&student()?note('학교마다 다를 수 있어요.'):'')+
 (t.paid?note('서류를 채운 뒤 오리알을 한 번 써요. 내기 전에 그만두면 돌려드려요. 정부 수수료는 별도예요.'):'')+
 (t.visit?note('예약 내역과 준비물을 확인한 뒤 방문하세요.'):'')+
 (k==='topic'?select('할 일','exam',['시험 접수','성적표 받기'],s.exam||0):'')+
 (t.instant?sub('④ 발급 내용 확인')+line('이름',esc(s.name))+line('서류',t.name):'')+
 (j.charge&&!j.sent&&!expired()?reopen(k):''),
 t.stop?(t.edit?main('profile','내 정보 확인하기'):main('tab|5','홈으로')):early(k)?main('setting|3','날짜 알림 설정'):t.unknown?main('profile','내 정보에서 비자 확인하기'):act('begin',t.incomplete?'서류만 준비하기':t.visit?'내 정보 확인하기':t.instant?'인증 성공 예시로 발급하러 가기':'인증 성공 예시로 계속하기'))
 }
 if(n===9)step(2,'내 정보가 맞나요?',box(profile())+minor('profile','내 정보 고치기')+
 (k==='move'?input('이사한 날','moved','date')+input('새 주소','address','text','새 주소')+(s.address&&s.moved?'':minor('sample','예시로 채우기')):'')+
 (k==='register'?(s.stage===0&&!j.arrived?note('입국 전에 서류부터 챙겨 두세요.'):input('입국일','arrival','date')):'')+
 (needsHome(k)?homeChoices():'')+
 (k==='extend'?button('block|extend','안 될 때<span>›</span>'):''),
 act('docs','서류 채우기'))
 if(n===9&&v==='block')step(2,'먼저 해결할 일이 있나요?',note('해당하는 일을 마치고 연장을 이어 가세요.')+button('extra|extend','성적 확인 · 성적증명서 넣기')+button('arrears','체납 · 세금이나 건강보험료 확인하기')+button('prior|passport','여권 미신고 · 변경 신고'),main('back','내 정보로 돌아가기'))
 if(n===9&&v==='arrears')step(2,'무엇을 확인할까요?',button('prior|pay','건강보험료 확인하고 내기')+button('taxCopy','납세증명서도 함께 받기')+note('납세증명서는 내 서류에만 보관하고 연장 신청에는 첨부하지 않아요.'),main('back','이전으로'))
 if(n===10){
 const docs=allDocs(k),missing=docs.filter(d=>!j.done[d]),files=missing.filter(fileDoc)
 const waiting=[...missing,...(j.copyTax?[registry.tax.name]:[])].some(d=>!j.done[d]&&d!==j.badDoc&&canCollect(d)&&(s.bag[d]||j.auth)),pre=k==='register'&&s.stage===0
 const rows=docs.map(d=>button('replace|'+d,d+'<span>'+(s.stale[d]||j.old===d?'옛집 증명 · 교체 필요':j.done[d]?'완료 · '+j.done[d]:canCollect(d)&&!j.fixed?(s.bag[d]?'내 서류':'바로 발급'):fileDoc(d)?'파일 필요':'사진 필요')+'</span>','doc row')).join('')
 const next=needsHome(k)&&s.homeType<0?act('chooseHome','사는 곳 고르기'):waiting?act('collect','서류 한 번에 모으기'):files.length?act('files','파일 '+files.length+'개 골라 넣기'):missing.length?main('photo|'+missing[0],missing[0]+' 찍기'):t.incomplete?main('tab|5',docs.length?'준비한 서류 저장하기':'홈으로'):j.blocked?act('auth','본인 인증 방법 보기'):pre?act('ready','준비물 저장하기'):act('review',t.paid&&!j.charge?'오리알 확인하기':'마지막 확인하기')
 step(3,waiting?'준비할 서류':missing.length?'남은 서류 '+missing.length+'개':t.incomplete?'아는 서류만 모았어요':docs.length?'서류를 채웠어요':'신청 내용 확인',
 (j.blocked?note('서류만 준비해요. 본인 인증 전에는 낼 수 없어요.'):'')+
 note(waiting?'이름과 발급일을 확인하고 필요한 서류를 가져오세요.':docs.length?'서류 이름을 누르면 바꿀 수 있어요.':'신청 내용을 확인하세요.')+
 (j.old&&docs.includes(j.old)?note('전에 넣은 옛집 증명이에요. 새집 증명으로 바꾸세요.'):'')+rows+(j.copyTax?line('내 서류에만 보관','납세증명서 · '+(j.done[registry.tax.name]||'발급 예시')):'')+
 (files.some(d=>schoolFiles.includes(d))?sub('학교 누리집이나 은행 앱에서 받은 파일 넣기')+note('파일마다 서류 이름을 확인하세요.'):'')+
 (k==='extend'&&student()?note('학교마다 다를 수 있어요.'):'')+
 (j.charge&&!expired()?note('오리알을 이미 썼어요. 다시 내지 않아요.'):'')+
 (waiting&&!t.visit&&!t.incomplete&&!j.blocked?button('trouble','안 될 때<span>'+(j.trouble?'−':'+')+'</span>','category','aria-expanded="'+!!j.trouble+'"')+(j.trouble?minor('auth','인증이 안 돼요')+minor('profile','이름이 달라요')+minor('tab|18','저장된 서류 확인하기'):''):''),next)
 if(v==='replace')step(3,x,note(j.done[x]?'새 서류를 넣으면 기존 서류가 바뀌어요.':'넣을 방법을 고르세요.')+
 (canCollect(x)&&x!==j.badDoc?minor('single|'+x,s.bag[x]?'내 서류에서 가져오기':'바로 발급받기'):'')+
 minor('photo|'+x,'사진 찍기'),main('filesOne|'+x,'파일로 넣기'))
 if(v==='files'){
 const list=x?[x]:files,selected=list.filter(d=>j.selected.includes(d))
 step(3,'파일 고르기',note('예시를 고르거나 각 칸에 맞는 파일을 넣으세요. 파일 이름과 내용은 저장하지 않아요.')+
 list.map(d=>box(sub(d)+button('pick|'+d,'예시 · '+d+(d==='사진'?'.jpg':'.pdf')+'<span>'+(selected.includes(d)?'선택됨':'선택')+'</span>','choice'+(selected.includes(d)?' chosen':''),'aria-pressed="'+selected.includes(d)+'"')+
 '<label>'+d+' 파일 넣기<input type="file" data-doc="'+esc(d)+'" accept="image/*,.pdf"></label>')).join(''),
 selected.length?act('insert','예시 '+selected.length+'개 확인하고 넣기'):act('selectAll','예시 모두 선택하기'))
 }
 }
 if(n===11&&v==='retry')step(3,x,note('서류 전체가 보이게 놓으세요.'),main('shot','다시 찍기'))
 else if(n===11)step(3,v==='blur'?'글자가 흐려요':'사진을 확인하세요',box(sub(x)+note(v==='blur'?'밝은 곳에서 다시 찍어 주세요.':'글자와 네 모서리가 잘 보여요.'))+
 (v==='blur'?'':minor('retake','다시 찍기')),main(v==='blur'?'shot':'use',v==='blur'?'다시 찍기':'이 사진 쓰기'))
 if(n===12)step(4,'마지막으로 확인하세요',box(line(t.form||'신청',t.name)+line('이름',esc(s.name))+line('비자',visa())+(k==='move'?line('이사한 날',pretty(s.moved))+line('새 주소',esc(s.address)):'')+(allDocs(k).length?line('서류',allDocs(k).join(', ')):'')+fee(t))+
 (t.paid?note('오리알 사용 완료 · 정부 수수료는 별도예요.')+(!j.sent?reopen(k):''):'')+note(t.visit?'방문 날짜를 고른 뒤 직접 방문하세요.':'공식 사이트에서 내용을 보고 직접 눌러 주세요.'),act('official',t.visit?'방문 준비하기':'공식 사이트로'))
 if(n===13){
 const rows=[['이름',esc(s.name)],...(s.bag[idCard]?[['등록번호','••••••-•••••••']]:[]),['신청',t.name],...(k==='move'?[['이사한 날',pretty(s.moved)],['새 주소',esc(s.address)]]:[])]
 if(v==='auth')step(1,'서류만 준비',note('본인 인증이 안 돼서 저장했어요.')+
 select('어디서 막혔나요?','reason',['내 명의 전화가 없어요','영문 이름이 달라요'],s.reason||0)+
 (s.reason?note('등록증과 이름 순서, 띄어쓰기를 맞추세요.')+minor('profile','이름 고치기'):note('내 명의 전화가 없으면 문자 인증은 어려워요. '+t.destination+'에서 다른 인증 방법이 있는지 확인하세요.'))+
 minor('retry','다시 인증하기')+(j.retry?minor('verified','공식 인증 성공 예시 넣기'):''),
 t.instant?main('tab|5','홈으로'):act('prepare','서류만 준비하기'))
 else if(v==='closed')step(4,'지금은 닫혀 있어요',note((k==='extend'?'평일 07~22시에 열려요. ':'')+'적은 내용은 저장했어요.')+(j.alert?note('열릴 때 알림을 설정했어요.'):minor('alarm','열릴 때 알림 받기')),act('retry','다시 접속하기'))
 else step(4,t.destination+' · 공식 사이트',box(rows.map(([l,r])=>line(l,r)+(j.manual?minor('copy|'+l,l+(j.copied?.[l]?' 복사됨':' 복사')):'')).join(''))+
 button('trouble','안 될 때<span>'+(j.trouble?'−':'+')+'</span>','category','aria-expanded="'+!!j.trouble+'"')+
 (j.trouble?minor('manual',j.manual?'자동 입력으로 보기':'자동 입력이 안 돼요')+minor('auth','인증이 안 돼요')+minor('closed','사이트가 닫혔어요'):'')+
 (j.charge&&!j.sent&&!expired()?reopen(k):''),
 act(j.fixed&&!j.auth?'reauth':'send',j.fixed&&!j.auth?'공식 인증 성공 예시 넣기':t.instant?'발급 예시 넣기':j.fixed?'보완 접수 내역 예시 넣기':'접수증 파일·접수일 예시 넣기'))
 }
 if(n===14)step(5,'접수됨',(j.old?note('이사 전에 낸 옛집 증명이 있어요. 새집 증명이 필요한지 확인하세요.'):'')+box(line('접수증 파일',receipt(j.id).file)+line('접수일',pretty(receipt(j.id).day))+(j.fixed?note('보완 접수 내역을 넣었어요.'):'')+(t.duration?line('걸리는 날',t.duration):''))+note('홈에서도 접수 내역을 볼 수 있어요.'),main('tab|5','홈으로'))
 if(n===15){
 const more=j.status==='보완 요청',no=j.status==='불허'
 step(5,more?j.badDoc+' 다시 내기':no?'허가되지 않았어요':j.status,
 (j.old?note('이사 전에 낸 옛집 증명이 있어요. 새집 증명이 필요한지 확인하세요.'):'')+box(sub(t.name)+line('접수증 파일',receipt(j.id).file)+line('접수일',pretty(receipt(j.id).day))+(more?line('기한',pretty(j.deadline))+line('낼 곳',j.destination):'')+note(more?'글자가 흐려요. 선명한 서류를 다시 넣어 주세요.':no?'서류와 신청서의 이름이 달라요. 이름을 맞춰 다시 신청하세요.':'처리 결과를 접수증에서 다시 볼 수 있어요.'))+
 (!more&&!no&&k==='extend'?minor('kind|4','새 만료일과 확인할 곳 보기'):'')+
 (no?minor('restart|'+k,'정보 고치고 다시 신청하기'):'')+(j.parent&&s.tasks[j.parent]&&!s.tasks[j.parent].end?minor('resume|'+j.parent,'비자 연장 이어서 하기'):''),
 more?act('correct',fileDoc(j.badDoc)?'파일 다시 넣기':'다시 찍기'):main('tab|5','홈으로'))
 }
 if(n===19&&v){
 const r=receipt(x),job=s.tasks[r.k],live=job?.id===x&&!job.end
 set(v==='history'?'그때 받은 결과':'접수증',box(sub(registry[r.k].name)+line('이름',esc(r.name))+line('접수증 파일',r.file)+line('접수일',pretty(r.day))+line('상태',r.status)+(v==='history'&&r.status==='불허'?note('서류와 신청서의 이름이 달라요.'):'')+(r.corrected?line('보완 접수일',pretty(r.corrected)):'')
 ),v==='receipt'?main('receipt|'+x,'신청 내역 보기'):live?main('resume|'+r.k,'신청 이어서 보기'):main('tab|18','내 서류 목록'))
 }
 else if(n===16||n===19){
 const d=n===16?t.name:x
 const source=jobs.find(z=>z.name===d&&z.instant)
 const issued=s.issued?.[d],req=n===16?request(j.requestId):v===''&&request(s.p.from)
 set(n===16&&req?'받았어요. '+req.place+'에 내는 일이 남았어요':n===16?'발급 예시를 넣었어요':'내 서류',box(sub(d)+(n===19?line('뗀 달',showMonth(paperMonth(d)))+line('다음 연장',reuse(d)):'')+line('이름',esc(issued?.name||s.name))+(issued?line('발급처 예시',issued.from)+line('발급일',pretty(issued.day)):'')+line(d===passport?'여권 번호':'등록번호',d===passport?'•••••••••':'••••••-•••••••'))+
 (n===19&&!issued?'<label>뗀 달 입력<input type="month" data-month="1" max="'+monthOf(date())+'" value="'+paperMonth(d)+'"></label>':'')+
 (n===16&&!req?minor('save','내 서류에 저장'):'')+(req?note('내 서류에 보관했어요. 제출한 뒤 기록을 남기세요.'):minor('share','보내기'))+
 (n===19?(source?minor((source.instant?'open|':'receipt|')+source.key,source.instant?'다시 받기':'신청 내역 보기'):minor('rescan','다시 찍기')):''),
 req?main('request|'+req.id,'원래 제출 요청으로 돌아가기'):n===16&&j.parent&&s.tasks[j.parent]&&!s.tasks[j.parent].end?main('resume|'+j.parent,'비자 연장 이어서 하기'):main(n===16?'tab|5':'tab|18',n===16?'홈으로':'내 서류 목록'),n===16?'⑤ 결과':'')
 }
 if(n===17){
 const paused=pausedFor(k)
 const modes=['이미 잡은 예약','예약하고 가기','예약 없이 가기']
 const blocked=paused&&j.mode===1
 const office=offices(k)[j.officeIndex||0]
 const dateList=j.dateList||openDays(),times=visitTimes
 const planned=j.slot||j.planDay||dateList[j.slotIndex||0],time=j.time||times[j.timeIndex||0]
 const docs=packingList(k)
 const packed=docs.every(d=>j.packed[d])
 const ready=j.slot||j.mode===2||j.fixed
 step(5,j.fixed?'보완 서류 가져가기':j.slot?'예약함':'방문 준비',
 box((!j.office&&offices(k).length>1?sub('관할 사무소 예시')+choices(offices(k),'office',j.officeIndex||0):line('관할 사무소 예시',j.office||office))+note('공식 안내에서 주소에 맞는 곳을 확인하세요.'))+
 (!j.slot&&!j.fixed?choices(modes,'mode',j.mode)+
 (paused?note('하이코리아 공지 2048에 따라 등록 전 온라인 예약이 잠시 멈췄어요. 기존 예약은 유효해요. 이 조치로 예약이 막혔다면 예약 없이 방문할 수 있어요. 재개 여부는 공지를 확인하세요.'):'')+
 (j.mode===2?note(paused?'작은 사무소는 방문 전 이용 안내를 확인하세요.':'예약 없이 갈 수 있는지는 사무소 안내를 확인하세요.'):'')+
 (j.mode!==undefined&&!blocked?choices(dateList.map(withDay),'slot',j.slotIndex||0)+choices(times,'time',j.timeIndex||0):''):'')+
 (j.slot?box(line('예약일',withDay(j.slot))+line('시각',time)+line('예약번호 예시',j.booking)):j.mode===2?line('방문 계획',withDay(planned)+' '+time):'')+
 sub('가져갈 것')+note('사진과 별도로 가방에 넣은 서류를 누르세요.')+
 docs.map(d=>button('pack|'+d,d+'<span>'+(j.packed[d]?'넣었어요':'아직이에요')+'</span>','doc row')).join('')+
 (ready&&!packed?note('서류를 모두 챙긴 뒤 방문하세요.'):''),
 ready?(packed?act('send',j.fixed?'보완 접수 내역 예시 넣기':'방문 뒤 접수증 파일·접수일 예시 넣기'):main('tab|5','홈으로')):
 blocked||j.mode===undefined?'':act('book','공식 예약 내역 예시 넣기'))
 }
 if(n===18)set('내 서류',note('이 기기에 기록만 보관해요. 원본 파일은 저장하지 않아요.')+minor('export','전부 내보내기 · 무료')+button('renewal',renewal())+
 (s.requests.length?sub('제출할 곳과 기록')+s.requests.filter(r=>visible(r.k)).map(r=>button('request|'+r.id,r.place+' · '+pretty(r.day)+' · '+(r.status||'제출 전'))).join(''):'')+['신분증','증명서','파일','사진'].map(g=>sub(g)+(Object.keys(s.bag).filter(d=>s.bag[d]===g&&(s.stage===3||d!==idCard&&!d.includes('사실증명'))).map(d=>button('paper|'+d,'<div>'+d+'<br>뗀 달 '+showMonth(paperMonth(d))+' · 연장 '+reuse(d)+'</div>')).join('')||note('아직 없어요.'))).join('')+sub('접수증')+(s.receipts.map(r=>button('history|'+r.id,registry[r.k].name+' 접수증 · '+pretty(r.day)+' · '+r.status)).join('')||note('아직 없어요.')),main('group|1','증명서 받기'))
 if(n===20)set('한국어',main('next|21','받은 글 읽기')+button('next|22',tag('앱에서 끝')+'바로 쓰는 말')+item('topic').replace('토픽 접수와 성적표','한국어 시험 · 토픽'))
 if(n===21){
  if(v==='request'&&request(x)&&visible(request(x).k))submitScreen(set,request(x))
  else reader(set,v)
 }
 if(n===25)changesScreen(set,v,x)
 if(n===26)set('다음 연장 준비',note(renewal())+note(s.visa?'지금 비자와 선택한 조건 기준이에요. 낼 때 발급일을 다시 확인하세요.':'공통 서류만 세었어요. 내 정보에서 비자를 고르세요.')+
 renewDocs().map(d=>line(d,s.stale[d]?'옛집 증명 · 교체 필요':usable(d)?'있어요':'없어요')).join(''),
 expired()||!s.visa?main('profile','내 정보 확인하기'):main('open|extend','비자 연장 보기'))
 if(n===22){
 const words=phrases[Object.keys(phrases)[s.place||0]]
 set('바로 쓰는 말',v?'<p class="big">'+x+'</p>'+minor('listen|'+x,'듣기'):select('장소','place',Object.keys(phrases),s.place||0)+words.map(w=>box(sub(w)+minor('listen|'+w,'듣기')+minor('large|'+w,'크게 보여 주기'))).join(''),v?main('back','문장으로 돌아가기'):main('placeNext','다음 장소 보기'))
 }
 if(n===23){
 if(!v)set('나',note(esc(s.name)+' · '+visa())+settings.map((l,i)=>expired()&&i===2?'':i===0?main('setting|0',l):button('setting|'+i,l+(i===1?'<span>'+goals[s.goal]+'</span>':''))).join(''))
 if(v==='0')set('내 정보',select('입국 상태','stage',stages,s.stage)+fields()+(s.notice==='등록증을 읽었어요.'?line('등록번호','••••••-•••••••'):minor('scan','등록증으로 채우기'))+note('등록번호와 여권 번호는 가려서 보관해요.'),main('back','저장하고 돌아가기'))
 if(v==='1')set('온 목적',choices(goals,'goal',s.goal)+note('홈의 안내와 신청 순서가 바뀌어요.'),main('back','저장하고 돌아가기'))
 if(v==='3')set('언어와 알림',select('언어 (현재 한국어로 표시해요)','lang',languages,s.lang)+button('toggle','날짜 알림 · '+(s.alerts?'켜짐':'꺼짐')),main('back','저장하고 돌아가기'))
 if(v==='4')set('친구 추천',note('추천을 받은 친구만 시작할 수 있어요.')+box(sub('오리에서 서류를 받고 비자 신청을 해 보세요.')),main('invite','추천 글 복사'))
 if(v==='5')set('고객 문의',note('궁금한 내용을 골라 주세요.')+button('help|0','신청은 어디에 저장되나요?')+button('help|1','오리알을 돌려받을 수 있나요?')+(x?box(note(x==='0'?'홈의 진행 중인 신청에서 이어 가세요.':chargeEnabled?'내기 전 마지막 확인에서 그만두면 돌려드려요.':'아직 받지 않아요.')):''),main('back','나로 돌아가기'))
 if(v==='6')set('계정',box(line('사용자',esc(s.name))+line('추천한 친구','민지')+line('저장 위치','이 기기')),main('back','나로 돌아가기'))
 }
 if(n===24&&!chargeEnabled)set('오리알',note('아직 받지 않아요. 정부 수수료는 따로 확인하세요.'),main('back','나로 돌아가기'))
 else if(n===24&&expired())set('비자 만료일이 지났어요',note('내 정보에서 날짜를 확인하세요.'),main('profile','만료일 확인하기'))
 else if(n===24)set('오리알',box(line('남은 오리알',s.balance?'○개':'없음')+note(s.log||'미리 채워 두고 신청할 때 써요.'))+
 (k?note(t.name+'에 오리알 ○개가 필요해요. 정부 수수료는 별도예요.'):'')+
 (!k&&s.balance?minor('refund','남은 오리알 돌려받기'):''),
 k?act('charge',s.balance?'오리알 ○개 쓰기':'오리알 ○개 채우고 바로 쓰기'):s.balance?main('back','나로 돌아가기'):main('topup','오리알 ○개 채우기'))
 const first=n<5
 const header='<header>'+(n===5?minor('me','나'):n===1?'':minor('back','뒤로'))+(first?'<span>'+n+' / 4</span>':'')+button('tab|5','오리','minor brand','aria-label="오리 홈"')+'</header>'
 const tabs=[5,6,18,20].map((m,i)=>button('tab|'+m,['홈','신청','내 서류','한국어'][i],'tab',([n===5,n>=6&&n<=17,n===18||n===19,n>=20&&n<=22][i]?'aria-current="page"':''))).join('')
 return header+'<main class="'+(n===5?'front':'')+'">'+(over?'<div class="over">'+over+'</div>':'')+(n===5?'':'<h1>'+title+'</h1>')+body+'</main>'+
 (s.notice?'<div role="status">'+esc(s.notice)+'</div>':'')+(foot?'<footer>'+foot+'</footer>':'')+(first?'':'<nav>'+tabs+'</nav>')
}
function go(p,replace=false){
 if(!replace&&JSON.stringify(s.p)!==JSON.stringify(p))s.stack.push(s.p)
 s.p=p
 if(p.n<5)s.setup=p.n
 if(p.k&&s.tasks[p.k]&&!s.tasks[p.k].end){
  s.tasks[p.k].at=p
  s.order=[p.k,...s.order.filter(key=>key!==p.k)]
 }
}
function back(){
 let p=s.stack.pop()
 while(p?.k&&(!s.tasks[p.k]||s.tasks[p.k].end&&p.n<15||s.tasks[p.k].sent&&p.n<14&&!s.tasks[p.k].fixed||s.tasks[p.k].slot&&!s.tasks[p.k].sent&&p.n!==17))p=s.stack.pop()
 go(p||page(5),true)
}
function root(n){s.stack=[];s.p=page(n)}
function openTask(k){
 if(!visible(k))return
 if(k==='register'&&s.tasks.register?.status==='준비 완료'&&s.stage!==0){
  s.tasks.register.status='';s.tasks.register.at=page(9,'register')
 }
 if(!s.tasks[k]||s.tasks[k].end){
  s.stack=s.stack.filter(p=>p.k!==k)
  s.tasks[k]=newJob(k)
 }
 go(s.tasks[k].at)
}
function change(key,value){
 const previous=s[key]
 s[key]=value
 s.notice=''
 if(previous!==value&&['homeType','expiration','visa','goal','stage'].includes(key)){
  for(const [k,j] of Object.entries(s.tasks)){
   if(j.sent||j.slot||j.end)continue
   if(key==='homeType'&&!needsHome(k))continue
   if(key==='expiration'&&k!=='extend')continue
   if(key==='goal'&&k!=='register')continue
   if(key==='homeType'&&j.at.n<=9)continue
   if(j.charge&&!info(k).paid){j.charge=false;s.balance=true;s.log='오리알을 돌려드렸어요.'}
   if(j.status==='서류 챙김')j.status=''
   j.at=page(j.blocked?13:8,k,j.blocked?'auth':'')
   s.stack=s.stack.map(p=>p.k===k?j.at:p)
  }
 }
 if(key==='stage'&&previous!==value){
  s.arrival='';s.letter=0
  if(value!==0&&s.tasks.register?.status==='준비 완료'){
   s.tasks.register.status='';s.tasks.register.at=page(9,'register')
  }
  if(value!==3){
   change('visa',0);s.expiration=''
   s.stack=s.stack.filter(p=>(!p.k||visible(p.k))&&!p.x.includes('사실증명'))
  }
 }

}
function collect(d,j){
 if(j.done[d]||j.badDoc===d||!canCollect(d))return
 if(s.bag[d]){j.done[d]='내 서류';if(j.old===d)j.old=''}
 else if(j.auth&&instantDoc(d)){j.done[d]='발급 예시';s.bag[d]='증명서';(s.issued??={})[d]={name:s.name,day:date(),from:'홈택스'}}
}
function storeFiles(list){
 const {k}=s.p,j=s.tasks[k]
 for(const d of list){if(s.months)s.months[d]='';s.stale[d]=false;if(j.old===d)j.old='';j.done[d]='파일';s.bag[d]=identity.includes(d)?'신분증':'파일'}
 j.selected=[]
 returnToDocs(k)
}
function returnToDocs(k){
 while(s.stack.at(-1)?.k===k&&[10,11].includes(s.stack.at(-1).n))s.stack.pop()
 go(page(10,k),true)
}
function dispatch(action){
 const [a,b]=action.split('|'),{x,n}=s.p
 const k=a==='result'&&n===5?active().find(y=>s.tasks[y].status==='접수됨'):s.p.k,j=s.tasks[k],t=k?info(k):null
 const to=(num,v='',arg='',replace=false)=>go(page(num,k,v,arg),replace)
 const msg=m=>s.notice=m
 s.notice=''
 if(k==='extend'&&expired()&&!j.sent&&!['back','tab','profile'].includes(a))return
 switch(a){
 case 'back':back();break
 case 'tab':
  if(n===+b&&!s.p.v&&n!==5)msg(['홈','신청','내 서류','한국어'][[5,6,18,20].indexOf(n)]+' 화면이에요.')
  if(+b===6){s.group=groupOrder()[0];s.query=''}
  if(+b===5){s.afterSetup=false;root(5)}
  else go(page(+b))
  break
 case 'startChoice':go(page(2,'','start'));break
 case 'setup':go(page(s.lang<0?1:2));break
 case 'next':
  if(+b===21&&n===21&&s.p.v==='answer'){draft='';if(photoURL)URL.revokeObjectURL(photoURL);photoURL=''}
  if(+b===4){s.goalSet=true;s.stack=s.stack.filter(p=>p.n!==3);if(n===3){go(page(4),true);break}}
  if(+b===21&&n===21&&!s.p.v){msg('받은 글을 넣어 주세요.');break}
  go(page(+b));break
 case 'lang':case 'stage':case 'goal':{
  if(a==='goal')s.goalSet=true
  const same=s[a]===+b;change(a,+b);msg(same?'이미 선택한 항목이에요.':'선택했어요.');break}
 case 'scan':
  s.bag[idCard]='신분증';change('stage',3);change('visa',s.visa||1);s.expiration=date(38);msg('등록증을 읽었어요.');break
 case 'skip':case 'finish':
  s.setup=0;root(5)
  if(s.afterSetup){s.afterSetup=false;go(page(21,'','answer'));if(s.stage===3&&draft)followLetter();else msg('등록증을 받은 뒤에 신청할 수 있어요.')}
  break
 case 'profile':go(page(23,'','0'));break
 case 'me':go(page(23));break
 case 'pending':go(page(6,'','pending'));break
 case 'search':go(page(7),n===7);if(n===7)msg('검색 결과를 새로 확인했어요.');break
 case 'group':s.group=n===6&&!s.p.v&&s.group===+b?-1:+b;if(n!==6||s.p.v)go(page(6));break
 case 'resume':case 'open':openTask(b);break
 case 'arrived':{
  const job=s.tasks.register
  job.arrived=true;job.status='';s.arrival='';go(page(9,'register'));break}
 case 'housing':{const same=s.homeType===+b;change('homeType',+b);msg(same?'이미 선택한 항목이에요.':'사는 곳을 골랐어요.');break}
 case 'chooseHome':to(9);break
 case 'begin':if(t.stop)break;if(early(k)){msg(pretty(begins())+'부터 신청할 수 있어요.');break}j.auth=!t.visit&&!t.incomplete;j.blocked=false;to(t.instant?13:9);break
 case 'block':to(9,'block');break
 case 'extra':j.extra=['성적증명서'];to(10);break
 case 'arrears':to(9,'arrears');break
 case 'taxCopy':
  j.copyTax=true
  to(10);break
 case 'prior':while(s.stack.at(-1)?.k===k&&s.stack.at(-1).n===9)s.stack.pop();j.at=page(9,k);s.p=j.at;openTask(b);s.tasks[b].parent='extend';break
 case 'docs':
  if(needsHome(k)&&s.homeType<0){msg('사는 곳을 골라 주세요.');break}
  if(k==='move'&&s.moved&&shift(s.moved,15)<date()){msg('신고 기한이 지났어요. 관할 출입국에서 방문 절차를 확인하세요.');break}
  if(k==='move'&&(!s.address.trim()||!s.moved||s.moved>date())){msg('이사한 날과 새 주소를 입력하세요.');break}
  if(k==='move'){markMove(s.moved);j.changed=s.moved;s.changes[0]=s.moved}
  if(k==='register'&&(s.stage!==0||j.arrived)){
   if(!s.arrival||s.arrival>date()){msg('실제로 입국한 날을 입력하세요.');break}
   if(j.arrived)s.stage=1
  }
  if(t.unknown){to(8);break}
  to(10);break
 case 'sample':s.address='오리시 예시로 ••';s.moved=s.moved||date(-1);msg('예시를 넣었어요.');break
 case 'replace':to(10,'replace',b);break
 case 'single':j.done[b]='';collect(b,j);if(j.done[b]&&j.old===b)j.old='';returnToDocs(k);break
 case 'collect':
  j.collected=true;j.trouble=false
  for(const d of allDocs(k))collect(d,j)
  if(j.copyTax)collect(registry.tax.name,j)
  msg('서류를 가져왔어요.');break
 case 'files':case 'filesOne':
  j.selected=a==='filesOne'?[b]:allDocs(k).filter(d=>fileDoc(d)&&!j.done[d])
  to(10,'files',a==='filesOne'?b:'');break
 case 'pick':j.selected=j.selected.includes(b)?j.selected.filter(d=>d!==b):[...j.selected,b];break
 case 'selectAll':j.selected=x?[x]:allDocs(k).filter(d=>fileDoc(d)&&!j.done[d]);break
 case 'insert':storeFiles(j.selected);break
 case 'photo':to(11,'shot',b);break
 case 'retake':to(11,'retry',x,true);break
 case 'blur':case 'shot':to(11,a,x,true);break
 case 'use':
  if(s.months)s.months[x]=''
  s.stale[x]=false;if(j.old===x)j.old='';j.done[x]='사진';s.bag[x]=identity.includes(x)?'신분증':'사진'
  returnToDocs(k);msg('사진을 넣었어요.');break
 case 'ready':j.status='준비 완료';root(5);break
 case 'review':
  if(t.incomplete||t.stop||j.blocked||allDocs(k).some(d=>!j.done[d]))break
  to(t.paid&&!j.charge?24:12);break
 case 'topup':if(!chargeEnabled||expired())break;s.balance=true;s.log='오리알 ○개를 채웠어요.';break
 case 'refund':if(!chargeEnabled)break;s.balance=false;s.log='남은 오리알을 돌려받았어요.';break
 case 'charge':if(!t.paid||!j.auth||j.blocked)break;if(j.charge){to(12,'','',true);break}j.charge=true;s.balance=false;s.log=t.name+'에 오리알 ○개를 썼어요.';to(12,'','',true);break
 case 'stop':if(!j.charge||j.sent)break;s.balance=true;s.log='오리알을 돌려드렸어요. 서류는 내 서류에 남아요.';delete s.tasks[k];s.order=s.order.filter(y=>y!==k);root(5);msg(s.log);break
 case 'official':
  if(t.visit&&!j.fixed)j.status='서류 챙김'
  to(t.visit?17:13);break
 case 'trouble':j.trouble=!j.trouble;break
 case 'manual':j.manual=!j.manual;break
 case 'copy':(j.copied??={})[b]=true;msg(b+' 복사');break
 case 'auth':
  if(t.visit)break
  j.auth=false;j.blocked=true;j.retry=false
  s.stack=s.stack.filter(p=>p.k!==k);to(13,'auth','',true);break
 case 'prepare':to(j.fixed?10:9);break
 case 'closed':to(13,a);break
 case 'retry':
  if(j.blocked){j.retry=(j.retry||0)+1;msg('인증 시도 '+j.retry+'회 · 공식 인증 결과가 필요해요.');break}
  back();msg('사이트가 열렸는지 확인하세요.');break
 case 'reauth':if(j.fixed&&!j.blocked)j.auth=true;break
 case 'verified':
  if(!j.retry||!j.blocked)break
  j.blocked=false;j.auth=true;j.retry=false
  s.stack=s.stack.filter(p=>p.k!==k)
  to(t.instant?13:j.fixed?10:9,'','',true);break
 case 'alarm':j.alert=true;break
 case 'send':
  if(t.incomplete||t.stop||j.end||j.sent&&!j.fixed||j.status==='접수됨'||j.blocked)break
  if(t.visit){
   if(n!==17||(!j.slot&&j.mode!==2&&!j.fixed)||!packingList(k).every(d=>j.packed[d]))break
  }else if(!j.auth||n!==13||s.p.v)break
  if(t.visit)j.office??=offices(k)[j.officeIndex||0]
  if((t.paid&&!j.charge&&!j.fixed)||(!t.instant&&allDocs(k).some(d=>!j.done[d])))break
  s.stack=s.stack.filter(p=>p.k!==k)
  j.sent=true;j.auth=false
  if(t.instant){
   (s.issued??={})[t.name]={name:s.name,day:date(),from:t.destination}
   j.end=true;j.at=page(16,k);s.bag[t.name]='증명서';go(j.at,true)
  }else{
   if(!j.id)record(s,k,j)
   else receipt(j.id).corrected=date()
   j.required=t.docs;j.visit=t.visit;j.destination=t.destination;j.form=t.form
   receipt(j.id).status=j.status='접수됨';
   if(k==='register'&&s.stage===1)s.stage=2
   to(14,'','',true)
  }
  break
 case 'office':if(j.officeIndex===+b){msg('이미 선택한 항목이에요.');break}j.officeIndex=+b;msg('사무소를 골랐어요.');break
 case 'mode':j.dateList??=openDays();j.planDay??=j.dateList[0];if(j.mode===+b){msg('이미 선택한 항목이에요.');break}j.mode=+b;msg('방문 방법을 골랐어요.');break
 case 'slot':if(j.slotIndex===+b){msg('이미 선택한 항목이에요.');break}j.slotIndex=+b;j.planDay=j.dateList[+b];msg('방문일을 골랐어요.');break
 case 'time':if(j.timeIndex===+b){msg('이미 선택한 항목이에요.');break}j.timeIndex=+b;msg('시각을 골랐어요.');break
 case 'pack':j.packed[b]=!j.packed[b];break
 case 'book':
  if(n!==17||j.slot||![0,1].includes(j.mode)||j.mode===1&&pausedFor(k))break
  j.slot=j.planDay||openDays()[j.slotIndex||0];j.time=visitTimes[j.timeIndex||0]
  j.office=offices(k)[j.officeIndex||0]
  j.booking='V'+j.slot.replaceAll('-','')+'01';j.status='예약함';j.required=t.docs;j.visit=true;j.form=t.form
  s.stack=s.stack.filter(p=>p.k!==k);msg('예약 내역을 넣었어요.');break
 case 'result':
  if(!j?.id||j.status!=='접수됨'||!['more','ok','no'].includes(b))break
  s.stack=s.stack.filter(p=>p.k!==k)
  if(b==='more'){
   j.deadline=date(7);j.destination=t.visit?j.office||'관할 사무소':j.destination||t.destination
   j.status='보완 요청';j.badDoc=allDocs(k).includes('재학증명서')?'재학증명서':allDocs(k).at(-1)
  }else{
   j.end=true
   j.status=b==='no'?'불허':t.name.includes('신고')?'신고가 끝났어요':k==='pay'?'납부가 끝났어요':k==='topic'?(s.exam?'성적표를 받았어요':'시험 접수가 끝났어요'):k==='pension'?'연금 반환이 끝났어요':k==='register'?'등록이 끝났어요':'허가됐어요'
   if(b==='no'&&k==='register'&&s.stage===2)s.stage=1
   if(b==='ok'){
    if(k==='extend'){s.expiration='';s.renewed=true;s.stage=3}
    if(k==='register'&&s.stage!==3)s.stage=2
    if(k==='study')change('visa',1)
    if(k==='work')change('visa',visas.indexOf('E-7-4'))
    if(k==='topic'&&s.exam)s.bag['토픽 성적표']='증명서'
   }
  }
  receipt(j.id).status=j.status
  j.at=page(15,k);go(j.at,true);break
 case 'correct':
  j.fixed=true;j.packed[j.badDoc]=false;j.collected=true;j.done[j.badDoc]=''
  if(fileDoc(j.badDoc)){j.selected=[j.badDoc];to(10,'files',j.badDoc,true)}
  else to(11,'shot',j.badDoc,true)
  break
 case 'restart':s.tasks[k]=newJob(k);root(5);go(page(8,k));go(page(23,'','0'));break
 case 'save':s.bag[t.name]='증명서';msg('내 서류에 저장했어요.');break
 case 'share':msg('보낼 서류를 준비했어요. 실제로 보내지 않았어요.');break
 case 'rescan':if(s.months)s.months[x]='';s.bag[x]=[idCard,passport].includes(x)?'신분증':'사진';msg('새 사진을 저장했어요.');break
 case 'paper':{
  go({...page(19,'','',b),from:s.p.v==='request'?s.p.x:''});break}
 case 'history':go(page(19,'','receipt',b));break
 case 'receipt':go(page(19,'','history',b));break
 case 'example':if(photoURL)URL.revokeObjectURL(photoURL);photoURL='';draft=(mail()[s.letter||0]||mail()[0])[1]();msg('예시 글을 넣었어요.');break
 case 'read':
  if(b==='photo')draft=(mail()[s.letter||0]||mail()[0])[1]()
  if(!draft.trim()){msg('먼저 받은 글을 넣어 주세요.');break}
  go(page(21,'','answer'));break
 case 'follow':followLetter();break
 case 'request':go(page(21,'','request',b));break
 case 'issue':{
  const r=request(b);openTask(r.k);s.tasks[r.k].requestId=b;break}
 case 'marked':case 'confirmed':{
  const r=request(b)
  if(matchPaper(r)&&!r.status)r.status=a==='marked'?'내가 표시함':'접수됨'
  break}
 case 'changes':go(page(25));break
 case 'kind':s.changeDay=s.changes[b]||'';s.newExpiry=s.changes[4]?s.expiration:'';go(page(25,'','when',b));break
 case 'today':s.changeDay=date();msg('오늘로 넣었어요.');break
 case 'plan':saveChange(+b);break
 case 'renewal':go(page(26));break
 case 'export':exportAll();break
 case 'listen':{
  const engine=globalThis.speechSynthesis
  if(engine&&engine.getVoices().some(v=>v.lang.startsWith('ko')&&v.localService)){
    const u=new SpeechSynthesisUtterance(b);u.lang='ko-KR';u.voice=engine.getVoices().find(v=>v.lang.startsWith('ko')&&v.localService)
    engine.cancel();engine.speak(u);msg('문장을 읽어요.')
  }else msg('이 기기에서 한국어 음성을 찾지 못했어요.')
  break}
 case 'placeNext':s.place=((s.place||0)+1)%Object.keys(phrases).length;break
 case 'large':go(page(22,'','large',b));break
 case 'setting':go(b==='2'?page(24):page(23,'',b));break
 case 'toggle':s.alerts=!s.alerts;break
 case 'help':go(page(23,'','5',x===b?'':b),true);break
 case 'invite':msg('추천 글을 복사했어요.');break
 default:throw Error(action)
 }
}
if(typeof document!=='undefined'){
 const phone=document.getElementById('phone'),scene=document.getElementById('scene'),tools=document.getElementById('effects'),storage='ori-demo-1231-4'
 try{const data=localStorage.getItem(storage);if(data)s=JSON.parse(data)}catch{}
 function save(){try{localStorage.setItem(storage,JSON.stringify(s))}catch{s.notice='저장 공간이 없어 이번에만 이어져요.'}}
 function draw(scroll=0){
  save()
  phone.innerHTML=view()
  tools.innerHTML=effects()
  scene.options[0].textContent='상황 고르기 · '+scenes[s.scene]
  phone.querySelector('main').scrollTop=scroll
 }
 function run(action){
  const before=s.p
  const y=phone.querySelector('main').scrollTop
  dispatch(action)
  draw(before===s.p&&action!=='group'?y:0)
  if(action.startsWith('group|')&&s.group>=0)phone.querySelector('[data-do="group|'+s.group+'"]')?.scrollIntoView({block:'start'})
 }
 scene.innerHTML='<option value="-1" disabled>상황 고르기</option>'+opts(scenes,s.scene)
 scene.value='-1'
 scene.onchange=()=>{if(photoURL)URL.revokeObjectURL(photoURL);s=start(+scene.value);draft=s.scene===9?letters[2][1]():"";photoURL="";scene.value='-1';draw()}
 tools.onclick=phone.onclick=e=>{const b=e.target.closest('button');if(b)run(b.dataset.do)}
 phone.onsubmit=e=>{e.preventDefault();run('search')}
 phone.oninput=e=>{if(e.target.dataset.letter){draft=e.target.value;return}if(e.target.tagName==='INPUT'&&e.target.dataset.field){change(e.target.dataset.field,e.target.value);save()}}
 phone.onchange=e=>{
  if(e.target.dataset?.field==='courseStart'){draw();return}
  if(e.target.dataset.month){
   const m=e.target.value
   if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(m)||m>monthOf(date()))s.notice='이번 달이나 그 이전 달을 넣으세요.'
   else{(s.months??={})[s.p.x]=m;s.notice='뗀 달을 저장했어요.'}
   draw();return
  }
  if(e.target.dataset.message){
   const file=e.target.files[0]
   if(!file)return
   if(!file.type.startsWith('image/')){s.notice='사진 파일을 골라 주세요.';draw();return}
   draft=''
   if(photoURL)URL.revokeObjectURL(photoURL)
   photoURL=URL.createObjectURL(file)
   const url=photoURL
   const manual=()=>{if(photoURL===url){s.notice='사진에서 글을 길게 눌러 복사하거나 아래에 직접 적으세요.';draw()}}
   if(!globalThis.TextDetector||!globalThis.createImageBitmap){manual();return}
   createImageBitmap(file).then(image=>new TextDetector().detect(image)).then(rows=>{
    if(url!==photoURL||draft||s.p.n!==21||s.p.v)return
    draft=rows.map(row=>row.rawValue).join('\n')
    if(!draft.trim()){manual();return}
    s.notice='사진에서 읽은 글이 맞는지 확인하세요.';draw()
   }).catch(manual)
   return
  }
  if(e.target.type==='file'){
   const d=e.target.dataset.doc,file=e.target.files[0]
   if(!file)return
   const label=x=>x.replace(/\s/g,'').normalize('NFC')
   const stem=file.name.replace(/\.(pdf|png|jpe?g|heic|webp)$/i,'')
   if(!d||!allDocs(s.p.k).includes(d)||stem===file.name||label(stem)!==label(d)){
    s.tasks[s.p.k].selected=[]
    s.notice='파일 이름을 서류 칸의 이름과 같게 바꿔 주세요.'
   }else{
    storeFiles([d]);s.notice=d+' 칸에 넣었어요.'
   }
   draw();return
  }
  if(e.target.tagName==='SELECT'){change(e.target.dataset.field,+e.target.value);draw(phone.querySelector('main').scrollTop)}}
 draw()
}

;(()=>{
 const box=document.getElementById('intro'),scene=document.getElementById('scene')
 const list=[[9,'한국어 글을 받았을 때'],[3,'비자 연장할 때'],[2,'평소 홈'],[6,'회사에서 일하는 사람'],[7,'한국인과 결혼한 사람']]
 box.innerHTML='<div><img src="icon-180.png" alt="Ori"><h1>Ori 시연용이에요</h1><p>눌러 보는 견본이에요. 실제로 신청·발급·결제되지 않아요. 진짜 이름이나 번호는 넣지 마세요.</p><button class="primary" data-n="8">처음부터 보기</button>'+list.map(a=>'<button data-n="'+a[0]+'">'+a[1]+'</button>').join('')+'</div>'
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;scene.value=b.dataset.n;scene.onchange();box.remove()}
})()
