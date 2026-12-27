/* Korea Trip Kit — Legal stays finder (2026-12-27)
   One shared script for all six language editions. UI strings and search aliases are embedded below.
   The stay data is fetched once from assets/legal-stays.json (static, gzip-friendly, columnar). */
(function () {
  'use strict';
  var APP = document.getElementById('ls-app');
  if (!APP) return;

  var STR = {"en":{"loading":"Loading the stay list…","loadError":"The stay list could not be loaded. Check your connection and refresh the page.","searchLabel":"Search stays","placeholder":"Name, street, district or area — e.g. Hongdae, Mapo-gu, Haeundae","clear":"Clear search","quickLabel":"Popular areas:","regionLabel":"Region","all":"All regions","districtLabel":"District or city","allDistricts":"All districts","showing":"Showing {from}–{to} of {total} stays","showingOne":"Showing 1 stay","inRegion":" in {region}","inDistrict":" · {district}","more":"Show {n} more · {left} left","reset":"Reset filters","noneTitle":"No stay matches that search","noneBody":"Try a shorter word, a different spelling, or reset the filters and pick a region.","licensed":"Registered","updated":"Updated","phone":"Phone","rooms":"Rooms","roomUnit":"{n} rooms","roomOne":"{n} room","area":"Area","map":"Map","copy":"Copy address","copied":"Copied ✓","copyFail":"Copy failed","quick":["Hongdae","Myeongdong","Gangnam","Itaewon","Seongsu","Haeundae"],"regions":{"서울특별시":"Seoul","부산광역시":"Busan","경기도":"Gyeonggi","전북특별자치도":"Jeonbuk","대전광역시":"Daejeon","대구광역시":"Daegu","전남광주통합특별시":"Gwangju–Jeonnam","강원특별자치도":"Gangwon","경상북도":"Gyeongbuk","인천광역시":"Incheon","경상남도":"Gyeongnam","울산광역시":"Ulsan","충청북도":"Chungbuk","충청남도":"Chungnam","세종특별자치시":"Sejong"},"jibun":"Lot no."},"ja":{"loading":"宿リストを読み込み中…","loadError":"宿リストを読み込めませんでした。接続を確認してページを再読み込みしてください。","searchLabel":"宿を検索","placeholder":"宿名・通り・区・エリア — 例：弘大、麻浦区、海雲台","clear":"検索をクリア","quickLabel":"人気エリア：","regionLabel":"地域","all":"すべての地域","districtLabel":"区・市","allDistricts":"すべての区・市","showing":"{total}軒中 {from}〜{to}軒目を表示","showingOne":"1軒を表示","inRegion":"（{region}）","inDistrict":"・{district}","more":"さらに{n}軒を表示（残り{left}軒）","reset":"絞り込みをリセット","noneTitle":"一致する宿がありません","noneBody":"短い言葉や別の表記で試すか、絞り込みをリセットして地域を選んでください。","licensed":"登録日","updated":"最終更新","phone":"電話","rooms":"客室","roomUnit":"{n}室","area":"面積","map":"地図","copy":"住所をコピー","copied":"コピーしました ✓","copyFail":"コピーできませんでした","quick":["弘大","明洞","江南","梨泰院","聖水","海雲台"],"regions":{"서울특별시":"ソウル","부산광역시":"プサン","경기도":"京畿道","전북특별자치도":"全北特別自治道","대전광역시":"大田","대구광역시":"テグ","전남광주통합특별시":"光州・全南","강원특별자치도":"江原特別自治道","경상북도":"慶尚北道","인천광역시":"インチョン","경상남도":"慶尚南道","울산광역시":"ウルサン","충청북도":"忠清北道","충청남도":"忠清南道","세종특별자치시":"世宗"},"jibun":"地番住所"},"th":{"loading":"กำลังโหลดรายชื่อที่พัก…","loadError":"โหลดรายชื่อที่พักไม่ได้ กรุณาตรวจการเชื่อมต่อแล้วรีเฟรชหน้าใหม่","searchLabel":"ค้นหาที่พัก","placeholder":"ชื่อ ถนน เขต หรือย่าน — เช่น Hongdae, Mapo-gu, Haeundae","clear":"ล้างการค้นหา","quickLabel":"ย่านยอดนิยม:","regionLabel":"ภาค","all":"ทุกภาค","districtLabel":"เขต/อำเภอ","allDistricts":"ทุกเขต/อำเภอ","showing":"แสดง {from}–{to} จากทั้งหมด {total} แห่ง","showingOne":"แสดง 1 แห่ง","inRegion":" ใน{region}","inDistrict":" · {district}","more":"แสดงเพิ่ม {n} แห่ง · เหลือ {left}","reset":"ล้างตัวกรอง","noneTitle":"ไม่พบที่พักที่ตรงกัน","noneBody":"ลองใช้คำที่สั้นลง สะกดแบบอื่น หรือล้างตัวกรองแล้วเลือกภาค","licensed":"จดทะเบียน","updated":"อัปเดต","phone":"โทร","rooms":"ห้องพัก","roomUnit":"{n} ห้อง","area":"พื้นที่","map":"แผนที่","copy":"คัดลอกที่อยู่","copied":"คัดลอกแล้ว ✓","copyFail":"คัดลอกไม่สำเร็จ","quick":["ฮงแด","เมียงดง","คังนัม","อีแทวอน","ซองซู","แฮอุนแด"],"regions":{"서울특별시":"โซล","부산광역시":"ปูซาน","경기도":"คยองกี","전북특별자치도":"จอนบุก","대전광역시":"แทจอน","대구광역시":"แทกู","전남광주통합특별시":"ควังจู–จอนนัม","강원특별자치도":"คังวอน","경상북도":"คยองบุก","인천광역시":"อินชอน","경상남도":"คยองนัม","울산광역시":"อุลซาน","충청북도":"ชุงบุก","충청남도":"ชุงนัม","세종특별자치시":"เซจง"},"jibun":"ที่อยู่เลขที่ดิน"},"vi":{"loading":"Đang tải danh sách chỗ ở…","loadError":"Không tải được danh sách chỗ ở. Kiểm tra kết nối và tải lại trang.","searchLabel":"Tìm chỗ ở","placeholder":"Tên, đường, quận hoặc khu — vd. Hongdae, Mapo-gu, Haeundae","clear":"Xóa tìm kiếm","quickLabel":"Khu phố phổ biến:","regionLabel":"Vùng","all":"Tất cả vùng","districtLabel":"Quận/huyện","allDistricts":"Tất cả quận/huyện","showing":"Hiển thị {from}–{to} trong {total} chỗ ở","showingOne":"Hiển thị 1 chỗ ở","inRegion":" · {region}","inDistrict":" · {district}","more":"Xem thêm {n} · còn {left}","reset":"Xóa bộ lọc","noneTitle":"Không có chỗ ở phù hợp","noneBody":"Thử từ ngắn hơn, cách viết khác, hoặc xóa bộ lọc rồi chọn vùng.","licensed":"Đăng ký","updated":"Cập nhật","phone":"Điện thoại","rooms":"Phòng","roomUnit":"{n} phòng","area":"Diện tích","map":"Bản đồ","copy":"Sao chép địa chỉ","copied":"Đã sao chép ✓","copyFail":"Sao chép thất bại","quick":["Hongdae","Myeongdong","Gangnam","Itaewon","Seongsu","Haeundae"],"regions":{"서울특별시":"Seoul","부산광역시":"Busan","경기도":"Gyeonggi","전북특별자치도":"Jeonbuk","대전광역시":"Daejeon","대구광역시":"Daegu","전남광주통합특별시":"Gwangju–Jeonnam","강원특별자치도":"Gangwon","경상북도":"Gyeongbuk","인천광역시":"Incheon","경상남도":"Gyeongnam","울산광역시":"Ulsan","충청북도":"Chungbuk","충청남도":"Chungnam","세종특별자치시":"Sejong"},"jibun":"Địa chỉ lô đất"},"zh-cn":{"loading":"正在加载住宿名单…","loadError":"无法加载住宿名单。请检查网络连接并刷新页面。","searchLabel":"搜索住宿","placeholder":"名称、道路、区或商圈——如 弘大、麻浦区、海云台","clear":"清除搜索","quickLabel":"热门商圈：","regionLabel":"地区","all":"全部地区","districtLabel":"区/市/郡","allDistricts":"全部区/市/郡","showing":"显示第 {from}–{to} 家，共 {total} 家","showingOne":"找到 1 家","inRegion":" · {region}","inDistrict":" · {district}","more":"再看 {n} 家 · 还剩 {left} 家","reset":"重置筛选","noneTitle":"没有符合条件的住宿","noneBody":"试试更短的词或别的写法，或重置筛选后选择地区。","licensed":"登记日","updated":"更新","phone":"电话","rooms":"客房","roomUnit":"{n} 间","area":"面积","map":"地图","copy":"复制地址","copied":"已复制 ✓","copyFail":"复制失败","quick":["弘大","明洞","江南","梨泰院","圣水","海云台"],"regions":{"서울특별시":"首尔","부산광역시":"釜山","경기도":"京畿道","전북특별자치도":"全北特别自治道","대전광역시":"大田","대구광역시":"大邱","전남광주통합특별시":"光州·全南","강원특별자치도":"江原特别自治道","경상북도":"庆尚北道","인천광역시":"仁川","경상남도":"庆尚南道","울산광역시":"蔚山","충청북도":"忠清北道","충청남도":"忠清南道","세종특별자치시":"世宗特别自治市"},"jibun":"地番地址"},"zh-tw":{"loading":"正在載入住宿名單…","loadError":"無法載入住宿名單。請檢查網路連線並重新整理頁面。","searchLabel":"搜尋住宿","placeholder":"名稱、道路、區或商圈——如 弘大、麻浦區、海雲台","clear":"清除搜尋","quickLabel":"熱門商圈：","regionLabel":"地區","all":"全部地區","districtLabel":"區/市/郡","allDistricts":"全部區/市/郡","showing":"顯示第 {from}–{to} 家，共 {total} 家","showingOne":"找到 1 家","inRegion":" · {region}","inDistrict":" · {district}","more":"再看 {n} 家 · 還剩 {left} 家","reset":"重設篩選","noneTitle":"沒有符合條件的住宿","noneBody":"試試更短的詞或別的說法，或重設篩選後選擇地區。","licensed":"登記日","updated":"更新","phone":"電話","rooms":"客房","roomUnit":"{n} 間","area":"面積","map":"地圖","copy":"複製地址","copied":"已複製 ✓","copyFail":"複製失敗","quick":["弘大","明洞","江南","梨泰院","聖水","海雲台"],"regions":{"서울특별시":"首爾","부산광역시":"釜山","경기도":"京畿道","전북특별자치도":"全北特別自治道","대전광역시":"大田","대구광역시":"大邱","전남광주통합특별시":"光州·全南","강원특별자치도":"江原特別自治道","경상북도":"慶尚北道","인천광역시":"仁川","경상남도":"慶尚南道","울산광역시":"蔚山","충청북도":"忠清北道","충청남도":"忠清南道","세종특별자치시":"世宗特別自治市"},"jibun":"地番地址"}};
  var ALIAS = {"hongdae":["홍대","홍익","서교","연남","동교","양화로"],"hongik":["홍익","서교"],"홍대":["홍대","홍익","서교","연남","동교"],"홍대입구":["홍대","홍익","서교","연남","동교"],"弘大":["홍대","홍익","서교","연남","동교"],"ホンデ":["홍대","홍익","서교","연남","동교"],"ฮงแด":["홍대","홍익","서교","연남","동교"],"yeonnam":["연남"],"연남":["연남"],"mangwon":["망원"],"망원":["망원"],"hapjeong":["합정"],"합정":["합정"],"sangsu":["상수"],"상수":["상수"],"gongdeok":["공덕"],"공덕":["공덕"],"myeongdong":["명동"],"myeong-dong":["명동"],"myeong dong":["명동"],"명동":["명동"],"明洞":["명동"],"ミョンドン":["명동"],"เมียงดง":["명동"],"มิยองดง":["명동"],"gangnam":["강남구"],"gangnam-gu":["강남구"],"강남":["강남구"],"江南":["강남구"],"カンナム":["강남구"],"คังนัม":["강남구"],"itaewon":["이태원"],"이태원":["이태원"],"梨泰院":["이태원"],"イテウォン":["이태원"],"อีแทวอน":["이태원"],"seongsu":["성수동"],"성수":["성수동"],"聖水":["성수동"],"圣水":["성수동"],"ソンス":["성수동"],"ซองซู":["성수동"],"haeundae":["해운대"],"해운대":["해운대"],"海雲臺":["해운대"],"海雲台":["해운대"],"海云台":["해운대"],"ヘウンデ":["해운대"],"แฮอุนแด":["해운대"],"jeonju":["전주"],"전주":["전주"],"全州":["전주"],"チョンジュ":["전주"],"จอนจู":["전주"],"busan":["부산"],"pusan":["부산"],"부산":["부산"],"釜山":["부산"],"プサン":["부산"],"ปูซาน":["부산"],"seoul":["서울"],"서울":["서울"],"首尔":["서울"],"首爾":["서울"],"ソウル":["서울"],"โซล":["서울"],"sinchon":["신촌"],"신촌":["신촌"],"新村":["신촌"],"シンチョン":["신촌"],"ซินชอน":["신촌"],"ewha":["이대","대현"],"ehwa":["이대","대현"],"이대":["이대","대현"],"梨花":["이대","대현"],"イデ":["이대","대현"],"อีแด":["이대","대현"],"jamsil":["잠실"],"잠실":["잠실"],"蠶室":["잠실"],"蚕室":["잠실"],"チャムシル":["잠실"],"ชัมซิล":["잠실"],"konkuk":["건대","자양","화양"],"geondae":["건대","자양","화양"],"건대":["건대","자양","화양"],"建大":["건대","자양","화양"],"コンデ":["건대","자양","화양"],"คอนแด":["건대","자양","화양"],"insadong":["인사동"],"insa-dong":["인사동"],"인사동":["인사동"],"仁寺洞":["인사동"],"インサドン":["인사동"],"อินซาดง":["인사동"],"bukchon":["북촌","삼청","가회","계동"],"북촌":["북촌","삼청","가회","계동"],"北村":["북촌","삼청","가회","계동"],"プクチョン":["북촌","삼청","가회","계동"],"บุกชอน":["북촌","삼청","가회","계동"],"samcheong":["삼청"],"삼청":["삼청"],"seochon":["서촌","청운","효자","누하","통인","체부"],"서촌":["서촌","청운","효자","누하","통인","체부"],"gwanghwamun":["광화문"],"광화문":["광화문"],"光化門":["광화문"],"光化门":["광화문"],"クァンファムン":["광화문"],"ควังฮัวมุน":["광화문"],"jongno":["종로구"],"jongno-gu":["종로구"],"종로":["종로구"],"鍾路":["종로구"],"钟路":["종로구"],"チョンノ":["종로구"],"ชงโน":["종로구"],"euljiro":["을지로"],"을지로":["을지로"],"cityhall":["시청","무교","태평로","세종대로","북창","서소문","정동","수하","다동","청진"],"시청":["시청","무교","태평로","세종대로","서소문","정동"],"city hall":["시청","무교","태평로","세종대로","북창","서소문","정동","수하","다동","청진"],"dongdaemun":["동대문"],"동대문":["동대문"],"東大門":["동대문"],"东大门":["동대문"],"トンデムン":["동대문"],"ดงแดมุน":["동대문"],"namsan":["남산","회현","필동"],"남산":["남산","회현","필동"],"yongsan":["용산구"],"yongsan-gu":["용산구"],"용산":["용산구"],"龍山":["용산구"],"龙山":["용산구"],"ヨンサン":["용산구"],"ยงซาน":["용산구"],"hannam":["한남"],"한남":["한남"],"haebangchon":["해방촌","용산동2가"],"해방촌":["해방촌"],"seomyeon":["서면","부전"],"서면":["서면","부전"],"西面":["서면","부전"],"ソミョン":["서면","부전"],"ซอมยอน":["서면","부전"],"gwangalli":["광안"],"광안리":["광안"],"광안":["광안"],"nampo":["남포","자갈치"],"남포":["남포","자갈치"],"南浦":["남포","자갈치"],"ナンポ":["남포","자갈치"],"นัมโพ":["남포","자갈치"],"songdo":["송도"],"송도":["송도"],"松島":["송도"],"松岛":["송도"],"ソンド":["송도"],"ซงโด":["송도"],"yeouido":["여의도"],"여의도":["여의도"],"汝矣島":["여의도"],"ヨイド":["여의도"],"ยออีโด":["여의도"],"mullae":["문래"],"문래":["문래"],"yeongdeungpo":["영등포"],"영등포":["영등포"],"guro":["구로"],"구로":["구로"],"gwanak":["관악"],"관악":["관악"],"sillim":["신림"],"신림":["신림"],"sadang":["사당"],"사당":["사당"],"suwon":["수원"],"수원":["수원"],"水原":["수원"],"スウォン":["수원"],"ซูวอน":["수원"],"gyeongju":["경주"],"경주":["경주"],"慶州":["경주"],"庆州":["경주"],"キョンジュ":["경주"],"คยองจู":["경주"],"gangneung":["강릉"],"강릉":["강릉"],"江陵":["강릉"],"カンヌン":["강릉"],"คังนึง":["강릉"],"chuncheon":["춘천"],"춘천":["춘천"],"春川":["춘천"],"チュンチョン":["춘천"],"ชุนชอน":["춘천"],"sokcho":["속초"],"속초":["속초"],"束草":["속초"],"ソクチョ":["속초"],"ซกโช":["속초"],"incheon":["인천"],"인천":["인천"],"仁川":["인천"],"インチョン":["인천"],"อินชอน":["인천"],"airport":["공항","운서","영종"],"공항":["공항","운서","영종"],"空港":["공항","운서","영종"],"机场":["공항","운서","영종"],"機場":["공항","운서","영종"],"สนามบิน":["공항","운서","영종"],"daegu":["대구"],"대구":["대구"],"大邱":["대구"],"テグ":["대구"],"แทกู":["대구"],"daejeon":["대전"],"대전":["대전"],"大田":["대전"],"テジョン":["대전"],"แทจอน":["대전"],"gwangju":["광주"],"광주":["광주"],"光州":["광주"],"クァンジュ":["광주"],"ควังจู":["광주"],"ulsan":["울산"],"울산":["울산"],"蔚山":["울산"],"ウルサン":["울산"],"อุลซาน":["울산"],"sejong":["세종"],"세종":["세종"],"世宗":["세종"],"セジョン":["세종"],"เซจง":["세종"],"gyeonggi":["경기"],"경기":["경기"],"京畿":["경기"],"キョンギ":["경기"],"คยองกี":["경기"],"gangwon":["강원"],"강원":["강원"],"江原":["강원"],"カンウォン":["강원"],"คังวอน":["강원"],"mapo":["마포구"],"마포":["마포구"],"麻浦":["마포구"],"マポ":["마포구"],"มาพอ":["마포구"],"seoul station":["서울역","중림","청파"],"서울역":["서울역","중림","청파"],"gangnam station":["역삼","서초"],"hongdae street":["홍대","홍익","서교","연남","동교"],"incheon airport":["공항","운서","영종"],"seongdong":["성동"],"seongbuk":["성북"],"seocho":["서초"],"songpa":["송파"],"gangdong":["강동"],"gwangjin":["광진"],"dongjak":["동작"],"yangcheon":["양천"],"eunpyeong":["은평"],"seodaemun":["서대문"],"jungnang":["중랑"],"gangbuk":["강북"],"nowon":["노원"],"dobong":["도봉"],"geumcheon":["금천"],"gangseo":["강서"],"suyeong":["수영"],"yeongdo":["영도"],"busanjin":["부산진"],"dongnae":["동래"],"sasang":["사상"],"saha":["사하"],"yeonje":["연제"],"geumjeong":["금정"],"gijang":["기장"],"mapo-gu":["마포구"],"gwanak-gu":["관악구"],"seodaemun-gu":["서대문구"],"jung-gu":["중구"],"jung":["중구"],"gwangjin-gu":["광진구"],"songpa-gu":["송파구"],"seongdong-gu":["성동구"],"gangdong-gu":["강동구"],"gangseo-gu":["강서구"],"eunpyeong-gu":["은평구"],"seongbuk-gu":["성북구"],"yeongdeungpo-gu":["영등포구"],"dongdaemun-gu":["동대문구"],"dongjak-gu":["동작구"],"yangcheon-gu":["양천구"],"seocho-gu":["서초구"],"guro-gu":["구로구"],"jungnang-gu":["중랑구"],"gangbuk-gu":["강북구"],"nowon-gu":["노원구"],"dobong-gu":["도봉구"],"geumcheon-gu":["금천구"],"suyeong-gu":["수영구"],"haeundae-gu":["해운대구"],"yeongdo-gu":["영도구"],"busanjin-gu":["부산진구"],"dong-gu":["동구"],"dong":["동구"],"seo-gu":["서구"],"nam-gu":["남구"],"yeonje-gu":["연제구"],"saha-gu":["사하구"],"geumjeong-gu":["금정구"],"dongnae-gu":["동래구"],"sasang-gu":["사상구"],"suwon-si paldal-gu":["수원시 팔달구"],"paldal":["수원시 팔달구"],"suwon-si jangan-gu":["수원시 장안구"],"jangan":["수원시 장안구"],"goyang-si ilsanseo-gu":["고양시 일산서구"],"ilsanseo":["고양시 일산서구"],"goyang-si ilsandong-gu":["고양시 일산동구"],"ilsandong":["고양시 일산동구"],"seongnam-si bundang-gu":["성남시 분당구"],"bundang":["성남시 분당구"],"goyang-si deogyang-gu":["고양시 덕양구"],"deogyang":["고양시 덕양구"],"pyeongtaek-si":["평택시"],"pyeongtaek":["평택시"],"hwaseong-si dongtan-gu":["화성시 동탄구"],"dongtan":["화성시 동탄구"],"suwon-si yeongtong-gu":["수원시 영통구"],"yeongtong":["수원시 영통구"],"suwon-si gwonseon-gu":["수원시 권선구"],"gwonseon":["수원시 권선구"],"ansan-si sangnok-gu":["안산시 상록구"],"sangnok":["안산시 상록구"],"hanam-si":["하남시"],"hanam":["하남시"],"paju-si":["파주시"],"paju":["파주시"],"bucheon-si sosa-gu":["부천시 소사구"],"sosa":["부천시 소사구"],"siheung-si":["시흥시"],"siheung":["시흥시"],"bucheon-si ojeong-gu":["부천시 오정구"],"ojeong":["부천시 오정구"],"bucheon-si wonmi-gu":["부천시 원미구"],"wonmi":["부천시 원미구"],"anyang-si dongan-gu":["안양시 동안구"],"dongan":["안양시 동안구"],"osan-si":["오산시"],"osan":["오산시"],"anyang-si manan-gu":["안양시 만안구"],"manan":["안양시 만안구"],"yongin-si giheung-gu":["용인시 기흥구"],"giheung":["용인시 기흥구"],"uijeongbu-si":["의정부시"],"uijeongbu":["의정부시"],"gwacheon-si":["과천시"],"gwacheon":["과천시"],"yeoju-si":["여주시"],"yeoju":["여주시"],"dongducheon-si":["동두천시"],"dongducheon":["동두천시"],"namyangju-si":["남양주시"],"namyangju":["남양주시"],"yongin-si suji-gu":["용인시 수지구"],"suji":["용인시 수지구"],"gimpo-si":["김포시"],"gimpo":["김포시"],"ansan-si danwon-gu":["안산시 단원구"],"danwon":["안산시 단원구"],"hwaseong-si byeongjeom-gu":["화성시 병점구"],"byeongjeom":["화성시 병점구"],"yongin-si cheoin-gu":["용인시 처인구"],"cheoin":["용인시 처인구"],"seongnam-si sujeong-gu":["성남시 수정구"],"sujeong":["성남시 수정구"],"guri-si":["구리시"],"guri":["구리시"],"yangju-si":["양주시"],"yangju":["양주시"],"gwangju-si":["광주시"],"seongnam-si jungwon-gu":["성남시 중원구"],"jungwon":["성남시 중원구"],"anseong-si":["안성시"],"anseong":["안성시"],"jeonju-si wansan-gu":["전주시 완산구"],"wansan":["전주시 완산구"],"gunsan-si":["군산시"],"gunsan":["군산시"],"jeonju-si deokjin-gu":["전주시 덕진구"],"deokjin":["전주시 덕진구"],"iksan-si":["익산시"],"iksan":["익산시"],"namwon-si":["남원시"],"namwon":["남원시"],"jeongeup-si":["정읍시"],"jeongeup":["정읍시"],"wanju-gun":["완주군"],"wanju":["완주군"],"yuseong-gu":["유성구"],"yuseong":["유성구"],"daedeok-gu":["대덕구"],"daedeok":["대덕구"],"suseong-gu":["수성구"],"suseong":["수성구"],"buk-gu":["북구"],"dalseo-gu":["달서구"],"dalseo":["달서구"],"yeosu-si":["여수시"],"yeosu":["여수시"],"mokpo-si":["목포시"],"mokpo":["목포시"],"gwangsan-gu":["광산구"],"gwangsan":["광산구"],"suncheon-si":["순천시"],"suncheon":["순천시"],"naju-si":["나주시"],"naju":["나주시"],"gurye-gun":["구례군"],"gurye":["구례군"],"gangneung-si":["강릉시"],"chuncheon-si":["춘천시"],"sokcho-si":["속초시"],"wonju-si":["원주시"],"wonju":["원주시"],"taebaek-si":["태백시"],"taebaek":["태백시"],"samcheok-si":["삼척시"],"samcheok":["삼척시"],"donghae-si":["동해시"],"donghae":["동해시"],"gyeongju-si":["경주시"],"pohang-si buk-gu":["포항시 북구"],"andong-si":["안동시"],"andong":["안동시"],"pohang-si nam-gu":["포항시 남구"],"gumi-si":["구미시"],"gumi":["구미시"],"gyeongsan-si":["경산시"],"gyeongsan":["경산시"],"yeongcheon-si":["영천시"],"yeongcheon":["영천시"],"yeongju-si":["영주시"],"yeongju":["영주시"],"gimcheon-si":["김천시"],"gimcheon":["김천시"],"mungyeong-si":["문경시"],"mungyeong":["문경시"],"yeongjong-gu":["영종구"],"yeongjong":["영종구"],"jemulpo-gu":["제물포구"],"jemulpo":["제물포구"],"michuhol-gu":["미추홀구"],"michuhol":["미추홀구"],"gyeyang-gu":["계양구"],"gyeyang":["계양구"],"seohae-gu":["서해구"],"seohae":["서해구"],"namdong-gu":["남동구"],"namdong":["남동구"],"bupyeong-gu":["부평구"],"bupyeong":["부평구"],"yeonsu-gu":["연수구"],"yeonsu":["연수구"],"geomdan-gu":["검단구"],"geomdan":["검단구"],"tongyeong-si":["통영시"],"tongyeong":["통영시"],"geoje-si":["거제시"],"geoje":["거제시"],"jinju-si":["진주시"],"jinju":["진주시"],"gimhae-si":["김해시"],"gimhae":["김해시"],"changwon-si jinhae-gu":["창원시 진해구"],"jinhae":["창원시 진해구"],"changwon-si uichang-gu":["창원시 의창구"],"uichang":["창원시 의창구"],"sacheon-si":["사천시"],"sacheon":["사천시"],"changwon-si seongsan-gu":["창원시 성산구"],"seongsan":["창원시 성산구"],"miryang-si":["밀양시"],"miryang":["밀양시"],"yangsan-si":["양산시"],"yangsan":["양산시"],"cheongju-si heungdeok-gu":["청주시 흥덕구"],"heungdeok":["청주시 흥덕구"],"cheongju-si sangdang-gu":["청주시 상당구"],"sangdang":["청주시 상당구"],"cheongju-si seowon-gu":["청주시 서원구"],"seowon":["청주시 서원구"],"cheongju-si cheongwon-gu":["청주시 청원구"],"cheongwon":["청주시 청원구"],"jecheon-si":["제천시"],"jecheon":["제천시"],"chungju-si":["충주시"],"chungju":["충주시"],"jeungpyeong-gun":["증평군"],"jeungpyeong":["증평군"],"gongju-si":["공주시"],"gongju":["공주시"],"cheonan-si seobuk-gu":["천안시 서북구"],"seobuk":["천안시 서북구"],"boryeong-si":["보령시"],"boryeong":["보령시"],"asan-si":["아산시"],"asan":["아산시"],"cheonan-si dongnam-gu":["천안시 동남구"],"dongnam":["천안시 동남구"],"nonsan-si":["논산시"],"nonsan":["논산시"],"seosan-si":["서산시"],"seosan":["서산시"],"taean-gun":["태안군"],"taean":["태안군"],"dangjin-si":["당진시"],"dangjin":["당진시"],"gyeryong-si":["계룡시"],"gyeryong":["계룡시"]};
  var PHRASES = ["hwaseong-si byeongjeom-gu","cheongju-si heungdeok-gu","cheongju-si cheongwon-gu","changwon-si seongsan-gu","cheongju-si sangdang-gu","goyang-si ilsandong-gu","seongnam-si bundang-gu","hwaseong-si dongtan-gu","seongnam-si sujeong-gu","seongnam-si jungwon-gu","changwon-si uichang-gu","goyang-si ilsanseo-gu","goyang-si deogyang-gu","suwon-si yeongtong-gu","changwon-si jinhae-gu","cheongju-si seowon-gu","cheonan-si dongnam-gu","suwon-si gwonseon-gu","bucheon-si ojeong-gu","yongin-si giheung-gu","jeonju-si deokjin-gu","cheonan-si seobuk-gu","ansan-si sangnok-gu","bucheon-si wonmi-gu","anyang-si dongan-gu","yongin-si cheoin-gu","jeonju-si wansan-gu","suwon-si paldal-gu","suwon-si jangan-gu","bucheon-si sosa-gu","anyang-si manan-gu","ansan-si danwon-gu","yongin-si suji-gu","pohang-si buk-gu","pohang-si nam-gu","gangnam station","incheon airport","hongdae street","seoul station","myeong dong","city hall"];
  var ROMAN = {"마포구":"Mapo-gu","용산구":"Yongsan-gu","관악구":"Gwanak-gu","종로구":"Jongno-gu","서대문구":"Seodaemun-gu","강남구":"Gangnam-gu","중구":"Jung-gu","광진구":"Gwangjin-gu","송파구":"Songpa-gu","성동구":"Seongdong-gu","강동구":"Gangdong-gu","강서구":"Gangseo-gu","은평구":"Eunpyeong-gu","성북구":"Seongbuk-gu","영등포구":"Yeongdeungpo-gu","동대문구":"Dongdaemun-gu","동작구":"Dongjak-gu","양천구":"Yangcheon-gu","서초구":"Seocho-gu","구로구":"Guro-gu","중랑구":"Jungnang-gu","강북구":"Gangbuk-gu","노원구":"Nowon-gu","도봉구":"Dobong-gu","금천구":"Geumcheon-gu","수영구":"Suyeong-gu","해운대구":"Haeundae-gu","영도구":"Yeongdo-gu","부산진구":"Busanjin-gu","동구":"Dong-gu","서구":"Seo-gu","남구":"Nam-gu","연제구":"Yeonje-gu","사하구":"Saha-gu","금정구":"Geumjeong-gu","동래구":"Dongnae-gu","사상구":"Sasang-gu","수원시 팔달구":"Suwon-si Paldal-gu","수원시 장안구":"Suwon-si Jangan-gu","고양시 일산서구":"Goyang-si Ilsanseo-gu","고양시 일산동구":"Goyang-si Ilsandong-gu","성남시 분당구":"Seongnam-si Bundang-gu","고양시 덕양구":"Goyang-si Deogyang-gu","평택시":"Pyeongtaek-si","화성시 동탄구":"Hwaseong-si Dongtan-gu","수원시 영통구":"Suwon-si Yeongtong-gu","수원시 권선구":"Suwon-si Gwonseon-gu","안산시 상록구":"Ansan-si Sangnok-gu","하남시":"Hanam-si","파주시":"Paju-si","부천시 소사구":"Bucheon-si Sosa-gu","시흥시":"Siheung-si","부천시 오정구":"Bucheon-si Ojeong-gu","부천시 원미구":"Bucheon-si Wonmi-gu","안양시 동안구":"Anyang-si Dongan-gu","오산시":"Osan-si","안양시 만안구":"Anyang-si Manan-gu","용인시 기흥구":"Yongin-si Giheung-gu","의정부시":"Uijeongbu-si","과천시":"Gwacheon-si","여주시":"Yeoju-si","동두천시":"Dongducheon-si","남양주시":"Namyangju-si","용인시 수지구":"Yongin-si Suji-gu","김포시":"Gimpo-si","안산시 단원구":"Ansan-si Danwon-gu","화성시 병점구":"Hwaseong-si Byeongjeom-gu","용인시 처인구":"Yongin-si Cheoin-gu","성남시 수정구":"Seongnam-si Sujeong-gu","구리시":"Guri-si","양주시":"Yangju-si","광주시":"Gwangju-si","성남시 중원구":"Seongnam-si Jungwon-gu","안성시":"Anseong-si","전주시 완산구":"Jeonju-si Wansan-gu","군산시":"Gunsan-si","전주시 덕진구":"Jeonju-si Deokjin-gu","익산시":"Iksan-si","남원시":"Namwon-si","정읍시":"Jeongeup-si","완주군":"Wanju-gun","유성구":"Yuseong-gu","대덕구":"Daedeok-gu","수성구":"Suseong-gu","북구":"Buk-gu","달서구":"Dalseo-gu","여수시":"Yeosu-si","목포시":"Mokpo-si","광산구":"Gwangsan-gu","순천시":"Suncheon-si","나주시":"Naju-si","구례군":"Gurye-gun","강릉시":"Gangneung-si","춘천시":"Chuncheon-si","속초시":"Sokcho-si","원주시":"Wonju-si","태백시":"Taebaek-si","삼척시":"Samcheok-si","동해시":"Donghae-si","경주시":"Gyeongju-si","포항시 북구":"Pohang-si Buk-gu","안동시":"Andong-si","포항시 남구":"Pohang-si Nam-gu","구미시":"Gumi-si","경산시":"Gyeongsan-si","영천시":"Yeongcheon-si","영주시":"Yeongju-si","김천시":"Gimcheon-si","문경시":"Mungyeong-si","영종구":"Yeongjong-gu","제물포구":"Jemulpo-gu","미추홀구":"Michuhol-gu","계양구":"Gyeyang-gu","서해구":"Seohae-gu","남동구":"Namdong-gu","부평구":"Bupyeong-gu","연수구":"Yeonsu-gu","검단구":"Geomdan-gu","통영시":"Tongyeong-si","거제시":"Geoje-si","진주시":"Jinju-si","김해시":"Gimhae-si","창원시 진해구":"Changwon-si Jinhae-gu","창원시 의창구":"Changwon-si Uichang-gu","사천시":"Sacheon-si","창원시 성산구":"Changwon-si Seongsan-gu","밀양시":"Miryang-si","양산시":"Yangsan-si","청주시 흥덕구":"Cheongju-si Heungdeok-gu","청주시 상당구":"Cheongju-si Sangdang-gu","청주시 서원구":"Cheongju-si Seowon-gu","청주시 청원구":"Cheongju-si Cheongwon-gu","제천시":"Jecheon-si","충주시":"Chungju-si","증평군":"Jeungpyeong-gun","공주시":"Gongju-si","천안시 서북구":"Cheonan-si Seobuk-gu","보령시":"Boryeong-si","아산시":"Asan-si","천안시 동남구":"Cheonan-si Dongnam-gu","논산시":"Nonsan-si","서산시":"Seosan-si","태안군":"Taean-gun","당진시":"Dangjin-si","계룡시":"Gyeryong-si"};
  var PROVROMAN = {"서울특별시":"Seoul","부산광역시":"Busan","경기도":"Gyeonggi","전북특별자치도":"Jeonbuk","대전광역시":"Daejeon","대구광역시":"Daegu","전남광주통합특별시":"Gwangju Jeonnam","강원특별자치도":"Gangwon","경상북도":"Gyeongbuk","인천광역시":"Incheon","경상남도":"Gyeongnam","울산광역시":"Ulsan","충청북도":"Chungbuk","충청남도":"Chungnam","세종특별자치시":"Sejong"};

  var LANGMAP = { 'en': 'en', 'ja': 'ja', 'th': 'th', 'vi': 'vi', 'zh-hans': 'zh-cn', 'zh-hant': 'zh-tw' };
  var LOCALE = { 'en': 'en-US', 'ja': 'ja-JP', 'th': 'th-TH', 'vi': 'vi-VN', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
  var L = LANGMAP[(document.documentElement.lang || 'en').toLowerCase()] || 'en';
  var T = STR[L] || STR.en;
  var LOC = LOCALE[L] || 'en-US';
  var PAGE = 30;

  var META = null, PROV = [], SG = [], COLS = null;
  var NAMES = [], EN = [], ROAD = [], LOT = [], ZIP = [], DIST = [], PROVI = [];
  var LAT = [], LNG = [], LIC = [], MOD = [], TEL = [], ROOMS = [], AREA = [];
  var FULLROAD = [], FULLLOT = [], BLOBS = [], PCOUNT = [], DCOUNT = [];
  var state = { q: '', prov: -1, dist: -1, shown: PAGE, filtered: [] };

  var qInput = document.getElementById('ls-q');
  var form = document.getElementById('ls-form');
  var clearBtn = document.getElementById('ls-clear');
  var quickEl = document.getElementById('ls-quick');
  var regionsEl = document.getElementById('ls-regions');
  var distSel = document.getElementById('ls-dist');
  var statusEl = document.getElementById('ls-status');
  var resetBtn = document.getElementById('ls-reset');
  var listEl = document.getElementById('ls-list');
  var emptyEl = document.getElementById('ls-empty');
  var emptyReset = document.getElementById('ls-empty-reset');
  var moreEl = document.getElementById('ls-more');

  if (statusEl) statusEl.textContent = T.loading;
  if (resetBtn) resetBtn.textContent = T.reset;
  if (moreEl) moreEl.textContent = '';

  /* ---------- helpers ---------- */
  function fmt(n) {
    try { return Number(n).toLocaleString(LOC); } catch (e) { return String(n); }
  }
  function fill(tpl, map) {
    var out = tpl;
    for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) out = out.split('{' + k + '}').join(map[k]);
    return out;
  }
  function provName(i) { return (T.regions && T.regions[PROV[i]]) || PROV[i]; }
  function distRoman(pi, gi) {
    var k = (SG[pi] || [])[gi];
    return (k && ROMAN[k]) || k || '';
  }
  function distLabel(pi, gi) {
    var k = (SG[pi] || [])[gi];
    if (!k) return '';
    var r = ROMAN[k];
    if (!r || L === 'en') return r || k;
    return r + ' (' + k + ')';
  }
  function sparse(arr, n, zero) {
    var out = new Array(n);
    for (var i = 0; i < n; i++) out[i] = zero;
    if (!arr) return out;
    for (var j = 0; j < arr.length; j++) out[arr[j][0]] = arr[j][1];
    return out;
  }

  function expandQuery(raw) {
    var q = (raw || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (!q) return [];
    if (ALIAS[q]) return [ALIAS[q].slice()];
    var groups = [];
    for (var i = 0; i < PHRASES.length; i++) {
      var k = PHRASES[i];
      var at = q.indexOf(k);
      while (at !== -1) {
        var before = at === 0 ? ' ' : q.charAt(at - 1);
        var after = (at + k.length >= q.length) ? ' ' : q.charAt(at + k.length);
        if (before === ' ' && after === ' ') {
          groups.push(ALIAS[k].slice());
          q = q.slice(0, at) + ' ' + q.slice(at + k.length);
          q = q.replace(/\s+/g, ' ').trim();
          at = q.indexOf(k);
        } else {
          at = q.indexOf(k, at + 1);
        }
      }
    }
    var toks = q.split(' ').filter(function (t) { return t; });
    for (var t = 0; t < toks.length; t++) groups.push([toks[t]].concat(ALIAS[toks[t]] || []));
    return groups;
  }
  function matchGroups(blob, groups) {
    for (var g = 0; g < groups.length; g++) {
      var alts = groups[g], ok = false;
      for (var j = 0; j < alts.length; j++) if (blob.indexOf(alts[j]) !== -1) { ok = true; break; }
      if (!ok) return false;
    }
    return true;
  }
  function compute() {
    var groups = expandQuery(state.q);
    var out = [];
    for (var i = 0; i < NAMES.length; i++) {
      if (state.prov >= 0 && PROVI[i] !== state.prov) continue;
      if (state.dist >= 0 && DIST[i] !== state.dist) continue;
      if (groups.length && !matchGroups(BLOBS[i], groups)) continue;
      out.push(i);
    }
    return out;
  }

  /* ---------- copy address ---------- */
  function copyText(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }
  function flashLabel(btn, text) {
    if (btn._lsTimer) clearTimeout(btn._lsTimer);
    if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
    btn.textContent = text;
    btn.classList.add('ls-copied');
    btn._lsTimer = setTimeout(function () {
      btn.textContent = btn.getAttribute('data-label');
      btn.classList.remove('ls-copied');
      btn._lsTimer = null;
    }, 1600);
  }

  /* ---------- cards ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function addFact(parent, label, value, href) {
    var row = el('div', 'ls-fact');
    row.appendChild(el('span', 'ls-k', label));
    var v = el('span', 'ls-v');
    if (href) {
      var a = el('a', null, value);
      a.href = href;
      v.appendChild(a);
    } else {
      v.textContent = value;
    }
    row.appendChild(v);
    parent.appendChild(row);
  }
  function linkBtn(href, label, cls) {
    var a = el('a', cls, label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener nofollow';
    return a;
  }
  function buildCard(idx) {
    var li = el('li', 'ls-card');
    var head = el('div', 'ls-head');
    head.appendChild(el('h3', 'ls-name', NAMES[idx]));
    if (DIST[idx] >= 0) head.appendChild(el('span', 'ls-badge', distRoman(PROVI[idx], DIST[idx])));
    li.appendChild(head);
    if (EN[idx]) li.appendChild(el('p', 'ls-en', EN[idx]));
    var mainAddr = FULLROAD[idx] || FULLLOT[idx];
    li.appendChild(el('p', 'ls-road', mainAddr));
    var subParts = [];
    if (FULLROAD[idx] && FULLLOT[idx]) subParts.push(T.jibun + ' ' + FULLLOT[idx]);
    if (ZIP[idx]) subParts.push(ZIP[idx]);
    if (subParts.length) li.appendChild(el('p', 'ls-sub', subParts.join(' · ')));

    var facts = el('div', 'ls-facts');
    if (LIC[idx]) addFact(facts, T.licensed, LIC[idx], null);
    if (MOD[idx]) addFact(facts, T.updated, MOD[idx], null);
    if (TEL[idx]) addFact(facts, T.phone, TEL[idx], 'tel:' + TEL[idx].replace(/[^0-9+]/g, ''));
    if (ROOMS[idx]) addFact(facts, T.rooms, fill((ROOMS[idx] === 1 && T.roomOne) ? T.roomOne : T.roomUnit, { n: fmt(ROOMS[idx]) }), null);
    if (AREA[idx]) addFact(facts, T.area, fmt(AREA[idx]) + ' ㎡', null);
    li.appendChild(facts);

    var acts = el('div', 'ls-acts');
    var mapHref;
    if (LAT[idx] != null && LNG[idx] != null) {
      mapHref = 'https://www.google.com/maps/search/?api=1&query=' + (LAT[idx] / 1e5) + ',' + (LNG[idx] / 1e5);
    } else {
      mapHref = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(NAMES[idx] + ' ' + mainAddr);
    }
    acts.appendChild(linkBtn(mapHref, T.map + ' ↗', 'ls-btn ls-btn-map'));
    var copyAddr = NAMES[idx] + '\n' + mainAddr + (FULLROAD[idx] && FULLLOT[idx] ? '\n' + FULLLOT[idx] : '') + (ZIP[idx] ? '\n' + ZIP[idx] : '');
    var cb = el('button', 'ls-btn ls-btn-copy', T.copy);
    cb.type = 'button';
    cb.setAttribute('data-copy', copyAddr);
    acts.appendChild(cb);
    li.appendChild(acts);
    return li;
  }

  /* ---------- render ---------- */
  function render(resetShown) {
    if (!NAMES.length) return;
    if (resetShown) state.shown = PAGE;
    state.filtered = compute();
    var total = state.filtered.length;
    var end = Math.min(state.shown, total);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < end; i++) frag.appendChild(buildCard(state.filtered[i]));
    listEl.textContent = '';
    listEl.appendChild(frag);
    listEl.hidden = total === 0;
    emptyEl.hidden = total !== 0;

    if (total === 0) {
      statusEl.textContent = T.noneTitle;
    } else {
      var from = 1, to = Math.min(state.shown, total);
      var s = total === 1 ? T.showingOne : fill(T.showing, { from: fmt(from), to: fmt(to), total: fmt(total) });
      if (state.prov >= 0) s += fill(T.inRegion, { region: provName(state.prov) });
      if (state.prov >= 0 && state.dist >= 0) s += fill(T.inDistrict, { district: distRoman(state.prov, state.dist) });
      statusEl.textContent = s;
    }

    var left = total - state.shown;
    if (left > 0) {
      moreEl.hidden = false;
      moreEl.textContent = fill(T.more, { n: fmt(Math.min(PAGE, left)), left: fmt(left) });
    } else {
      moreEl.hidden = true;
    }
  }

  function syncRegionChips() {
    var chips = regionsEl.querySelectorAll('.ls-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = Number(chips[i].getAttribute('data-region')) === state.prov;
      chips[i].classList.toggle('on', on);
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function syncControls() {
    var hasQ = !!state.q;
    var filtered = state.prov >= 0 || state.dist >= 0 || hasQ;
    if (clearBtn) clearBtn.hidden = !hasQ;
    if (resetBtn) resetBtn.hidden = !filtered;
  }
  function syncURL() {
    if (!window.history || !history.replaceState) return;
    try {
      var p = new URLSearchParams(location.search);
      if (state.q) p.set('q', state.q); else p.delete('q');
      if (state.prov >= 0) p.set('r', String(state.prov)); else p.delete('r');
      if (state.prov >= 0 && state.dist >= 0) p.set('g', String(state.dist)); else p.delete('g');
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch (e) { }
  }
  function apply() {
    render(true);
    syncControls();
    syncURL();
  }

  /* ---------- build UI ---------- */
  function buildQuick() {
    if (!quickEl) return;
    quickEl.textContent = '';
    quickEl.appendChild(el('span', 'ls-quicklabel', T.quickLabel));
    (T.quick || []).forEach(function (word) {
      var b = el('button', 'ls-qchip', word);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (qInput) qInput.value = word;
        state.q = word;
        apply();
        if (qInput) qInput.focus();
      });
      quickEl.appendChild(b);
    });
  }
  function buildRegions() {
    if (!regionsEl) return;
    regionsEl.textContent = '';
    var all = el('button', 'ls-chip', null);
    all.type = 'button';
    all.setAttribute('data-region', '-1');
    all.appendChild(el('span', null, T.all));
    all.appendChild(el('span', 'ls-chip-n', fmt(NAMES.length)));
    all.addEventListener('click', function () {
      state.prov = -1; state.dist = -1; buildDistrictOptions(); syncRegionChips(); apply();
    });
    regionsEl.appendChild(all);
    PROV.forEach(function (name, i) {
      var b = el('button', 'ls-chip', null);
      b.type = 'button';
      b.setAttribute('data-region', String(i));
      b.appendChild(el('span', null, provName(i)));
      b.appendChild(el('span', 'ls-chip-n', fmt(PCOUNT[i])));
      b.addEventListener('click', function () {
        state.prov = i; state.dist = -1; buildDistrictOptions(); syncRegionChips(); apply();
      });
      regionsEl.appendChild(b);
    });
    syncRegionChips();
  }
  function buildDistrictOptions() {
    if (!distSel) return;
    distSel.textContent = '';
    var optAll = el('option', null, T.allDistricts);
    optAll.value = '';
    distSel.appendChild(optAll);
    function addOpts(parent, p) {
      var list = SG[p] || [];
      for (var g = 0; g < list.length; g++) {
        var o = el('option', null, distLabel(p, g) + ' · ' + fmt(DCOUNT[p][g]));
        o.value = p + ':' + g;
        parent.appendChild(o);
      }
    }
    if (state.prov >= 0) {
      addOpts(distSel, state.prov);
    } else {
      for (var p = 0; p < PROV.length; p++) {
        if (!(SG[p] || []).length) continue;
        var og = document.createElement('optgroup');
        og.label = provName(p);
        addOpts(og, p);
        distSel.appendChild(og);
      }
    }
    distSel.value = (state.prov >= 0 && state.dist >= 0) ? (state.prov + ':' + state.dist) : '';
  }

  /* ---------- events ---------- */
  var debounceTimer = null;
  if (qInput) {
    qInput.addEventListener('input', function () {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        state.q = qInput.value.trim();
        apply();
      }, 120);
    });
    qInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && qInput.value) {
        e.preventDefault();
        qInput.value = ''; state.q = ''; apply();
      }
    });
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (qInput) { state.q = qInput.value.trim(); qInput.blur(); }
      apply();
    });
  }
  if (clearBtn) clearBtn.addEventListener('click', function () {
    if (qInput) { qInput.value = ''; qInput.focus(); }
    state.q = ''; apply();
  });
  function resetAll() {
    if (qInput) qInput.value = '';
    state.q = ''; state.prov = -1; state.dist = -1;
    buildDistrictOptions(); syncRegionChips(); apply();
  }
  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  if (emptyReset) emptyReset.addEventListener('click', resetAll);
  if (moreEl) moreEl.addEventListener('click', function () {
    state.shown += PAGE;
    render(false);
  });
  if (listEl) listEl.addEventListener('click', function (e) {
    var t = e.target;
    var b = t && t.closest ? t.closest('button[data-copy]') : null;
    if (!b) return;
    copyText(b.getAttribute('data-copy')).then(
      function () { flashLabel(b, T.copied); },
      function () { flashLabel(b, T.copyFail); }
    );
  });
  if (distSel) distSel.addEventListener('change', function () {
    var v = distSel.value;
    if (!v) {
      state.dist = -1;
      apply();
      return;
    }
    var parts = v.split(':');
    var p = parseInt(parts[0], 10), g = parseInt(parts[1], 10);
    if (isNaN(p) || isNaN(g)) return;
    if (state.prov !== p) {
      state.prov = p;
      state.dist = g;
      buildDistrictOptions();
      syncRegionChips();
    } else {
      state.dist = g;
    }
    apply();
  });

  /* ---------- init ---------- */
  function init(data) {
    META = data.meta; PROV = data.prov; SG = data.sg; COLS = data.cols;
    NAMES = COLS.name;
    EN = sparse(COLS.en, NAMES.length, '');
    ROAD = COLS.road; LOT = COLS.lot; ZIP = COLS.zip; DIST = COLS.dist; PROVI = COLS.prov;
    LAT = COLS.lat; LNG = COLS.lng; LIC = COLS.lic; MOD = COLS.mod;
    TEL = sparse(COLS.tel, NAMES.length, '');
    ROOMS = sparse(COLS.rooms, NAMES.length, 0);
    AREA = sparse(COLS.area, NAMES.length, 0);
    BLOBS = new Array(NAMES.length);
    PCOUNT = new Array(PROV.length);
    DCOUNT = new Array(PROV.length);
    for (var p = 0; p < PROV.length; p++) {
      PCOUNT[p] = 0;
      DCOUNT[p] = new Array((SG[p] || []).length);
      for (var g = 0; g < DCOUNT[p].length; g++) DCOUNT[p][g] = 0;
    }
    for (var i = 0; i < NAMES.length; i++) {
      var pi = PROVI[i], gi = DIST[i];
      var prefix = PROV[pi] + (gi >= 0 ? ' ' + SG[pi][gi] : '');
      FULLROAD[i] = ROAD[i] ? prefix + ' ' + ROAD[i] : '';
      FULLLOT[i] = LOT[i] ? prefix + ' ' + LOT[i] : '';
      var sgk = gi >= 0 ? SG[pi][gi] : '';
      BLOBS[i] = (NAMES[i] + ' ' + EN[i] + ' ' + FULLROAD[i] + ' ' + FULLLOT[i] + ' ' + sgk + ' ' + (ROMAN[sgk] || '') + ' ' + PROV[pi] + ' ' + (PROVROMAN[PROV[pi]] || '')).toLowerCase().replace(/\s+/g, ' ').trim();
      PCOUNT[pi]++;
      if (gi >= 0) DCOUNT[pi][gi]++;
    }
    /* read ?q=, ?r= and ?g= */
    try {
      var sp = new URLSearchParams(location.search);
      var q0 = sp.get('q');
      var r0 = parseInt(sp.get('r'), 10);
      var g0 = parseInt(sp.get('g'), 10);
      if (q0) { state.q = q0.trim(); if (qInput) qInput.value = state.q; }
      if (!isNaN(r0) && r0 >= 0 && r0 < PROV.length) {
        state.prov = r0;
        if (!isNaN(g0) && g0 >= 0 && g0 < (SG[r0] || []).length) state.dist = g0;
      }
    } catch (e) { }
    buildQuick();
    buildRegions();
    buildDistrictOptions();
    appReady();
    apply();
  }
  function appReady() {
    APP.classList.add('ls-ready');
  }
  function fail() {
    if (statusEl) { statusEl.textContent = T.loadError; statusEl.classList.add('ls-error'); }
  }

  var src = APP.getAttribute('data-src');
  if (!src) { fail(); return; }
  if (window.fetch) {
    fetch(src).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(init).catch(fail);
  } else {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', src, true);
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try { init(JSON.parse(xhr.responseText)); } catch (e) { fail(); }
      } else fail();
    };
    xhr.onerror = fail;
    xhr.send();
  }
})();
