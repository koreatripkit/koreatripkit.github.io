/* Korea Trip Kit — Tax-free store finder (2026-12-27)
   One shared script for all six language editions. UI strings and search aliases are embedded below.
   The shop data is fetched once from assets/tax-free-stores.json (static, gzip-friendly). */
(function () {
  'use strict';
  var APP = document.getElementById('tf-app');
  if (!APP) return;

  var STR = {"en":{"loading":"Loading the shop list…","loadError":"The shop list could not be loaded. Check your connection and refresh the page.","searchLabel":"Search shops","placeholder":"Shop, brand, street or area — e.g. Myeongdong, Olive Young","clear":"Clear search","quickLabel":"Popular searches:","regionLabel":"Region","all":"All regions","showing":"Showing {from}–{to} of {total} shops","showingOne":"Showing 1 shop","inRegion":" in {region}","more":"Show {n} more · {left} left","reset":"Reset filters","noneTitle":"No shop matches that search","noneBody":"Try a shorter word, a different spelling, or reset the filters and pick a region.","jibun":"Lot no.","hours":"Hours","holidays":"Holidays","phone":"Phone","website":"Website","map":"Map","copy":"Copy address","copied":"Copied ✓","copyFail":"Copy failed","days":["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],"daily":"Daily","closed":"Closed","hoursNA":"Hours not listed","allDay":"Open 24 hours","yearRound":"Open year-round","quick":["Myeongdong","Hongdae","Gangnam","Olive Young","Busan","Jeju"],"regions":{"서울특별시":"Seoul","경기도":"Gyeonggi","부산광역시":"Busan","제주특별자치도":"Jeju","인천광역시":"Incheon","대구광역시":"Daegu","경상남도":"Gyeongnam","충청남도":"Chungnam","대전광역시":"Daejeon","충청북도":"Chungbuk","강원도":"Gangwon","전라남도":"Jeonnam","경상북도":"Gyeongbuk","광주광역시":"Gwangju","울산광역시":"Ulsan","전라북도":"Jeonbuk","세종특별자치시":"Sejong"}},"ja":{"loading":"店舗リストを読み込み中…","loadError":"店舗リストを読み込めませんでした。接続を確認してページを再読み込みしてください。","searchLabel":"店舗を検索","placeholder":"店名・ブランド・通り・エリア（例：明洞、オリーブヤング）","clear":"検索をクリア","quickLabel":"よく検索される言葉：","regionLabel":"地域","all":"すべての地域","showing":"{total}店中 {from}〜{to}店目を表示","showingOne":"1店を表示","inRegion":"（{region}）","more":"さらに{n}店を表示（残り{left}店）","reset":"絞り込みをリセット","noneTitle":"一致する店舗がありません","noneBody":"短い言葉や別の表記で試すか、絞り込みをリセットして地域を選んでください。","jibun":"地番住所","hours":"営業時間","holidays":"休業日","phone":"電話","website":"ウェブサイト","map":"地図","copy":"住所をコピー","copied":"コピーしました ✓","copyFail":"コピーできませんでした","days":["月","火","水","木","金","土","日"],"daily":"毎日","closed":"休業","hoursNA":"営業時間の記載なし","allDay":"24時間営業","yearRound":"年中無休","quick":["明洞","弘大","江南","オリーブヤング","釜山","済州"],"regions":{"서울특별시":"ソウル","경기도":"京畿道","부산광역시":"プサン","제주특별자치도":"済州","인천광역시":"インチョン","대구광역시":"テグ","경상남도":"慶尚南道","충청남도":"忠清南道","대전광역시":"大田","충청북도":"忠清北道","강원도":"江原道","전라남도":"全羅南道","경상북도":"慶尚北道","광주광역시":"光州","울산광역시":"蔚山","전라북도":"全羅北道","세종특별자치시":"世宗"}},"th":{"loading":"กำลังโหลดรายชื่อร้าน…","loadError":"โหลดรายชื่อร้านไม่ได้ กรุณาตรวจการเชื่อมต่อแล้วรีเฟรชหน้าใหม่","searchLabel":"ค้นหาร้าน","placeholder":"ชื่อร้าน แบรนด์ ถนน หรือย่าน เช่น เมียงดง, Olive Young","clear":"ล้างการค้นหา","quickLabel":"คำค้นยอดนิยม:","regionLabel":"ภาค","all":"ทุกภาค","showing":"แสดง {from}–{to} จากทั้งหมด {total} ร้าน","showingOne":"แสดง 1 ร้าน","inRegion":" ใน{region}","more":"แสดงเพิ่ม {n} ร้าน · เหลือ {left}","reset":"ล้างตัวกรอง","noneTitle":"ไม่พบร้านที่ตรงกัน","noneBody":"ลองใช้คำที่สั้นลง สะกดแบบอื่น หรือล้างตัวกรองแล้วเลือกภาค","jibun":"ที่อยู่เลขที่ดิน","hours":"เวลาเปิด-ปิด","holidays":"วันหยุด","phone":"โทร","website":"เว็บไซต์","map":"แผนที่","copy":"คัดลอกที่อยู่","copied":"คัดลอกแล้ว ✓","copyFail":"คัดลอกไม่สำเร็จ","days":["จ.","อ.","พ.","พฤ.","ศ.","ส.","อา."],"daily":"ทุกวัน","closed":"ปิด","hoursNA":"ไม่มีข้อมูลเวลาเปิด-ปิด","allDay":"เปิด 24 ชั่วโมง","yearRound":"เปิดตลอดปี","quick":["เมียงดง","ฮงแด","คังนัม","Olive Young","ปูซาน","เชจู"],"regions":{"서울특별시":"โซล","경기도":"คยองกี","부산광역시":"ปูซาน","제주특별자치도":"เชจู","인천광역시":"อินชอน","대구광역시":"แทกู","경상남도":"คยองนัม","충청남도":"ชุงนัม","대전광역시":"แทจอน","충청북도":"ชุงบุก","강원도":"คังวอน","전라남도":"จอนนัม","경상북도":"คยองบุก","광주광역시":"ควังจู","울산광역시":"อุลซาน","전라북도":"จอนบุก","세종특별자치시":"เซจง"}},"vi":{"loading":"Đang tải danh sách cửa hàng…","loadError":"Không tải được danh sách cửa hàng. Kiểm tra kết nối và tải lại trang.","searchLabel":"Tìm cửa hàng","placeholder":"Tên cửa hàng, thương hiệu, đường hoặc khu phố — vd. Myeongdong, Olive Young","clear":"Xóa tìm kiếm","quickLabel":"Tìm phổ biến:","regionLabel":"Vùng","all":"Tất cả vùng","showing":"Hiển thị {from}–{to} trong {total} cửa hàng","showingOne":"Hiển thị 1 cửa hàng","inRegion":" ở {region}","more":"Xem thêm {n} cửa hàng · còn {left}","reset":"Xóa bộ lọc","noneTitle":"Không có cửa hàng phù hợp","noneBody":"Thử từ ngắn hơn, cách viết khác, hoặc xóa bộ lọc rồi chọn vùng.","jibun":"Địa chỉ lô đất","hours":"Giờ mở cửa","holidays":"Ngày nghỉ","phone":"Điện thoại","website":"Trang web","map":"Bản đồ","copy":"Sao chép địa chỉ","copied":"Đã sao chép ✓","copyFail":"Sao chép thất bại","days":["T2","T3","T4","T5","T6","T7","CN"],"daily":"Hàng ngày","closed":"Nghỉ","hoursNA":"Chưa có giờ mở cửa","allDay":"Mở 24 giờ","yearRound":"Mở cả năm","quick":["Myeongdong","Hongdae","Gangnam","Olive Young","Busan","Jeju"],"regions":{"서울특별시":"Seoul","경기도":"Gyeonggi","부산광역시":"Busan","제주특별자치도":"Jeju","인천광역시":"Incheon","대구광역시":"Daegu","경상남도":"Gyeongnam","충청남도":"Chungnam","대전광역시":"Daejeon","충청북도":"Chungbuk","강원도":"Gangwon","전라남도":"Jeonnam","경상북도":"Gyeongbuk","광주광역시":"Gwangju","울산광역시":"Ulsan","전라북도":"Jeonbuk","세종특별자치시":"Sejong"}},"zh-cn":{"loading":"正在加载商店名单…","loadError":"无法加载商店名单。请检查网络连接并刷新页面。","searchLabel":"搜索商店","placeholder":"店名、品牌、街道或商圈——如 明洞、Olive Young","clear":"清除搜索","quickLabel":"热门搜索：","regionLabel":"地区","all":"全部地区","showing":"显示第 {from}–{to} 家，共 {total} 家","showingOne":"找到 1 家","inRegion":" · {region}","more":"再看 {n} 家 · 还剩 {left} 家","reset":"重置筛选","noneTitle":"没有符合条件的商店","noneBody":"试试更短的词或别的写法，或重置筛选后选择地区。","jibun":"地番地址","hours":"营业时间","holidays":"休息日","phone":"电话","website":"网站","map":"地图","copy":"复制地址","copied":"已复制 ✓","copyFail":"复制失败","days":["周一","周二","周三","周四","周五","周六","周日"],"daily":"每天","closed":"休息","hoursNA":"未列营业时间","allDay":"24小时营业","yearRound":"全年无休","quick":["明洞","弘大","江南","Olive Young","釜山","济州"],"regions":{"서울특별시":"首尔","경기도":"京畿道","부산광역시":"釜山","제주특별자치도":"济州","인천광역시":"仁川","대구광역시":"大邱","경상남도":"庆尚南道","충청남도":"忠清南道","대전광역시":"大田","충청북도":"忠清北道","강원도":"江原道","전라남도":"全罗南道","경상북도":"庆尚北道","광주광역시":"光州","울산광역시":"蔚山","전라북도":"全罗北道","세종특별자치시":"世宗"}},"zh-tw":{"loading":"正在載入商店名單…","loadError":"無法載入商店名單。請檢查網路連線並重新整理頁面。","searchLabel":"搜尋商店","placeholder":"店名、品牌、街道或商圈——如 明洞、Olive Young","clear":"清除搜尋","quickLabel":"熱門搜尋：","regionLabel":"地區","all":"全部地區","showing":"顯示第 {from}–{to} 家，共 {total} 家","showingOne":"找到 1 家","inRegion":" · {region}","more":"再看 {n} 家 · 還剩 {left} 家","reset":"重設篩選","noneTitle":"沒有符合條件的商店","noneBody":"試試更短的詞或別的寫法，或重設篩選後選擇地區。","jibun":"地番地址","hours":"營業時間","holidays":"休假日","phone":"電話","website":"網站","map":"地圖","copy":"複製地址","copied":"已複製 ✓","copyFail":"複製失敗","days":["週一","週二","週三","週四","週五","週六","週日"],"daily":"每天","closed":"休息","hoursNA":"未列營業時間","allDay":"24小時營業","yearRound":"全年無休","quick":["明洞","弘大","江南","Olive Young","釜山","濟州"],"regions":{"서울특별시":"首爾","경기도":"京畿道","부산광역시":"釜山","제주특별자치도":"濟州","인천광역시":"仁川","대구광역시":"大邱","경상남도":"慶尚南道","충청남도":"忠清南道","대전광역시":"大田","충청북도":"忠清北道","강원도":"江原道","전라남도":"全羅南道","경상북도":"慶尚北道","광주광역시":"光州","울산광역시":"蔚山","전라북도":"全羅北道","세종특별자치시":"世宗"}}};
  var ALIAS = {"myeongdong":["명동"],"myeong-dong":["명동"],"myeong dong":["명동"],"myeongdong station":["명동"],"明洞":["명동"],"ミョンドン":["명동"],"เมียงดง":["명동"],"เมียงดอง":["명동"],"hongdae":["홍대","홍익","서교","연남","동교","양화로"],"hongik":["홍대","홍익","서교","연남","동교","양화로"],"hongdae street":["홍대","홍익","서교","연남","동교","양화로"],"弘大":["홍대","홍익","서교","연남","동교","양화로"],"弘益":["홍대","홍익","서교","연남","동교","양화로"],"ホンデ":["홍대","홍익","서교","연남","동교","양화로"],"ฮงแด":["홍대","홍익","서교","연남","동교","양화로"],"ฮงอิก":["홍대","홍익","서교","연남","동교","양화로"],"gangnam":["강남"],"江南":["강남"],"カンナム":["강남"],"คังนัม":["강남"],"olive young":["올리브영"],"oliveyoung":["올리브영"],"olive-young":["올리브영"],"olive":["올리브영"],"オリーブヤング":["올리브영"],"オリヤン":["올리브영"],"innisfree":["이니스프리"],"イニスフリー":["이니스프리"],"อินนิสฟรี":["이니스프리"],"etude":["에뛰드"],"etude house":["에뛰드"],"エチュード":["에뛰드"],"เอทูด":["에뛰드"],"missha":["미샤"],"ミシャ":["미샤"],"มิชชา":["미샤"],"the face shop":["더페이스샵"],"faceshop":["더페이스샵"],"ザフェイスショップ":["더페이스샵"],"เดอะเฟซช็อป":["더페이스샵"],"aritaum":["아리따움"],"アリタウム":["아리따움"],"อาริตาอุม":["아리따움"],"daiso":["다이소"],"ダイソー":["다이소"],"ไดโซ":["다이소"],"artbox":["아트박스"],"アートボックス":["아트박스"],"อาร์ตบ็อกซ์":["아트박스"],"uniqlo":["유니클로"],"ユニクロ":["유니클로"],"ยูนิโคล่":["유니클로"],"zara":["자라"],"ザラ":["자라"],"ซารา":["자라"],"nike":["나이키"],"ナイキ":["나이키"],"ไนกี้":["나이키"],"adidas":["아디다스"],"アディダス":["아디다스"],"อาดิดาส":["아디다스"],"new balance":["뉴발란스"],"newbalance":["뉴발란스"],"ニューバランス":["뉴발란스"],"นิวบาลานซ์":["뉴발란스"],"north face":["노스페이스"],"the north face":["노스페이스"],"ノースフェイス":["노스페이스"],"เดอะนอร์ธเฟซ":["노스페이스"],"gucci":["구찌"],"グッチ":["구찌"],"กุชชี่":["구찌"],"louis vuitton":["루이비통"],"louisvuitton":["루이비통"],"ルイヴィトン":["루이비통"],"หลุยส์วิตตอง":["루이비통"],"chanel":["샤넬"],"シャネル":["샤넬"],"ชาเนล":["샤넬"],"hermes":["에르메스"],"エルメス":["에르메스"],"prada":["프라다"],"プラダ":["프라다"],"burberry":["버버리"],"バーバリー":["버버리"],"coach":["코치"],"コーチ":["코치"],"calvin klein":["캘빈클라인"],"calvinklein":["캘빈클라인"],"カルバンクライン":["캘빈클라인"],"ralph lauren":["랄프로렌"],"polo ralph lauren":["랄프로렌"],"ラルフローレン":["랄프로렌"],"loccitane":["록시땅"],"l'occitane":["록시땅"],"ロクシタン":["록시땅"],"the body shop":["바디샵"],"bodyshop":["바디샵"],"ボディショップ":["바디샵"],"muji":["무인양품","무지"],"無印良品":["무인양품","무지"],"无印良品":["무인양품","무지"],"มูจิ":["무인양품","무지"],"sephora":["세포라"],"セフォラ":["세포라"],"starbucks":["스타벅스"],"スターバックス":["스타벅스"],"สตาร์บัคส์":["스타벅스"],"lotte":["롯데"],"ロッテ":["롯데"],"โลตเต้":["롯데"],"shinsegae":["신세계"],"新世界":["신세계"],"シンセゲ":["신세계"],"hyundai":["현대"],"現代":["현대"],"现代":["현대"],"ヒョンデ":["현대"],"ฮุนได":["현대"],"starfield":["스타필드"],"スターフィールド":["스타필드"],"สตาร์ฟิลด์":["스타필드"],"outlet":["아울렛"],"outlets":["아울렛"],"アウトレット":["아울렛"],"เอาต์เล็ต":["아울렛"],"เอาท์เล็ต":["아울렛"],"department store":["백화점"],"department":["백화점"],"百貨店":["백화점"],"百货店":["백화점"],"百貨":["백화점"],"百货":["백화점"],"ห้างสรรพสินค้า":["백화점"],"duty free":["면세점"],"duty-free":["면세점"],"免税店":["면세점"],"免稅店":["면세점"],"ดิวตี้ฟรี":["면세점"],"pharmacy":["약국"],"drugstore":["약국"],"薬局":["약국"],"药局":["약국"],"藥局":["약국"],"ร้านขายยา":["약국"],"convenience store":["편의점"],"convenience":["편의점"],"コンビニ":["편의점"],"便利店":["편의점"],"ร้านสะดวกซื้อ":["편의점"],"seoul":["서울"],"ソウル":["서울"],"首尔":["서울"],"首爾":["서울"],"โซล":["서울"],"busan":["부산"],"pusan":["부산"],"釜山":["부산"],"プサン":["부산"],"ปูซาน":["부산"],"jeju":["제주"],"cheju":["제주"],"済州":["제주"],"济州":["제주"],"濟州":["제주"],"チェジュ":["제주"],"เชจู":["제주"],"incheon":["인천"],"inchon":["인천"],"仁川":["인천"],"インチョン":["인천"],"อินชอน":["인천"],"daegu":["대구"],"taegu":["대구"],"大邱":["대구"],"テグ":["대구"],"แทกู":["대구"],"daejeon":["대전"],"taejon":["대전"],"大田":["대전"],"テジョン":["대전"],"แทจอน":["대전"],"gwangju":["광주"],"kwangju":["광주"],"光州":["광주"],"クァンジュ":["광주"],"ควังจู":["광주"],"ulsan":["울산"],"蔚山":["울산"],"ウルサン":["울산"],"อุลซาน":["울산"],"gyeonggi":["경기"],"kyonggi":["경기"],"京畿":["경기"],"京畿道":["경기"],"キョンギ":["경기"],"คยองกี":["경기"],"gangwon":["강원"],"kangwon":["강원"],"江原":["강원"],"江原道":["강원"],"カンウォン":["강원"],"คังวอน":["강원"],"gyeongju":["경주"],"kyongju":["경주"],"慶州":["경주"],"庆州":["경주"],"キョンジュ":["경주"],"คยองจู":["경주"],"suwon":["수원"],"水原":["수원"],"スウォン":["수원"],"ซูวอน":["수원"],"jeonju":["전주"],"chonju":["전주"],"全州":["전주"],"チョンジュ":["전주"],"จอนจู":["전주"],"chuncheon":["춘천"],"春川":["춘천"],"チュンチョン":["춘천"],"ชุนชอน":["춘천"],"paju":["파주"],"坡州":["파주"],"パジュ":["파주"],"พาจู":["파주"],"yongin":["용인"],"龍仁":["용인"],"ヨンイン":["용인"],"ยงอิน":["용인"],"goyang":["고양"],"高陽":["고양"],"コヤン":["고양"],"โคยัง":["고양"],"seongnam":["성남"],"城南":["성남"],"ソンナム":["성남"],"ซองนัม":["성남"],"bundang":["분당"],"盆唐":["분당"],"ブンダン":["분당"],"บุนดัง":["분당"],"pangyo":["판교"],"板橋":["판교"],"板桥":["판교"],"パンギョ":["판교"],"พันกโย":["판교"],"gimpo":["김포"],"金浦":["김포"],"キンポ":["김포"],"คิมโป":["김포"],"insadong":["인사동","인사"],"insa-dong":["인사동","인사"],"仁寺洞":["인사동","인사"],"インサドン":["인사동","인사"],"อินซาดง":["인사동","인사"],"dongdaemun":["동대문"],"dong dae mun":["동대문"],"東大門":["동대문"],"东大门":["동대문"],"トンデムン":["동대문"],"ดงแดมุน":["동대문"],"itaewon":["이태원"],"梨泰院":["이태원"],"イテウォン":["이태원"],"อีแทวอน":["이태원"],"jamsil":["잠실"],"蚕室":["잠실"],"蠶室":["잠실"],"チャムシル":["잠실"],"ชัมซิล":["잠실"],"bukchon":["북촌","삼청","가회","계동"],"北村":["북촌","삼청","가회","계동"],"プクチョン":["북촌","삼청","가회","계동"],"บุกชอน":["북촌","삼청","가회","계동"],"sinchon":["신촌"],"新村":["신촌"],"シンチョン":["신촌"],"ซินชอน":["신촌"],"seomyeon":["서면"],"西面":["서면"],"ソミョン":["서면"],"ซอมยอน":["서면"],"haeundae":["해운대"],"海雲台":["해운대"],"海云台":["해운대"],"ヘウンデ":["해운대"],"แฮอุนแด":["해운대"],"gwangalli":["광안리","광안"],"広安里":["광안리","광안"],"광안리":["광안리","광안"],"ควังอัลลี":["광안리","광안"],"nampo":["남포","자갈치"],"nampo-dong":["남포","자갈치"],"南浦":["남포","자갈치"],"ナンポ":["남포","자갈치"],"นัมโพ":["남포","자갈치"],"seogwipo":["서귀포"],"西帰浦":["서귀포"],"西归浦":["서귀포"],"ソギポ":["서귀포"],"ซอกวีโป":["서귀포"],"songdo":["송도"],"松島":["송도"],"松岛":["송도"],"ソンド":["송도"],"ซงโด":["송도"],"yeouido":["여의도"],"汝矣島":["여의도"],"ヨイド":["여의도"],"ยออีโด":["여의도"],"konkuk":["건대","자양"],"geondae":["건대","자양"],"建大":["건대","자양"],"コンデ":["건대","자양"],"คอนแด":["건대","자양"],"hannam":["한남"],"漢南":["한남"],"ハンナム":["한남"],"ฮันนัม":["한남"],"sinsa":["신사","가로수길","압구정","청담"],"garosugil":["신사","가로수길","압구정","청담"],"garosu-gil":["신사","가로수길","압구정","청담"],"新沙":["신사","가로수길","압구정","청담"],"新沙洞":["신사","가로수길","압구정","청담"],"シンサ":["신사","가로수길","압구정","청담"],"ซินซา":["신사","가로수길","압구정","청담"],"カロスキル":["가로수길"],"apgujeong":["압구정"],"狎鴎亭":["압구정"],"狎鷗亭":["압구정"],"アックジョン":["압구정"],"อับกูจอง":["압구정"],"cheongdam":["청담"],"清潭":["청담"],"チョンダム":["청담"],"ชองดัม":["청담"],"airport":["공항","운서","영종"],"空港":["공항","운서","영종"],"机场":["공항","운서","영종"],"機場":["공항","운서","영종"],"สนามบิน":["공항","운서","영종"],"everland":["에버랜드"],"エバーランド":["에버랜드"],"เอเวอร์แลนด์":["에버랜드"],"mall":["쇼핑몰","몰"],"モール":["쇼핑몰","몰"],"มอลล์":["쇼핑몰","몰"],"mart":["대형마트"],"hypermarket":["대형마트"],"マート":["대형마트"],"ซูเปอร์มาร์เก็ต":["대형마트"],"dermatology":["피부과"],"skin clinic":["피부과"],"皮膚科":["피부과"],"皮肤科":["피부과"],"คลินิกผิวหนัง":["피부과"],"clinic":["의원"],"doctor":["의원"],"クリニック":["의원"],"医院":["의원"],"診所":["의원"],"คลินิก":["의원"],"glasses":["안경"],"optician":["안경"],"eyewear":["안경"],"メガネ":["안경"],"眼镜":["안경"],"眼鏡":["안경"],"แว่นตา":["안경"],"cosmetics":["화장품"],"コスメ":["화장품"],"化粧品":["화장품"],"化妆品":["화장품"],"化妝品":["화장품"],"เครื่องสำอาง":["화장품"],"ginseng":["홍삼","인삼"],"red ginseng":["홍삼"],"紅参":["홍삼"],"人参":["홍삼","인삼"],"โสม":["홍삼","인삼"]};
  var PHRASES = ["myeongdong station","convenience store","polo ralph lauren","department store","hongdae street","the north face","louis vuitton","the body shop","the face shop","calvin klein","dong dae mun","ralph lauren","etude house","myeong dong","new balance","olive young","red ginseng","skin clinic","north face","duty free"];

  var LANGMAP = { 'en': 'en', 'ja': 'ja', 'th': 'th', 'vi': 'vi', 'zh-hans': 'zh-cn', 'zh-hant': 'zh-tw' };
  var LOCALE = { 'en': 'en-US', 'ja': 'ja-JP', 'th': 'th-TH', 'vi': 'vi-VN', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
  var L = LANGMAP[(document.documentElement.lang || 'en').toLowerCase()] || 'en';
  var T = STR[L] || STR.en;
  var LOC = LOCALE[L] || 'en-US';
  var PAGE = 30;

  var META = null, PROV = [], HOURS = [], HOL = [], ADDR = [], STORES = [], BLOBS = [], PCOUNT = [];
  var state = { q: '', region: -1, shown: PAGE, filtered: [] };

  var qInput = document.getElementById('tf-q');
  var form = document.getElementById('tf-form');
  var clearBtn = document.getElementById('tf-clear');
  var quickEl = document.getElementById('tf-quick');
  var regionsEl = document.getElementById('tf-regions');
  var statusEl = document.getElementById('tf-status');
  var resetBtn = document.getElementById('tf-reset');
  var listEl = document.getElementById('tf-list');
  var emptyEl = document.getElementById('tf-empty');
  var emptyReset = document.getElementById('tf-empty-reset');
  var moreEl = document.getElementById('tf-more');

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

  function expandQuery(raw) {
    var q = (raw || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (!q) return [];
    for (var i = 0; i < PHRASES.length; i++) {
      var k = PHRASES[i];
      if (q.indexOf(k) !== -1) q = q.split(k).join(' ' + ALIAS[k][0] + ' ');
    }
    var toks = q.split(' ').filter(function (t) { return t; });
    return toks.map(function (t) { return [t].concat(ALIAS[t] || []); });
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
    for (var i = 0; i < STORES.length; i++) {
      if (state.region >= 0 && STORES[i][8] !== state.region) continue;
      if (groups.length && !matchGroups(BLOBS[i], groups)) continue;
      out.push(i);
    }
    return out;
  }

  function hoursText(p) {
    var any = false, i;
    for (i = 0; i < 7; i++) if (p[i]) { any = true; break; }
    if (!any) return T.hoursNA;
    var parts = [];
    i = 0;
    while (i < 7) {
      var v = p[i], j = i;
      while (j + 1 < 7 && p[j + 1] === v) j++;
      var label;
      if (i === 0 && j === 6) label = T.daily;
      else if (i === j) label = T.days[i];
      else label = T.days[i] + '–' + T.days[j];
      parts.push(label + ' ' + (v ? (v === '24:00-24:00' ? T.allDay : v.replace('-', '–')) : T.closed));
      i = j + 1;
    }
    return parts.join(' · ');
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
    if (btn._tfTimer) clearTimeout(btn._tfTimer);
    if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
    btn.textContent = text;
    btn.classList.add('tf-copied');
    btn._tfTimer = setTimeout(function () {
      btn.textContent = btn.getAttribute('data-label');
      btn.classList.remove('tf-copied');
      btn._tfTimer = null;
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
    var row = el('div', 'tf-fact');
    row.appendChild(el('span', 'tf-k', label));
    var v = el('span', 'tf-v');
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
    var s = STORES[idx], a = ADDR[s[9]];
    var li = el('li', 'tf-card');
    li.appendChild(el('h3', 'tf-name', s[0]));
    li.appendChild(el('p', 'tf-road', a[0] + (a[2] ? ' ' + a[2] : '')));
    li.appendChild(el('p', 'tf-sub', T.jibun + ' ' + a[1] + ' · ' + a[3]));

    var facts = el('div', 'tf-facts');
    addFact(facts, T.hours, hoursText(HOURS[s[4]]), null);
    var hol = HOL[s[5]];
    if (hol === '연중무휴') addFact(facts, T.holidays, T.yearRound, null);
    else if (hol) addFact(facts, T.holidays, hol, null);
    if (s[6]) addFact(facts, T.phone, s[6], 'tel:' + s[6].replace(/[^0-9+]/g, ''));
    li.appendChild(facts);

    var acts = el('div', 'tf-acts');
    var mapHref;
    if (s[1] && s[2]) mapHref = 'https://www.google.com/maps/search/?api=1&query=' + s[1] + ',' + s[2];
    else mapHref = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s[0] + ' ' + a[0]);
    acts.appendChild(linkBtn(mapHref, T.map + ' ↗', 'tf-btn tf-btn-map'));
    var copyAddr = s[0] + '\n' + a[0] + (a[2] ? ' ' + a[2] : '') + '\n' + a[1];
    var cb = el('button', 'tf-btn tf-btn-copy', T.copy);
    cb.type = 'button';
    cb.setAttribute('data-copy', copyAddr);
    acts.appendChild(cb);
    if (s[7]) acts.appendChild(linkBtn(s[7], T.website + ' ↗', 'tf-btn tf-btn-web'));
    li.appendChild(acts);
    return li;
  }

  /* ---------- render ---------- */
  function render(resetShown) {
    if (!STORES.length) return;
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
      if (state.region >= 0) s += fill(T.inRegion, { region: provName(state.region) });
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
    var chips = regionsEl.querySelectorAll('.tf-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = Number(chips[i].getAttribute('data-region')) === state.region;
      chips[i].classList.toggle('on', on);
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function syncControls() {
    var hasQ = !!state.q;
    if (clearBtn) clearBtn.hidden = !hasQ;
    if (resetBtn) resetBtn.hidden = !(hasQ || state.region >= 0);
  }
  function syncURL() {
    if (!window.history || !history.replaceState) return;
    try {
      var p = new URLSearchParams(location.search);
      if (state.q) p.set('q', state.q); else p.delete('q');
      if (state.region >= 0) p.set('r', String(state.region)); else p.delete('r');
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
    quickEl.appendChild(el('span', 'tf-quicklabel', T.quickLabel));
    (T.quick || []).forEach(function (word) {
      var b = el('button', 'tf-qchip', word);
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
    var all = el('button', 'tf-chip', null);
    all.type = 'button';
    all.setAttribute('data-region', '-1');
    all.appendChild(el('span', null, T.all));
    all.addEventListener('click', function () { state.region = -1; syncRegionChips(); apply(); });
    regionsEl.appendChild(all);
    PROV.forEach(function (name, i) {
      var b = el('button', 'tf-chip', null);
      b.type = 'button';
      b.setAttribute('data-region', String(i));
      b.appendChild(el('span', null, provName(i)));
      b.appendChild(el('span', 'tf-chip-n', fmt(PCOUNT[i])));
      b.addEventListener('click', function () { state.region = i; syncRegionChips(); apply(); });
      regionsEl.appendChild(b);
    });
    syncRegionChips();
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
  if (resetBtn) resetBtn.addEventListener('click', function () {
    if (qInput) qInput.value = '';
    state.q = ''; state.region = -1; syncRegionChips(); apply();
  });
  if (emptyReset) emptyReset.addEventListener('click', function () {
    if (qInput) qInput.value = '';
    state.q = ''; state.region = -1; syncRegionChips(); apply();
  });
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

  /* ---------- init ---------- */
  function init(data) {
    META = data.meta; PROV = data.prov; HOURS = data.hours; HOL = data.hol; ADDR = data.addr; STORES = data.stores;
    BLOBS = new Array(STORES.length);
    PCOUNT = new Array(PROV.length);
    for (var p = 0; p < PCOUNT.length; p++) PCOUNT[p] = 0;
    for (var i = 0; i < STORES.length; i++) {
      var s = STORES[i], a = ADDR[s[9]];
      BLOBS[i] = (s[0] + ' ' + a[0] + ' ' + a[1] + ' ' + a[2]).toLowerCase().replace(/\s+/g, ' ').trim();
      PCOUNT[s[8]]++;
    }
    /* read ?q= and ?r= */
    try {
      var sp = new URLSearchParams(location.search);
      var q0 = sp.get('q');
      var r0 = parseInt(sp.get('r'), 10);
      if (q0) { state.q = q0.trim(); if (qInput) qInput.value = state.q; }
      if (!isNaN(r0) && r0 >= 0 && r0 < PROV.length) state.region = r0;
    } catch (e) { }
    buildQuick();
    buildRegions();
    appReady();
    apply();
  }
  function appReady() {
    APP.classList.add('tf-ready');
  }
  function fail() {
    if (statusEl) { statusEl.textContent = T.loadError; statusEl.classList.add('tf-error'); }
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
