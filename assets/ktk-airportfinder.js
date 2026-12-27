/* Korea Trip Kit — Incheon Airport finder (2026-12-27)
   One shared script for all six language editions. UI strings and search aliases are embedded below.
   The data is fetched once from assets/incheon-airport.json (static, gzip-friendly, columnar). */
(function () {
  'use strict';
  var APP = document.getElementById('af-app');
  if (!APP) return;

  var STR = {"en":{"loading":"Loading the airport data…","loadError":"The airport data could not be loaded. Check your connection and refresh the page.","noNum":"Route number not listed","areas":["Seoul","Gyeonggi","Incheon","Gangwon","Chungcheong","Gyeongsang","Jeolla"],"termShort":["T1","T2","Concourse"],"terms":["T1","T2","Concourse"],"groups":["Café & dessert","Restaurants","Duty-free","Shops & convenience","Exchange & banking","SIM & roaming","Delivery & luggage","Medical & pharmacy","Baby & kids","Lounges & rest","Info & services","Bus, parking & check-in","Art & things to see","Restrooms & amenities"],"toA":"City → airport","toT1":"Airport → T1","toT2":"Airport → T2","fare":"Adult fare","clsU":"Deluxe","clsS":"Standard","clsM":"Standard / Deluxe","night":"Night","operator":"Operator","t1pos":"T1 boarding","t2pos":"T2 boarding","stops":"Stops","moreStops":"Show all {n} stops","fewerStops":"Show fewer stops","hours":"Hours","allDay":"24 hours","phone":"Phone","items":"Sells","zone":"Zone","zoneY":"Duty-free zone","zoneN":"Public area","arr":"Arrivals","dep":"Departures","copy":"Copy Korean name & location","copied":"Copied ✓","copyFail":"Copy failed","showingBus":"Showing {from}–{to} of {total} bus routes","showingBusOne":"Showing 1 bus route","inArea":" · {area}","more":"Show {n} more · {left} left","showingFac":"Showing {from}–{to} of {total} places","showingFacOne":"Showing 1 place","inTerm":" · {term}","inGroup":" · {group}","noneBusTitle":"No bus route matches that search","noneFacTitle":"No facility matches that search","quickLabel":"Popular:","quick":["Myeongdong","Hongdae","Gangnam","Jamsil","Seoul Station","Busan"],"allAreas":"All areas","allTerms":"All terminals","allGroups":"All categories"},"ja":{"loading":"空港データを読み込み中…","loadError":"空港データを読み込めませんでした。接続を確認してページを再読み込みしてください。","noNum":"路線番号の記載なし","areas":["ソウル","京畿","仁川","江原","忠清","慶尚","全羅"],"termShort":["T1","T2","コンコース"],"terms":["第1ターミナル","第2ターミナル","コンコース"],"groups":["カフェ・デザート","レストラン","免税店","売店・コンビニ","両替・銀行","SIM・ローミング","宅配・手荷物","医療・薬局","ベビー・キッズ","ラウンジ・休憩","案内・各種サービス","バス・駐車場・チェックイン","アート・見どころ","トイレ・その他設備"],"toA":"市内 → 空港","toT1":"空港 → T1","toT2":"空港 → T2","fare":"大人運賃","clsU":"優等","clsS":"一般","clsM":"一般・優等","night":"深夜","operator":"運行事業者","t1pos":"T1 乗り場","t2pos":"T2 乗り場","stops":"停留所","moreStops":"全{n}停留所を表示","fewerStops":"折りたたむ","hours":"営業時間","allDay":"24時間","phone":"電話","items":"取扱品","zone":"区域","zoneY":"免税エリア","zoneN":"一般エリア","arr":"到着","dep":"出発","copy":"韓国語の名称・場所をコピー","copied":"コピーしました ✓","copyFail":"コピーできませんでした","showingBus":"{total}路線中 {from}〜{to}路線を表示","showingBusOne":"1路線を表示","inArea":"（{area}）","more":"さらに{n}件を表示（残り{left}件）","showingFac":"{total}件中 {from}〜{to}件を表示","showingFacOne":"1件を表示","inTerm":"・{term}","inGroup":"・{group}","noneBusTitle":"一致するバス路線がありません","noneFacTitle":"一致する施設がありません","quickLabel":"人気：","quick":["明洞","弘大","江南","蚕室","ソウル駅","釜山"],"allAreas":"すべての地域","allTerms":"すべてのターミナル","allGroups":"すべてのカテゴリ"},"th":{"loading":"กำลังโหลดข้อมูลสนามบิน…","loadError":"โหลดข้อมูลสนามบินไม่ได้ กรุณาตรวจการเชื่อมต่อแล้วรีเฟรชหน้าใหม่","noNum":"ไม่มีเลขสายในทะเบียน","areas":["โซล","คยองกี","อินชอน","คังวอน","ชุงชอง","คยองซัง","จอลลา"],"termShort":["T1","T2","Concourse"],"terms":["T1","T2","อาคารเทียบเครื่องบิน (Concourse)"],"groups":["คาเฟ่ & ของหวาน","ร้านอาหาร","ดิวตี้ฟรี","ร้านค้า & มินิมาร์ท","แลกเงิน & ธนาคาร","SIM & โรมมิ่ง","ส่งพัสดุ & สัมภาระ","การแพทย์ & ร้านยา","เด็กและทารก","เลานจ์ & ที่พักผ่อน","ประชาสัมพันธ์ & บริการ","รถบัส ที่จอดรถ & เช็กอิน","ศิลปะ & สิ่งน่าชม","ห้องน้ำ & สิ่งอำนวยความสะดวก"],"toA":"ในเมือง → สนามบิน","toT1":"สนามบิน → T1","toT2":"สนามบิน → T2","fare":"ค่าโดยสารผู้ใหญ่","clsU":"รถดีลักซ์","clsS":"รถธรรมดา","clsM":"ธรรมดา / ดีลักซ์","night":"กลางคืน","operator":"ผู้ให้บริการ","t1pos":"จุดขึ้น T1","t2pos":"จุดขึ้น T2","stops":"ป้ายรถ","moreStops":"ดูทั้งหมด {n} ป้าย","fewerStops":"ย่อลง","hours":"เวลาเปิด","allDay":"24 ชั่วโมง","phone":"โทรศัพท์","items":"สินค้า","zone":"โซน","zoneY":"โซนปลอดภาษี","zoneN":"พื้นที่สาธารณะ","arr":"ขาเข้า","dep":"ขาออก","copy":"คัดลอกชื่อและสถานที่ภาษาเกาหลี","copied":"คัดลอกแล้ว ✓","copyFail":"คัดลอกไม่สำเร็จ","showingBus":"แสดง {from}–{to} จากทั้งหมด {total} สาย","showingBusOne":"แสดง 1 สาย","inArea":" · {area}","more":"แสดงเพิ่ม {n} รายการ · เหลือ {left}","showingFac":"แสดง {from}–{to} จากทั้งหมด {total} แห่ง","showingFacOne":"แสดง 1 แห่ง","inTerm":" · {term}","inGroup":" · {group}","noneBusTitle":"ไม่พบรถบัสที่ตรงกัน","noneFacTitle":"ไม่พบสถานที่ที่ตรงกัน","quickLabel":"ยอดนิยม:","quick":["เมียงดง","ฮงแด","คังนัม","ชัมซิล","สถานีโซล","ปูซาน"],"allAreas":"ทุกภูมิภาค","allTerms":"ทุกอาคาร","allGroups":"ทุกหมวด"},"vi":{"loading":"Đang tải dữ liệu sân bay…","loadError":"Không tải được dữ liệu sân bay. Kiểm tra kết nối và tải lại trang.","noNum":"Không có số tuyến trong sổ đăng ký","areas":["Seoul","Gyeonggi","Incheon","Gangwon","Chungcheong","Gyeongsang","Jeolla"],"termShort":["T1","T2","Concourse"],"terms":["Nhà ga 1 (T1)","Nhà ga 2 (T2)","Nhà Concourse"],"groups":["Cà phê & tráng miệng","Nhà hàng","Miễn thuế","Cửa hàng & tiện lợi","Đổi tiền & ngân hàng","SIM & chuyển vùng","Gửi hành lý & bưu kiện","Y tế & nhà thuốc","Em bé & trẻ em","Phòng chờ & nghỉ ngơi","Thông tin & dịch vụ","Xe buýt, bãi đỗ & check-in","Nghệ thuật & điểm tham quan","Nhà vệ sinh & tiện ích"],"toA":"Thành phố → sân bay","toT1":"Sân bay → T1","toT2":"Sân bay → T2","fare":"Giá vé người lớn","clsU":"Xe cao cấp","clsS":"Xe thường","clsM":"Thường / cao cấp","night":"Đêm","operator":"Nhà xe","t1pos":"Lên xe ở T1","t2pos":"Lên xe ở T2","stops":"Điểm dừng","moreStops":"Xem đủ {n} điểm dừng","fewerStops":"Thu gọn","hours":"Giờ mở cửa","allDay":"24 giờ","phone":"Điện thoại","items":"Mặt hàng","zone":"Khu","zoneY":"Khu miễn thuế","zoneN":"Khu công cộng","arr":"Đến","dep":"Đi","copy":"Sao chép tên & vị trí tiếng Hàn","copied":"Đã sao chép ✓","copyFail":"Sao chép thất bại","showingBus":"Hiển thị {from}–{to} trong {total} tuyến xe buýt","showingBusOne":"Hiển thị 1 tuyến","inArea":" · {area}","more":"Xem thêm {n} · còn {left}","showingFac":"Hiển thị {from}–{to} trong {total} địa điểm","showingFacOne":"Hiển thị 1 địa điểm","inTerm":" · {term}","inGroup":" · {group}","noneBusTitle":"Không có tuyến xe buýt phù hợp","noneFacTitle":"Không có địa điểm phù hợp","quickLabel":"Phổ biến:","quick":["Myeongdong","Hongdae","Gangnam","Jamsil","Ga Seoul","Busan"],"allAreas":"Tất cả khu vực","allTerms":"Tất cả nhà ga","allGroups":"Tất cả nhóm"},"zh-cn":{"loading":"正在加载机场数据…","loadError":"无法加载机场数据。请检查网络连接并刷新页面。","noNum":"登记中未列路线编号","areas":["首尔","京畿","仁川","江原","忠清","庆尚","全罗"],"termShort":["T1","T2","登机栋"],"terms":["第1航站楼 (T1)","第2航站楼 (T2)","登机栋 (Concourse)"],"groups":["咖啡·甜点","餐厅","免税店","商店·便利店","换钱·银行","SIM·漫游","快递·行李","医疗·药店","婴幼儿·儿童","休息室·休息区","问讯·政务服务","巴士·停车·值机","艺术·参观","洗手间·其他设施"],"toA":"市区 → 机场","toT1":"机场 → T1","toT2":"机场 → T2","fare":"成人票价","clsU":"优等","clsS":"一般","clsM":"一般·优等","night":"深夜","operator":"运营公司","t1pos":"T1 乘车点","t2pos":"T2 乘车点","stops":"站点","moreStops":"查看全部 {n} 站","fewerStops":"收起","hours":"营业时间","allDay":"24 小时","phone":"电话","items":"经营品目","zone":"区域","zoneY":"免税区","zoneN":"公共区","arr":"入境","dep":"出境","copy":"复制韩文名称与位置","copied":"已复制 ✓","copyFail":"复制失败","showingBus":"显示第 {from}–{to} 条，共 {total} 条巴士路线","showingBusOne":"显示 1 条路线","inArea":" · {area}","more":"再看 {n} 条 · 还剩 {left} 条","showingFac":"显示第 {from}–{to} 处，共 {total} 处设施","showingFacOne":"显示 1 处","inTerm":" · {term}","inGroup":" · {group}","noneBusTitle":"没有符合条件的巴士路线","noneFacTitle":"没有符合条件的设施","quickLabel":"热门：","quick":["明洞","弘大","江南","蚕室","首尔站","釜山"],"allAreas":"全部地区","allTerms":"全部航站楼","allGroups":"全部类别"},"zh-tw":{"loading":"正在載入機場資料…","loadError":"無法載入機場資料。請檢查網路連線並重新整理頁面。","noNum":"登記中未列路線編號","areas":["首爾","京畿","仁川","江原","忠清","慶尚","全羅"],"termShort":["T1","T2","登機棟"],"terms":["第1航廈 (T1)","第2航廈 (T2)","登機棟 (Concourse)"],"groups":["咖啡·甜點","餐廳","免稅店","商店·便利商店","換錢·銀行","SIM·漫遊","快遞·行李","醫療·藥局","嬰幼兒·兒童","貴賓室·休息區","詢問處·公務服務","巴士·停車場·報到","藝術·參觀","洗手間·其他設施"],"toA":"市區 → 機場","toT1":"機場 → T1","toT2":"機場 → T2","fare":"成人票價","clsU":"優等","clsS":"一般","clsM":"一般·優等","night":"深夜","operator":"營運公司","t1pos":"T1 乘車位置","t2pos":"T2 乘車位置","stops":"站點","moreStops":"查看全部 {n} 站","fewerStops":"收起","hours":"營業時間","allDay":"24 小時","phone":"電話","items":"經營品目","zone":"區域","zoneY":"免稅區","zoneN":"公共區","arr":"入境","dep":"出境","copy":"複製韓文名稱與位置","copied":"已複製 ✓","copyFail":"複製失敗","showingBus":"顯示第 {from}–{to} 條，共 {total} 條巴士路線","showingBusOne":"顯示 1 條路線","inArea":" · {area}","more":"再看 {n} 條 · 還剩 {left} 條","showingFac":"顯示第 {from}–{to} 處，共 {total} 處設施","showingFacOne":"顯示 1 處","inTerm":" · {term}","inGroup":" · {group}","noneBusTitle":"沒有符合條件的巴士路線","noneFacTitle":"沒有符合條件的設施","quickLabel":"熱門：","quick":["明洞","弘大","江南","蠶室","首爾站","釜山"],"allAreas":"全部地區","allTerms":"全部航廈","allGroups":"全部類別"}};
  var ALIAS = {"t1":["terminal 1","t1","제1여객터미널","제1터미널","第1旅客ターミナル","第1ターミナル","第1航站楼","第一航站楼","第1航廈","第1航廈","term1"],"terminal 1":["terminal 1","t1","제1여객터미널","第1旅客ターミナル","第1ターミナル","第1航站楼","第1航廈"],"t2":["terminal 2","t2","제2여객터미널","제2터미널","第2旅客ターミナル","第2ターミナル","第2航站楼","第二航站楼","第2航廈","第2航廈","term2"],"terminal 2":["terminal 2","t2","제2여객터미널","第2旅客ターミナル","第2ターミナル","第2航站楼","第2航廈"],"concourse":["concourse","탑승동","コンコース","コンコ-ス","登机栋","登機棟"],"탑승동":["탑승동"],"night":["심야"],"심야":["심야"],"深夜":["심야"],"深夜バス":["심야"],"midtnight":["심야"],"กลางคืน":["심야"],"รถกลางคืน":["심야"],"đêm":["심야"],"xe đêm":["심야"],"bus":["버스"],"버스":["버스"],"myeongdong":["명동"],"myeong-dong":["명동"],"myeong dong":["명동"],"명동":["명동"],"明洞":["명동"],"ミョンドン":["명동"],"เมียงดง":["명동"],"มยองดง":["명동"],"hongdae":["홍대"],"hongik":["홍대"],"hongdae street":["홍대"],"홍대":["홍대"],"홍대입구":["홍대"],"홍대입구역":["홍대"],"弘大":["홍대"],"弘大入口":["홍대"],"ホンデ":["홍대"],"ฮงแด":["홍대"],"gangnam":["강남"],"gangnam-gu":["강남"],"gangnam station":["강남"],"강남":["강남"],"강남역":["강남"],"江南":["강남"],"カンナム":["강남"],"คังนัม":["강남"],"jamsil":["잠실"],"잠실":["잠실"],"蠶室":["잠실"],"蚕室":["잠실"],"チャムシル":["잠실"],"ชัมซิล":["잠실"],"seoul station":["서울역"],"서울역":["서울역"],"首尔站":["서울역"],"首爾站":["서울역"],"ソウル駅":["서울역"],"สถานีโซล":["서울역"],"ga seoul":["서울역"],"dongdaemun":["동대문"],"동대문":["동대문"],"東大門":["동대문"],"东大门":["동대문"],"トンデムン":["동대문"],"ดงแดมุน":["동대문"],"itaewon":["이태원"],"이태원":["이태원"],"梨泰院":["이태원"],"イテウォン":["이태원"],"อีแทวอน":["이태원"],"gwanghwamun":["광화문"],"광화문":["광화문"],"光化門":["광화문"],"光化门":["광화문"],"クァンファムン":["광화문"],"ควังฮวามุน":["광화문"],"jongno":["종로"],"종로":["종로"],"鍾路":["종로"],"钟路":["종로"],"チョンノ":["종로"],"ชงโน":["종로"],"coex":["코엑스"],"코엑스":["코엑스"],"コエックス":["코엑스"],"โคเอกซ์":["코엑스"],"yeouido":["여의"],"여의도":["여의도","여의"],"汝矣島":["여의"],"ヨイド":["여의"],"ยออีโด":["여의"],"euljiro":["을지로"],"을지로":["을지로"],"乙支路":["을지로"],"ウルチロ":["을지로"],"อึลจีโร":["을지로"],"city hall":["시청"],"cityhall":["시청"],"시청":["시청"],"市廳":["시청"],"市厅":["시청"],"namdaemun":["남대문"],"남대문":["남대문"],"sinchon":["신촌"],"신촌":["신촌"],"新村":["신촌"],"シンチョン":["신촌"],"ซินชอน":["신촌"],"mapo":["마포"],"마포":["마포"],"麻浦":["마포"],"マポ":["마포"],"มาพอ":["마포"],"gongdeok":["공덕"],"공덕":["공덕"],"孔德":["공덕"],"コンドク":["공덕"],"คงดอก":["공덕"],"hapjeong":["합정"],"합정":["합정"],"合井":["합정"],"ハプチョン":["합정"],"ฮับจอง":["합정"],"samsung":["삼성"],"samseong":["삼성"],"삼성":["삼성"],"三成":["삼성"],"サムソン":["삼성"],"ซัมซอง":["삼성"],"nowon":["노원"],"노원":["노원"],"蘆原":["노원"],"ノウォン":["노원"],"โนวอน":["노원"],"konkuk":["건대"],"geondae":["건대"],"건대":["건대"],"建大":["건대"],"コンデ":["건대"],"คอนแด":["건대"],"apgujeong":["압구정"],"압구정":["압구정"],"狎鷗亭":["압구정"],"압구정로데오":["압구정"],"cheongdam":["청담"],"청담":["청담"],"清潭":["청담"],"banpo":["반포"],"반포":["반포"],"盤浦":["반포"],"seocho":["서초"],"서초":["서초"],"瑞草":["서초"],"yeoksam":["역삼"],"역삼":["역삼"],"驛三":["역삼"],"nonhyeon":["논현"],"논현":["논현"],"論峴":["논현"],"sinsa":["신사"],"신사":["신사"],"新沙":["신사"],"gangbyeon":["강변"],"강변":["강변"],"江邊":["강변"],"gwangnaru":["광나루"],"광나루":["광나루"],"廣渡口":["광나루"],"cheonho":["천호"],"천호":["천호"],"千戶":["천호"],"songpa":["송파"],"송파":["송파"],"松坡":["송파"],"olympic":["올림픽"],"olympic park":["올림픽"],"올림픽":["올림픽"],"奧林匹克":["올림픽"],"magok":["마곡"],"마곡":["마곡"],"麻谷":["마곡"],"mokdong":["목동"],"목동":["목동"],"木洞":["목동"],"yeongdeungpo":["영등포"],"영등포":["영등포"],"永登浦":["영등포"],"guro":["구로"],"구로":["구로"],"九老":["구로"],"sadang":["사당"],"사당":["사당"],"舍堂":["사당"],"dasil":["사당"],"gimpo airport":["김포공항"],"gimpo":["김포"],"김포공항":["김포공항"],"김포":["김포"],"金浦":["김포"],"金浦空港":["김포"],"กิมโป":["김포"],"sân bay gimpo":["김포공항"],"incheon":["인천"],"incheon airport":["인천공항"],"인천":["인천"],"仁川":["인천"],"インチョン":["인천"],"อินชอน":["인천"],"songdo":["송도"],"송도":["송도"],"松島":["송도"],"松岛":["송도"],"ソンド":["송도"],"ซงโด":["송도"],"busan":["부산"],"pusan":["부산"],"부산":["부산"],"釜山":["부산"],"プサン":["부산"],"ปูซาน":["부산"],"haeundae":["해운대"],"해운대":["해운대"],"海雲臺":["해운대"],"海雲台":["해운대"],"海云台":["해운대"],"ヘウンデ":["해운대"],"แฮอุนแด":["해운대"],"daegu":["대구"],"대구":["대구"],"大邱":["대구"],"テグ":["대구"],"แทกู":["대구"],"daejeon":["대전"],"대전":["대전"],"大田":["대전"],"テジョン":["대전"],"แทจอน":["대전"],"gwangju":["광주"],"광주":["광주"],"光州":["광주"],"クァンジュ":["광주"],"ควังจู":["광주"],"ulsan":["울산"],"울산":["울산"],"蔚山":["울산"],"ウルサン":["울산"],"อุลซาน":["울산"],"sejong":["세종"],"세종":["세종"],"世宗":["세종"],"セジョン":["세종"],"เซจง":["세종"],"suwon":["수원"],"수원":["수원"],"水原":["수원"],"スウォン":["수원"],"ซูวอน":["수원"],"bundang":["분당"],"분당":["분당"],"盆唐":["분당"],"ブンダン":["분당"],"บุนดัง":["분당"],"pangyo":["판교"],"판교":["판교"],"板橋":["판교"],"ilsan":["일산"],"일산":["일산"],"一山":["일산"],"イルサン":["일산"],"อิลซาน":["일산"],"chuncheon":["춘천"],"춘천":["춘천"],"春川":["춘천"],"チュンチョン":["춘천"],"ชุนชอน":["춘천"],"gangneung":["강릉"],"강릉":["강릉"],"江陵":["강릉"],"カンヌン":["강릉"],"คังนึง":["강릉"],"sokcho":["속초"],"속초":["속초"],"束草":["속초"],"ソクチョ":["속초"],"ซกโช":["속초"],"wonju":["원주"],"원주":["원주"],"原州":["원주"],"ウォンジュ":["원주"],"วอนจู":["원주"],"gyeongju":["경주"],"경주":["경주"],"慶州":["경주"],"庆州":["경주"],"キョンジュ":["경주"],"คยองจู":["경주"],"jeonju":["전주"],"전주":["전주"],"全州":["전주"],"チョンジュ":["전주"],"จอนจู":["전주"],"yeosu":["여수"],"여수":["여수"],"麗水":["여수"],"ヨス":["여수"],"ยอซู":["여수"],"mokpo":["목포"],"목포":["목포"],"木浦":["목포"],"モクポ":["목포"],"มกโพ":["목포"],"tongyeong":["통영"],"통영":["통영"],"統營":["통영"],"トンヨン":["통영"],"ทงยอง":["통영"],"geoje":["거제"],"거제":["거제"],"巨濟":["거제"],"コジェ":["거제"],"คอเจ":["거제"],"jinju":["진주"],"진주":["진주"],"晉州":["진주"],"チンジュ":["진주"],"ชินจู":["진주"],"changwon":["창원"],"창원":["창원"],"昌原":["창원"],"チャンウォン":["창원"],"ชางวอน":["창원"],"pohang":["포항"],"포항":["포항"],"浦項":["포항"],"ポハン":["포항"],"โพฮัง":["포항"],"gumi":["구미"],"구미":["구미"],"龜尾":["구미"],"クミ":["구미"],"กูมี":["구미"],"andong":["안동"],"안동":["안동"],"安東":["안동"],"アンドン":["안동"],"อันดง":["안동"],"gyeongsan":["경산"],"경산":["경산"],"慶山":["경산"],"คยองซาน":["경산"],"pyeongtaek":["평택"],"평택":["평택"],"平澤":["평택"],"ピョンテク":["평택"],"พยองแทก":["평택"],"anseong":["안성"],"안성":["안성"],"安城":["안성"],"anyang":["안양"],"안양":["안양"],"安養":["안양"],"アニャン":["안양"],"อันยัง":["안양"],"bucheon":["부천"],"부천":["부천"],"富川":["부천"],"プチョン":["부천"],"บูชอน":["부천"],"siheung":["시흥"],"시흥":["시흥"],"始興":["시흥"],"hanam":["하남"],"하남":["하남"],"河南":["하남"],"paju":["파주"],"파주":["파주"],"坡州":["파주"],"goyang":["고양"],"고양":["고양"],"高陽":["고양"],"uijeongbu":["의정부"],"의정부":["의정부"],"議政府":["의정부"],"namyangju":["남양주"],"남양주":["남양주"],"南楊州":["남양주"],"yongin":["용인"],"용인":["용인"],"龍仁":["용인"],"ヨンイン":["용인"],"ยงอิน":["용인"],"seongnam":["성남"],"성남":["성남"],"城南":["성남"],"hwaseong":["화성"],"화성":["화성"],"華城":["화성"],"osan":["오산"],"오산":["오산"],"烏山":["오산"],"icheon":["이천"],"이천":["이천"],"利川":["이천"],"yeoju":["여주"],"여주":["여주"],"驪州":["여주"],"yangju":["양주"],"양주":["양주"],"楊州":["양주"],"guri":["구리"],"구리":["구리"],"九里":["구리"],"gwangmyeong":["광명"],"광명":["광명"],"光明":["광명"],"gwacheon":["과천"],"과천":["과천"],"果川":["과천"],"dongducheon":["동두천"],"동두천":["동두천"],"東豆川":["동두천"],"pocheon":["포천"],"포천":["포천"],"抱川":["포천"],"gapyeong":["가평"],"가평":["가평"],"加平":["가평"],"taebaek":["태백"],"태백":["태백"],"太白":["태백"],"samcheok":["삼척"],"삼척":["삼척"],"三陟":["삼척"],"donghae":["동해"],"동해":["동해"],"東海":["동해"],"yangyang":["양양"],"양양":["양양"],"襄陽":["양양"],"yeongwol":["영월"],"영월":["영월"],"寧越":["영월"],"danyang":["단양"],"단양":["단양"],"丹陽":["단양"],"eumseong":["음성"],"음성":["음성"],"陰城":["음성"],"geumsan":["금산"],"금산":["금산"],"錦山":["금산"],"buyeo":["부여"],"부여":["부여"],"扶餘":["부여"],"seocheon":["서천"],"서천":["서천"],"舒川":["서천"],"hongseong":["홍성"],"홍성":["홍성"],"洪城":["홍성"],"gongju":["공주"],"공주":["공주"],"公州":["공주"],"gyeryong":["계룡"],"계룡":["계룡"],"鷄龍":["계룡"],"gimcheon":["김천"],"김천":["김천"],"金泉":["김천"],"yeongju":["영주"],"영주":["영주"],"榮州":["영주"],"yeongcheon":["영천"],"영천":["영천"],"永川":["영천"],"mungyeong":["문경"],"문경":["문경"],"聞慶":["문경"],"sangju":["상주"],"상주":["상주"],"尚州":["상주"],"yecheon":["예천"],"예천":["예천"],"醴泉":["예천"],"gimje":["김제"],"김제":["김제"],"金堤":["김제"],"imsil":["임실"],"임실":["임실"],"任實":["임실"],"jinan":["진안"],"진안":["진안"],"鎭安":["진안"],"gochang":["고창"],"고창":["고창"],"高敞":["고창"],"buan":["부안"],"부안":["부안"],"扶安":["부안"],"yeonggwang":["영광"],"영광":["영광"],"靈光":["영광"],"jangheung":["장흥"],"장흥":["장흥"],"長興":["장흥"],"gangjin":["강진"],"강진":["강진"],"康津":["강진"],"haenam":["해남"],"해남":["해남"],"海南":["해남"],"jindo":["진도"],"진도":["진도"],"珍島":["진도"],"sinan":["신안"],"신안":["신안"],"新安":["신안"],"damyang":["담양"],"담양":["담양"],"潭陽":["담양"],"gurye":["구례"],"구례":["구례"],"求禮":["구례"],"boseong":["보성"],"보성":["보성"],"寶城":["보성"],"yeongam":["영암"],"영암":["영암"],"靈岩":["영암"],"gwangyang":["광양"],"광양":["광양"],"光陽":["광양"],"namwon":["남원"],"남원":["남원"],"南原":["남원"],"jeongeup":["정읍"],"정읍":["정읍"],"井邑":["정읍"],"gunsan":["군산"],"군산":["군산"],"群山":["군산"],"iksan":["익산"],"익산":["익산"],"益山":["익산"],"suncheon":["순천"],"순천":["순천"],"順天":["순천"],"naju":["나주"],"나주":["나주"],"羅州":["나주"],"muan":["무안"],"무안":["무안"],"務安":["무안"],"sejong city":["세종"],"seoul":["서울"],"서울":["서울"],"首尔":["서울"],"首爾":["서울"],"ソウル":["서울"],"โซล":["서울"],"gyeonggi":["경기"],"경기":["경기"],"京畿":["경기"],"キョンギ":["경기"],"คยองกี":["경기"],"gangwon":["강원"],"강원":["강원"],"江原":["강원"],"カンウォン":["강원"],"คังวอน":["강원"],"chungcheong":["충청"],"충청":["충청"],"忠清":["충청"],"gyeongsang":["경상"],"경상":["경상"],"慶尚":["경상"],"jeolla":["전라"],"전라":["전라"],"全羅":["전라"],"starbucks":["스타벅스","starbucks"],"스타벅스":["스타벅스"],"スターバックス":["스타벅스","スターバックス"],"olive young":["올리브영","olive young"],"올리브영":["올리브영"],"olive":["올리브영"],"convenience store":["편의점","convenience"],"편의점":["편의점"],"cvs":["편의점","cvs","cu "],"pharmacy":["약국","pharmacy"],"약국":["약국"],"薬局":["약국","薬局"],"藥局":["약국","藥局","药店"],"药店":["약국","药店"],"hospital":["의료센터","hospital","clinic"],"clinic":["의료센터","clinic"],"exchange":["환전","exchange"],"currency":["환전","currency exchange"],"환전":["환전"],"両替":["환전","両替"],"换钱":["환전","换钱","兑换"],"換錢":["환전","換錢","兌換"],"atm":["atm"],"bank":["은행","bank"],"은행":["은행"],"sim":["sim","로밍","roaming"],"roaming":["로밍","roaming"],"wifi":["wifi","wi-fi","와이파이"],"wi-fi":["wifi","wi-fi","와이파이"],"와이파이":["와이파이"],"유심":["유심","sim"],"luggage":["짐캐리","한진택배","수하물","luggage","배송"],"storage":["보관","storage","짐캐리"],"delivery":["택배","배송","delivery","courier"],"택배":["택배"],"lounge":["라운지","lounge"],"라운지":["라운지"],"ラウンジ":["라운지","ラウンジ"],"休息室":["라운지","休息室"],"貴賓室":["라운지","貴賓室"],"shower":["샤워","shower"],"hotel":["호텔","hotel"],"호텔":["호텔"],"nap":["냅존","nap","수면실"],"spa":["스파","spa","사우나"],"toilet":["화장실","toilet"],"restroom":["화장실","restroom"],"화장실":["화장실"],"smoking":["흡연실","smoking"],"흡연실":["흡연실"],"prayer":["기도실","prayer"],"기도실":["기도실"],"atm machine":["atm"],"tax refund":["내국세환급","부가세환급","tax refund"],"refund":["환급","refund"],"duty free":["면세","duty free"],"면세점":["면세점"],"免税店":["면세점","免税"],"cafe":["카페","cafe","스낵"],"café":["카페","cafe","스낵"],"coffee":["커피","coffee","카페"],"커피":["커피"],"restaurant":["푸드코트","음식","restaurant"],"food":["푸드코트","한식","food"],"food court":["푸드코트","food court"],"푸드코트":["푸드코트"],"bookstore":["서점","bookstore","books"],"서점":["서점"],"flower":["꽃","flower"],"information":["안내데스크","information"],"info":["안내데스크","information"],"안내데스크":["안내데스크"],"lost":["유실물","lost"],"유실물":["유실물"],"baby":["유아휴게실","수유실","baby"],"수유실":["수유실"],"유아휴게실":["유아휴게실"],"kid":["어린이놀이","kids","children"],"kids":["어린이놀이","kids","children"],"parking":["주차장","parking"],"주차장":["주차장"],"bus stop":["버스승차장","bus stop"],"버스승차장":["버스승차장"],"check-in":["체크인","check-in"],"체크인":["체크인"],"aed":["aed"],"observation":["전망대","observatory"],"전망대":["전망대"],"art":["예술품","artwork","전시"],"rental":["렌터카","rental","car"],"렌터카":["렌터카"],"laundry":["세탁","laundry"],"세탁소":["세탁소"],"photo":["즉석사진","photo"],"insurance":["보험","insurance"],"보험":["보험"],"post":["우편","post","우체통"],"우편":["우편"],"hanjin":["한진택배"],"zimcarry":["짐캐리","zimcarry"],"짐캐리":["짐캐리"],"한진택배":["한진택배"]};
  var PHRASES = ["convenience store","gangnam station","incheon airport","hongdae street","seoul station","gimpo airport","sân bay gimpo","olympic park","myeong dong","sejong city","olive young","atm machine","terminal 1","terminal 2","tax refund","food court","city hall","duty free","ga seoul","bus stop","xe đêm"];

  var LANGMAP = { 'en': 'en', 'ja': 'ja', 'th': 'th', 'vi': 'vi', 'zh-hans': 'zh-cn', 'zh-hant': 'zh-tw' };
  var LOCALE = { 'en': 'en-US', 'ja': 'ja-JP', 'th': 'th-TH', 'vi': 'vi-VN', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
  var L = LANGMAP[(document.documentElement.lang || 'en').toLowerCase()] || 'en';
  var T = STR[L] || STR.en;
  var LOC = LOCALE[L] || 'en-US';
  var PAGE = 30;
  var DLANG = { 'en': 'E', 'ja': 'J', 'th': 'E', 'vi': 'E', 'zh-cn': 'C', 'zh-tw': 'C' };
  var DL = DLANG[L] || 'E';
  var SHOW_KR = (L === 'th' || L === 'vi');
  var DASH = '\u2014';

  var META = null;
  var BC = null, BN = 0;
  var FC = null, FN = 0;
  var FNM = [], FLO = [], FMC = [], FSC = [], FIT = [], FKR = [], FKLO = [];
  var BLOB_B = [], BLOB_F = [];
  var state = {
    tab: 'bus',
    bus: { q: '', area: -1, shown: PAGE, filtered: [] },
    fac: { q: '', term: -1, group: -1, shown: PAGE, filtered: [] }
  };
  var els = {};
  ['af-tab-bus', 'af-tab-fac', 'af-panel-bus', 'af-panel-fac',
   'af-bus-form', 'af-bus-q', 'af-bus-clear', 'af-bus-quick', 'af-bus-areas', 'af-bus-status', 'af-bus-reset', 'af-bus-list', 'af-bus-empty', 'af-bus-empty-reset', 'af-bus-more',
   'af-fac-form', 'af-fac-q', 'af-fac-clear', 'af-fac-terms', 'af-fac-groups', 'af-fac-status', 'af-fac-reset', 'af-fac-list', 'af-fac-empty', 'af-fac-empty-reset', 'af-fac-more'
  ].forEach(function (id) { els[id] = document.getElementById(id); });
  var termChips = [], groupChips = [];

  if (els['af-bus-status']) els['af-bus-status'].textContent = T.loading;
  if (els['af-fac-status']) els['af-fac-status'].textContent = T.loading;

  /* ---------- helpers ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function fmt(n) {
    try { return Number(n).toLocaleString(LOC); } catch (e) { return String(n); }
  }
  function fill(tpl, map) {
    var out = tpl;
    for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) out = out.split('{' + k + '}').join(map[k]);
    return out;
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function isAscii(s) { return /^[\x00-\x7f]+$/.test(s); }
  function lower(s) { return String(s == null ? '' : s).toLowerCase(); }

  /* ---------- search ---------- */
  function expandQuery(raw) {
    var q = lower(raw).replace(/\s+/g, ' ').trim();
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
          q = (q.slice(0, at) + ' ' + q.slice(at + k.length)).replace(/\s+/g, ' ').trim();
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
  function compileGroups(groups, boundary) {
    return groups.map(function (alts) {
      return alts.map(function (a) {
        if (isAscii(a) && boundary) {
          try { return new RegExp('(^|[^a-z0-9])' + escRe(a) + '($|[^a-z0-9])'); } catch (e) { /* fall through */ }
        }
        return a;
      });
    });
  }
  function matchCompiled(blob, compiled) {
    for (var g = 0; g < compiled.length; g++) {
      var alts = compiled[g], ok = false;
      for (var j = 0; j < alts.length; j++) {
        var a = alts[j];
        if (typeof a === 'string') { if (blob.indexOf(a) !== -1) { ok = true; break; } }
        else if (a.test(blob)) { ok = true; break; }
      }
      if (!ok) return false;
    }
    return true;
  }
  function filterItems(blobs, n, groups, pred, boundary) {
    var out = [];
    var compiled = compileGroups(groups, boundary);
    for (var i = 0; i < n; i++) {
      if (!pred(i)) continue;
      if (!compiled.length || matchCompiled(blobs[i], compiled)) out.push(i);
    }
    return out;
  }
  function computeBus() {
    var groups = expandQuery(state.bus.q);
    var pred = function (i) { return state.bus.area < 0 || BC.area[i] === state.bus.area; };
    var out = filterItems(BLOB_B, BN, groups, pred, true);
    if (!out.length && groups.length) out = filterItems(BLOB_B, BN, groups, pred, false);
    return out;
  }
  function computeFac() {
    var groups = expandQuery(state.fac.q);
    var pred = function (i) {
      return (state.fac.term < 0 || FC.term[i] === state.fac.term) && (state.fac.group < 0 || FC.grp[i] === state.fac.group);
    };
    var out = filterItems(BLOB_F, FN, groups, pred, true);
    if (!out.length && groups.length) out = filterItems(BLOB_F, FN, groups, pred, false);
    return out;
  }

  /* ---------- formatting ---------- */
  function hhmm(v) {
    if (v == null || v === '') return '';
    var s = String(v).trim();
    if (!/^\d{3,4}$/.test(s)) return s;
    var n = parseInt(s, 10), h = Math.floor(n / 100), m = n % 100;
    return (h < 10 ? '0' + h : String(h)) + ':' + (m < 10 ? '0' + m : String(m));
  }
  function range(a, b) {
    if (!a && !b) return '';
    if (!a || !b) return hhmm(a || b);
    return hhmm(a) + ' \u2013 ' + hhmm(b);
  }
  function fareText(v) {
    if (!v) return '';
    return v.split('/').map(function (p) {
      var n = parseInt(p, 10);
      return isNaN(n) ? p : '\u20A9' + fmt(n);
    }).join(' / ');
  }
  function clsText(c) {
    if (!c) return '';
    if (c === '\uC6B0\uB4F1') return T.clsU;
    if (c === '\uC77C\uBC18') return T.clsS;
    if (c === '\uC77C\uBC18,\uC6B0\uB4F1' || c === '\uC6B0\uB4F1,\uC77C\uBC18') return T.clsM;
    return c;
  }
  function telHref(t) {
    var first = String(t).split(/[~,]/)[0];
    return 'tel:' + first.replace(/[^0-9+]/g, '');
  }
  function parseBus(num) {
    if (!num) return { code: '', dest: '', night: false };
    var i = num.indexOf('(');
    var code = i < 0 ? num.trim() : num.slice(0, i).trim();
    var dest = i < 0 ? '' : num.slice(i + 1).replace(/\)\s*$/, '').trim();
    return { code: code, dest: dest, night: /^N\d/i.test(code) };
  }
  function parseStops(route) {
    if (!route) return [];
    var parts = route.split(',').map(function (s) { return s.trim(); }).filter(function (s) { return s; });
    while (parts.length && /^\uC778\uCC9C\uACF5\uD56D\s*(T1|T2|T)?$/.test(parts[0])) parts.shift();
    return parts;
  }

  /* ---------- card builders ---------- */
  function addFact(parent, label, value, cls) {
    var row = el('div', 'af-fact');
    row.appendChild(el('span', 'af-k', label));
    var v = el('span', 'af-v' + (cls ? ' ' + cls : ''));
    if (value) v.textContent = value;
    else { v.appendChild(el('span', 'af-dash', DASH)); }
    row.appendChild(v);
    parent.appendChild(row);
    return v;
  }
  function addFactNode(parent, label, node) {
    var row = el('div', 'af-fact');
    row.appendChild(el('span', 'af-k', label));
    var v = el('span', 'af-v');
    if (node) v.appendChild(node);
    else v.appendChild(el('span', 'af-dash', DASH));
    row.appendChild(v);
    parent.appendChild(row);
    return v;
  }

  function buildBusCard(i) {
    var p = parseBus(BC.num[i]);
    var li = el('li', 'af-card');
    var head = el('div', 'af-head');
    var h3 = el('h3', 'af-name');
    if (p.code) {
      h3.appendChild(el('span', 'af-code', p.code));
      if (p.dest) { h3.appendChild(document.createTextNode(' ')); h3.appendChild(el('span', 'af-dest', p.dest)); }
    } else {
      h3.appendChild(el('span', 'af-dest', T.noNum));
    }
    head.appendChild(h3);
    var badges = el('div', 'af-badges');
    badges.appendChild(el('span', 'af-badge', T.areas[BC.area[i]]));
    head.appendChild(badges);
    li.appendChild(head);

    var tags = el('div', 'af-tags');
    var ct = clsText(BC.cls[i]);
    if (ct) tags.appendChild(el('span', 'af-tag', ct));
    if (p.night) tags.appendChild(el('span', 'af-tag af-tag-night', T.night));
    if (tags.children.length) li.appendChild(tags);

    var facts = el('div', 'af-facts');
    addFact(facts, T.toA, range(BC.toaf[i], BC.toal[i]));
    addFact(facts, T.toT1, range(BC.t1f[i], BC.t1l[i]));
    addFact(facts, T.toT2, range(BC.t2f[i], BC.t2l[i]));
    addFact(facts, T.fare, fareText(BC.fare[i]));

    var op = BC.cp[i] || '', tel = BC.ctel[i] || '';
    if (op || tel) {
      var span = el('span', null, null);
      if (op) span.appendChild(document.createTextNode(op));
      if (tel) {
        if (op) span.appendChild(document.createTextNode(' '));
        var a = el('a', null, tel);
        a.href = telHref(tel);
        span.appendChild(a);
      }
      addFactNode(facts, T.operator, span);
    } else {
      addFact(facts, T.operator, '');
    }
    addFact(facts, T.t1pos, BC.t1p[i]);
    addFact(facts, T.t2pos, BC.t2p[i]);

    var stops = parseStops(BC.route[i]);
    if (stops.length) {
      var row = el('div', 'af-fact');
      row.appendChild(el('span', 'af-k', T.stops));
      var v = el('span', 'af-v');
      v.appendChild(el('span', 'af-stops', stops.join(' \u00B7 ')));
      if (stops.length > 8) {
        var sb = el('button', 'af-stops-btn', fill(T.moreStops, { n: stops.length }));
        sb.type = 'button';
        sb.setAttribute('data-stops', String(stops.length));
        v.appendChild(sb);
      }
      row.appendChild(v);
      facts.appendChild(row);
    } else {
      addFact(facts, T.stops, '');
    }
    li.appendChild(facts);
    return li;
  }

  function buildFacCard(i) {
    var li = el('li', 'af-card');
    var head = el('div', 'af-head');
    head.appendChild(el('h3', 'af-name', FNM[i]));
    var badges = el('div', 'af-badges');
    badges.appendChild(el('span', 'af-badge', T.termShort[FC.term[i]]));
    if (FC.fl[i]) badges.appendChild(el('span', 'af-badge af-badge-fl', FC.fl[i]));
    head.appendChild(badges);
    li.appendChild(head);

    var sub = FMC[i] || T.groups[FC.grp[i]];
    if (FSC[i]) sub = sub ? sub + ' \u00B7 ' + FSC[i] : FSC[i];
    li.appendChild(el('p', 'af-sub', sub));
    if (SHOW_KR && FKR[i] && FKR[i] !== FNM[i]) li.appendChild(el('p', 'af-kr', FKR[i]));
    li.appendChild(el('p', 'af-loc', FLO[i]));

    var facts = el('div', 'af-facts');
    var hr = '';
    if (FC.hr[i]) hr = FC.hr[i] === '00:00 ~ 24:00' ? T.allDay : FC.hr[i].replace(/\s*~\s*/, ' \u2013 ');
    addFact(facts, T.hours, hr);
    if (FC.tel[i]) {
      var a = el('a', null, FC.tel[i]);
      a.href = telHref(FC.tel[i]);
      addFactNode(facts, T.phone, a);
    } else {
      addFact(facts, T.phone, '');
    }
    addFact(facts, T.items, FIT[i]);
    var zone = (FC.du[i] ? T.zoneY : T.zoneN) + (FC.ad[i] ? ' \u00B7 ' + (FC.ad[i] === 'A' ? T.arr : T.dep) : '');
    addFact(facts, T.zone, zone);
    li.appendChild(facts);

    var acts = el('div', 'af-acts');
    var cb = el('button', 'af-btn af-btn-copy', T.copy);
    cb.type = 'button';
    cb.setAttribute('data-copy', FKR[i] + '\n' + FKLO[i]);
    acts.appendChild(cb);
    li.appendChild(acts);
    return li;
  }

  /* ---------- render ---------- */
  function renderBus(resetShown) {
    if (!BC) return;
    if (resetShown) state.bus.shown = PAGE;
    state.bus.filtered = computeBus();
    var total = state.bus.filtered.length;
    var end = Math.min(state.bus.shown, total);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < end; i++) frag.appendChild(buildBusCard(state.bus.filtered[i]));
    els['af-bus-list'].textContent = '';
    els['af-bus-list'].appendChild(frag);
    els['af-bus-list'].hidden = total === 0;
    els['af-bus-empty'].hidden = total !== 0;

    var st = els['af-bus-status'];
    if (total === 0) {
      st.textContent = T.noneBusTitle;
    } else {
      var s = total === 1 ? T.showingBusOne : fill(T.showingBus, { from: fmt(1), to: fmt(end), total: fmt(total) });
      if (state.bus.area >= 0) s += fill(T.inArea, { area: T.areas[state.bus.area] });
      st.textContent = s;
    }
    var left = total - state.bus.shown;
    if (left > 0) {
      els['af-bus-more'].hidden = false;
      els['af-bus-more'].textContent = fill(T.more, { n: fmt(Math.min(PAGE, left)), left: fmt(left) });
    } else {
      els['af-bus-more'].hidden = true;
    }
    syncBusControls();
  }

  function renderFac(resetShown) {
    if (!FC) return;
    if (resetShown) state.fac.shown = PAGE;
    state.fac.filtered = computeFac();
    var total = state.fac.filtered.length;
    var end = Math.min(state.fac.shown, total);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < end; i++) frag.appendChild(buildFacCard(state.fac.filtered[i]));
    els['af-fac-list'].textContent = '';
    els['af-fac-list'].appendChild(frag);
    els['af-fac-list'].hidden = total === 0;
    els['af-fac-empty'].hidden = total !== 0;

    var st = els['af-fac-status'];
    if (total === 0) {
      st.textContent = T.noneFacTitle;
    } else {
      var s = total === 1 ? T.showingFacOne : fill(T.showingFac, { from: fmt(1), to: fmt(end), total: fmt(total) });
      if (state.fac.term >= 0) s += fill(T.inTerm, { term: T.terms[state.fac.term] });
      if (state.fac.group >= 0) s += fill(T.inGroup, { group: T.groups[state.fac.group] });
      st.textContent = s;
    }
    var left = total - state.fac.shown;
    if (left > 0) {
      els['af-fac-more'].hidden = false;
      els['af-fac-more'].textContent = fill(T.more, { n: fmt(Math.min(PAGE, left)), left: fmt(left) });
    } else {
      els['af-fac-more'].hidden = true;
    }
    syncFacControls();
    syncFacCounts();
  }

  function syncBusControls() {
    var hasQ = !!state.bus.q;
    if (els['af-bus-clear']) els['af-bus-clear'].hidden = !hasQ;
    if (els['af-bus-reset']) els['af-bus-reset'].hidden = !(hasQ || state.bus.area >= 0);
    var chips = els['af-bus-areas'].querySelectorAll('.af-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = Number(chips[i].getAttribute('data-area')) === state.bus.area;
      chips[i].classList.toggle('on', on);
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function syncFacControls() {
    var hasQ = !!state.fac.q;
    if (els['af-fac-clear']) els['af-fac-clear'].hidden = !hasQ;
    if (els['af-fac-reset']) els['af-fac-reset'].hidden = !(hasQ || state.fac.term >= 0 || state.fac.group >= 0);
    var i;
    for (i = 0; i < termChips.length; i++) {
      var onT = Number(termChips[i].getAttribute('data-term')) === state.fac.term;
      termChips[i].classList.toggle('on', onT);
      termChips[i].setAttribute('aria-pressed', onT ? 'true' : 'false');
    }
    for (i = 0; i < groupChips.length; i++) {
      var onG = Number(groupChips[i].getAttribute('data-group')) === state.fac.group;
      groupChips[i].classList.toggle('on', onG);
      groupChips[i].setAttribute('aria-pressed', onG ? 'true' : 'false');
    }
  }
  function syncFacCounts() {
    var i;
    for (i = 0; i < termChips.length; i++) {
      var t = Number(termChips[i].getAttribute('data-term'));
      var n = 0;
      for (var k = 0; k < FN; k++) {
        if ((t < 0 || FC.term[k] === t) && (state.fac.group < 0 || FC.grp[k] === state.fac.group)) n++;
      }
      var span = termChips[i].querySelector('.af-chip-n');
      if (span) span.textContent = fmt(n);
    }
    for (i = 0; i < groupChips.length; i++) {
      var g = Number(groupChips[i].getAttribute('data-group'));
      var m = 0;
      for (var k2 = 0; k2 < FN; k2++) {
        if ((g < 0 || FC.grp[k2] === g) && (state.fac.term < 0 || FC.term[k2] === state.fac.term)) m++;
      }
      var span2 = groupChips[i].querySelector('.af-chip-n');
      if (span2) span2.textContent = fmt(m);
    }
  }
  function syncURL() {
    if (!window.history || !history.replaceState) return;
    try {
      var p = new URLSearchParams(location.search);
      if (state.tab === 'fac') p.set('tab', 'fac'); else p.delete('tab');
      if (state.bus.q) p.set('q', state.bus.q); else p.delete('q');
      if (state.bus.area >= 0) p.set('r', String(state.bus.area)); else p.delete('r');
      if (state.fac.q) p.set('fq', state.fac.q); else p.delete('fq');
      if (state.fac.term >= 0) p.set('ft', String(state.fac.term)); else p.delete('ft');
      if (state.fac.group >= 0) p.set('fg', String(state.fac.group)); else p.delete('fg');
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch (e) { }
  }
  function applyBus() { renderBus(true); syncURL(); }
  function applyFac() { renderFac(true); syncURL(); }

  /* ---------- UI builders ---------- */
  function chip(label, count, dataKey, dataVal, onPick) {
    var b = el('button', 'af-chip', null);
    b.type = 'button';
    b.setAttribute('data-' + dataKey, String(dataVal));
    b.setAttribute('aria-pressed', 'false');
    b.appendChild(el('span', null, label));
    b.appendChild(el('span', 'af-chip-n', fmt(count)));
    b.addEventListener('click', onPick);
    return b;
  }
  function buildBusQuick() {
    var box = els['af-bus-quick'];
    if (!box) return;
    box.textContent = '';
    box.appendChild(el('span', 'af-quicklabel', T.quickLabel));
    (T.quick || []).forEach(function (w) {
      var b = el('button', 'af-qchip', w);
      b.type = 'button';
      b.addEventListener('click', function () {
        var q = els['af-bus-q'];
        if (q) q.value = w;
        state.bus.q = w;
        applyBus();
      });
      box.appendChild(b);
    });
  }
  function buildBusAreas() {
    var box = els['af-bus-areas'];
    if (!box) return;
    box.textContent = '';
    box.appendChild(chip(T.allAreas, BN, 'area', -1, function () { state.bus.area = -1; applyBus(); }));
    META.areas.forEach(function (name, i) {
      box.appendChild(chip(T.areas[i] || name, META.areaCounts[i], 'area', i, function () { state.bus.area = i; applyBus(); }));
    });
  }
  function buildFacTerms() {
    var box = els['af-fac-terms'];
    if (!box) return;
    box.textContent = '';
    termChips = [];
    var all = chip(T.allTerms, FN, 'term', -1, function () { state.fac.term = -1; applyFac(); });
    termChips.push(all); box.appendChild(all);
    for (var i = 0; i < 3; i++) {
      (function (idx) {
        var b = chip(T.terms[idx], META.termCounts[idx], 'term', idx, function () { state.fac.term = idx; applyFac(); });
        termChips.push(b); box.appendChild(b);
      })(i);
    }
  }
  function buildFacGroups() {
    var box = els['af-fac-groups'];
    if (!box) return;
    box.textContent = '';
    groupChips = [];
    var all = chip(T.allGroups, FN, 'group', -1, function () { state.fac.group = -1; applyFac(); });
    groupChips.push(all); box.appendChild(all);
    for (var i = 0; i < META.groups.length; i++) {
      (function (idx) {
        var b = chip(T.groups[idx], META.groupCounts[idx], 'group', idx, function () { state.fac.group = idx; applyFac(); });
        groupChips.push(b); box.appendChild(b);
      })(i);
    }
  }

  /* ---------- tabs ---------- */
  function setTab(tab, focus, noURL) {
    state.tab = (tab === 'fac') ? 'fac' : 'bus';
    var isBus = state.tab === 'bus';
    els['af-tab-bus'].classList.toggle('on', isBus);
    els['af-tab-fac'].classList.toggle('on', !isBus);
    els['af-tab-bus'].setAttribute('aria-selected', isBus ? 'true' : 'false');
    els['af-tab-fac'].setAttribute('aria-selected', !isBus ? 'true' : 'false');
    els['af-tab-bus'].tabIndex = isBus ? 0 : -1;
    els['af-tab-fac'].tabIndex = isBus ? -1 : 0;
    els['af-panel-bus'].hidden = !isBus;
    els['af-panel-fac'].hidden = isBus;
    if (focus) (isBus ? els['af-tab-bus'] : els['af-tab-fac']).focus();
    if (!noURL) syncURL();
  }

  /* ---------- copy ---------- */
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
    if (btn._afTimer) clearTimeout(btn._afTimer);
    if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
    btn.textContent = text;
    btn.classList.add('af-copied');
    btn._afTimer = setTimeout(function () {
      btn.textContent = btn.getAttribute('data-label');
      btn.classList.remove('af-copied');
      btn._afTimer = null;
    }, 1600);
  }

  /* ---------- events ---------- */
  var debounceBus = null;
  if (els['af-bus-q']) {
    els['af-bus-q'].addEventListener('input', function () {
      if (debounceBus) clearTimeout(debounceBus);
      debounceBus = setTimeout(function () { state.bus.q = els['af-bus-q'].value.trim(); applyBus(); }, 120);
    });
    els['af-bus-q'].addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els['af-bus-q'].value) { e.preventDefault(); els['af-bus-q'].value = ''; state.bus.q = ''; applyBus(); }
    });
  }
  if (els['af-bus-form']) els['af-bus-form'].addEventListener('submit', function (e) {
    e.preventDefault();
    state.bus.q = els['af-bus-q'].value.trim();
    els['af-bus-q'].blur();
    applyBus();
  });
  if (els['af-bus-clear']) els['af-bus-clear'].addEventListener('click', function () {
    els['af-bus-q'].value = ''; els['af-bus-q'].focus(); state.bus.q = ''; applyBus();
  });
  if (els['af-bus-reset']) els['af-bus-reset'].addEventListener('click', function () {
    els['af-bus-q'].value = ''; state.bus.q = ''; state.bus.area = -1; applyBus();
  });
  if (els['af-bus-empty-reset']) els['af-bus-empty-reset'].addEventListener('click', function () {
    els['af-bus-q'].value = ''; state.bus.q = ''; state.bus.area = -1; applyBus();
  });
  if (els['af-bus-more']) els['af-bus-more'].addEventListener('click', function () { state.bus.shown += PAGE; renderBus(false); });
  if (els['af-bus-list']) els['af-bus-list'].addEventListener('click', function (e) {
    var t = e.target;
    var sb = t && t.closest ? t.closest('button[data-stops]') : null;
    if (!sb) return;
    var card = sb.closest('.af-card');
    if (!card) return;
    var open = card.classList.toggle('af-open');
    sb.textContent = open ? T.fewerStops : fill(T.moreStops, { n: sb.getAttribute('data-stops') });
  });

  var debounceFac = null;
  if (els['af-fac-q']) {
    els['af-fac-q'].addEventListener('input', function () {
      if (debounceFac) clearTimeout(debounceFac);
      debounceFac = setTimeout(function () { state.fac.q = els['af-fac-q'].value.trim(); applyFac(); }, 120);
    });
    els['af-fac-q'].addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els['af-fac-q'].value) { e.preventDefault(); els['af-fac-q'].value = ''; state.fac.q = ''; applyFac(); }
    });
  }
  if (els['af-fac-form']) els['af-fac-form'].addEventListener('submit', function (e) {
    e.preventDefault();
    state.fac.q = els['af-fac-q'].value.trim();
    els['af-fac-q'].blur();
    applyFac();
  });
  if (els['af-fac-clear']) els['af-fac-clear'].addEventListener('click', function () {
    els['af-fac-q'].value = ''; els['af-fac-q'].focus(); state.fac.q = ''; applyFac();
  });
  if (els['af-fac-reset']) els['af-fac-reset'].addEventListener('click', function () {
    els['af-fac-q'].value = ''; state.fac.q = ''; state.fac.term = -1; state.fac.group = -1; applyFac();
  });
  if (els['af-fac-empty-reset']) els['af-fac-empty-reset'].addEventListener('click', function () {
    els['af-fac-q'].value = ''; state.fac.q = ''; state.fac.term = -1; state.fac.group = -1; applyFac();
  });
  if (els['af-fac-more']) els['af-fac-more'].addEventListener('click', function () { state.fac.shown += PAGE; renderFac(false); });
  if (els['af-fac-list']) els['af-fac-list'].addEventListener('click', function (e) {
    var t = e.target;
    var b = t && t.closest ? t.closest('button[data-copy]') : null;
    if (!b) return;
    copyText(b.getAttribute('data-copy')).then(
      function () { flashLabel(b, T.copied); },
      function () { flashLabel(b, T.copyFail); }
    );
  });

  if (els['af-tab-bus']) els['af-tab-bus'].addEventListener('click', function () { setTab('bus'); });
  if (els['af-tab-fac']) els['af-tab-fac'].addEventListener('click', function () { setTab('fac'); });
  ['af-tab-bus', 'af-tab-fac'].forEach(function (id) {
    var tb = els[id];
    if (!tb) return;
    tb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setTab(state.tab === 'bus' ? 'fac' : 'bus', true);
      }
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-af-tab]'), function (a) {
    a.addEventListener('click', function () {
      setTab(a.getAttribute('data-af-tab'), false);
    });
  });

  /* ---------- init ---------- */
  function init(data) {
    META = data.meta;
    BC = data.bus.cols; BN = BC.num.length;
    FC = data.fac.cols; FN = FC.term.length;
    var LG = FC[DL];
    FNM = LG.nm; FLO = LG.lo; FMC = LG.mc; FSC = LG.sc; FIT = LG.it;
    FKR = FC.K.nm; FKLO = FC.K.lo;

    var i, k;
    for (i = 0; i < BN; i++) {
      BLOB_B[i] = lower([BC.num[i], BC.route[i], META.areas[BC.area[i]], T.areas[BC.area[i]], BC.cp[i], BC.ctel[i], BC.t1p[i], BC.t2p[i]].join(' ')).replace(/\s+/g, ' ');
    }
    var LKEYS = ['K', 'E', 'J', 'C'];
    for (i = 0; i < FN; i++) {
      var parts = [];
      for (k = 0; k < 4; k++) {
        var d = FC[LKEYS[k]];
        parts.push(d.nm[i], d.lo[i], d.mc[i], d.sc[i], d.it[i]);
      }
      parts.push(T.termShort[FC.term[i]] || '', T.terms[FC.term[i]] || '');
      BLOB_F[i] = lower(parts.join(' ')).replace(/\s+/g, ' ');
    }

    try {
      var sp = new URLSearchParams(location.search);
      var q0 = sp.get('q'), r0 = parseInt(sp.get('r'), 10);
      var fq0 = sp.get('fq'), ft0 = parseInt(sp.get('ft'), 10), fg0 = parseInt(sp.get('fg'), 10);
      if (q0) { state.bus.q = q0.trim(); if (els['af-bus-q']) els['af-bus-q'].value = state.bus.q; }
      if (!isNaN(r0) && r0 >= 0 && r0 < META.areas.length) state.bus.area = r0;
      if (fq0) { state.fac.q = fq0.trim(); if (els['af-fac-q']) els['af-fac-q'].value = state.fac.q; }
      if (!isNaN(ft0) && ft0 >= 0 && ft0 < 3) state.fac.term = ft0;
      if (!isNaN(fg0) && fg0 >= 0 && fg0 < META.groups.length) state.fac.group = fg0;
      if (sp.get('tab') === 'fac') state.tab = 'fac';
    } catch (e) { }

    buildBusQuick();
    buildBusAreas();
    buildFacTerms();
    buildFacGroups();
    APP.classList.add('af-ready');
    renderBus(true);
    renderFac(true);
    setTab(state.tab, false, true);
  }
  function fail() {
    var m = T.loadError;
    ['af-bus-status', 'af-fac-status'].forEach(function (id) {
      var e = els[id];
      if (e) { e.textContent = m; e.classList.add('af-error'); }
    });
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
