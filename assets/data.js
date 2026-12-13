// Sample data for the mockup (window.DAMECO). Machines are the ones in the company's Drive folder (Round 2, 03/12/2026).
// Specs are samples until the company confirms them; channel clips are from YouTube @ctydameco696.
window.DAMECO = {
  company: {
    name: "Quang Minh Đạt",
    logo: "DAMECO",
    fullName: "Công Ty TNHH Cơ Điện Tử Quang Minh Đạt",
    phone: "0903 843 727",
    phoneRaw: "0903843727",
    email: "congtyquangminhdat@gmail.com",
    hours: "7:30 – 12:00 · 13:00 – 17:00",
    founded: 2020,
    taxCode: "0316103146",
    address: "167 Hương lộ 11, Ấp 27, Xã Bình Chánh, TP. Hồ Chí Minh",
    mapLink: "https://maps.app.goo.gl/BKVVk3R9g1Hog8ACA",
    mapPlace: "CTY TNHH CƠ ĐIỆN TỬ QUANG MINH ĐẠT, Bình Chánh, Hồ Chí Minh", mapFtid: "0x317533bccb4b737f:0x3466a9064d9b3acc",
    youtube: "https://www.youtube.com/@ctydameco696",
    facebook: "https://www.facebook.com/dai.dotrong.54",
  },
  // the parts the company sells; descriptions in the company's words (client C2-22, 05/12). Each has its own page (may.html?id=)
  parts: [
    { id: "truc-phim-in", cat: "phu-tung", name: "Trục phim in", photos: [["p-shaft", 925, 1000]], spec: "Gia công độ chính xác cao",
      long: "Trục phim in có chức năng cố định và giữ ổn định bản in Flexo trên bề mặt trục thông qua lớp băng keo chuyên dụng. Khi máy vận hành, trục quay đồng bộ với hệ thống truyền động, đưa bản in tiếp xúc lần lượt với trục Anilox để nhận mực và truyền hình ảnh lên vật liệu in. Trục được gia công với độ chính xác cao nhằm đảm bảo độ đồng tâm, độ ổn định và độ chính xác trong quá trình in, góp phần nâng cao chất lượng thành phẩm." },
    { id: "dao-gat-muc", cat: "phu-tung", name: "Dao gạt mực", photos: [["p-blade", 1000, 555]], spec: "Loại dày 30 mm và 50 mm",
      long: "Dao gạt mực là bộ phận quan trọng trong hệ thống cấp và định lượng mực, có nhiệm vụ loại bỏ lượng mực dư trên bề mặt trục Anilox, đảm bảo mực chỉ được giữ lại trong các ô chứa mực siêu nhỏ. Thông qua cơ chế tiếp xúc và gạt mực chính xác, dao giúp kiểm soát lượng mực truyền đến bản in, duy trì độ đồng đều màu sắc, hạn chế lem mực và nâng cao chất lượng hình ảnh in. Hiện có loại dày 30 mm và 50 mm tùy vào máy và trục, sẽ được tư vấn trước khi mua." },
    { id: "bang-keo-dan-ban", cat: "phu-tung", name: "Băng keo dán bản phim", photos: [["p-tape", 571, 900]], spec: "Băng keo PET 48 mm × 50 m",
      long: "Băng keo PET 48 mm × 50 m là vật tư chuyên dụng trong công nghệ in Flexo, có chức năng liên kết và cố định bản in lên bề mặt trục dán phim. Với cấu tạo hai mặt keo và lớp nền có độ đàn hồi phù hợp, băng keo giúp giữ bản in ổn định trong quá trình vận hành, hạn chế xê dịch, bong tróc và hỗ trợ phân bổ lực ép đồng đều. Qua đó góp phần đảm bảo độ chính xác, độ sắc nét và chất lượng hình ảnh in." },
  ],
  // FAQ (client C2-14): questions sent to the company 05/12; answers are drafts from what the company has already said
  faq: [
    ["Công ty có chế tạo máy theo mẫu sản phẩm riêng không?", "Có. Quý khách gửi mẫu sản phẩm cần in, số màu và khổ in, kỹ thuật sẽ tư vấn cấu hình máy phù hợp với mẫu in và sản lượng của xưởng."],
    ["Thời gian chế tạo và giao máy mất bao lâu?", "Thời gian tùy theo cấu hình máy (số màu, khổ in, bộ phận đi kèm) và tiến độ sản xuất. Công ty sẽ báo thời gian cụ thể khi tư vấn và báo giá."],
    ["Công ty có giao máy, lắp đặt và hướng dẫn vận hành không?", "Có. Công ty giao máy, lắp đặt tại xưởng của quý khách và hướng dẫn công nhân vận hành."],
    ["Máy được bảo hành như thế nào?", "Công ty hướng dẫn, bảo hành và hỗ trợ kỹ thuật qua điện thoại, Zalo. Thời hạn và phạm vi bảo hành được tư vấn cụ thể theo từng máy."],
    ["Phụ tùng thay thế có sẵn không?", "Máy được chế tạo trong nước nên trục phim in, dao gạt mực (loại 30 mm và 50 mm), băng keo dán bản phim được cung cấp và thay thế nhanh. Nếu cần loại khác, quý khách vui lòng liên hệ qua Zalo."],
    ["Có thể xem máy vận hành trước khi mua không?", "Quý khách có nhu cầu xem máy trực tiếp vui lòng liên hệ trước. Công ty sẽ thông báo và sắp xếp lịch phù hợp tùy theo tiến độ sản xuất và bàn giao thiết bị."],
  ],
  // industry news on other sites (user 06/12): real articles, opened in a new tab; an editable list in WordPress later
  links: [
    { source: "VCCI", date: "21/11/2026", title: "Xuất khẩu bao bì Việt Nam vươn tới 172 thị trường, dư địa còn rất lớn", url: "https://vcci.com.vn/news/xuat-khau-bao-bi-viet-nam-vuon-toi-172-thi-truong-du-dia-con-rat-lon" },
    { source: "Trung tâm WTO và Hội nhập – VCCI", date: "18/09/2026", title: "Bao bì đạt chuẩn, hàng Việt chinh phục thị trường toàn cầu", url: "https://trungtamwto.vn/chuyen-de/33477-bao-bi-dat-chuan-hang-viet-chinh-phuc-thi-truong-toan-cau" },
    { source: "Tạp chí Công Thương", date: "17/09/2026", title: "Ngành in, bao bì tăng tốc đổi mới hướng tới sản xuất xanh", url: "https://tapchicongthuong.vn/nganh-in--bao-bi-tang-toc-doi-moi-huong-toi-san-xuat-xanh-550655.htm" },
    { source: "VCCI", date: "09/09/2026", title: "‘Bệ phóng’ công nghệ giúp doanh nghiệp in ấn, bao bì Việt thoát bẫy gia công giá rẻ", url: "https://vcci.com.vn/en/news/be-phong-cong-nghe-giup-doanh-nghiep-in-an-bao-bi-viet-thoat-bay-gia-cong-gia-re" },
  ],
  posts: [
    { id: "chon-may-in-khan-lanh", body: ["Trước khi đầu tư máy in khăn lạnh, xưởng nên xác định rõ ba điều: sản lượng mỗi ngày, số màu cần in và khổ khăn đang sản xuất.","Với xưởng nhỏ in logo 1 màu đơn giản, máy 1 màu bán tự động là đủ, chi phí đầu tư thấp và dễ vận hành. Khi đơn hàng tăng hoặc khách yêu cầu in logo nhiều màu, máy 2–3 màu tự động giúp in một lần ra thành phẩm, tiết kiệm nhân công.","Nên mang mẫu khăn và file logo đến xưởng để chạy thử trực tiếp trên máy. Đây là cách chắc chắn nhất để biết máy có in đúng màu, đúng tốc độ mong muốn hay không.","Ngoài giá máy, hãy hỏi kỹ về thời gian giao máy, bảo hành, phụ tùng thay thế và việc hướng dẫn công nhân vận hành."], video: "x_SBAmoq2ro", date: "20/11/2026", title: "Cách chọn máy in khăn lạnh phù hợp với sản lượng xưởng", excerpt: "1 màu hay 2 màu, bán tự động hay tự động? Những điều cần biết trước khi đầu tư máy in khăn lạnh." },
    { id: "in-flexo-va-in-truc-dong", body: ["In Flexo dùng bản in bằng nhựa photopolymer, mực được truyền qua trục anilox. Bản in rẻ, làm nhanh, phù hợp đơn hàng vừa và nhỏ, thay mẫu thường xuyên.","In trục đồng (ống đồng) khắc hình lên trục kim loại, cho nét in sắc và bền, phù hợp đơn hàng rất lớn, ít thay mẫu. Chi phí khắc trục cao hơn nhiều so với làm bản Flexo.","Với khăn lạnh, túi nilon, túi bánh mì in logo 1–4 màu, in Flexo thường là lựa chọn kinh tế hơn. Một số dòng máy kết hợp cả Flexo và trục đồng để tận dụng ưu điểm của cả hai.","Nếu chưa chắc nên chọn công nghệ nào, hãy gửi mẫu sản phẩm và sản lượng dự kiến để được tư vấn cụ thể."], video: "HXao0EEIjkw", date: "12/11/2026", title: "In Flexo và in trục đồng: khác nhau thế nào?", excerpt: "So sánh chi phí bản in, chất lượng và sản phẩm phù hợp cho từng công nghệ." },
    { id: "bao-duong-may-in-flexo", body: ["Vệ sinh trục anilox sau mỗi ca in, không để mực khô bám trong các ô lưới.","Kiểm tra và thay dao gạt mực khi lưỡi bị mẻ, tránh vệt sọc trên sản phẩm.","Rửa sạch bản in, cất nơi khô ráo, tránh ánh nắng trực tiếp.","Tra dầu mỡ bạc đạn, bánh răng theo lịch; kiểm tra độ căng dây đai.","Kiểm tra cảm biến bám hình, căng màng và hệ thống sấy trước khi chạy đơn lớn.","Siết lại ốc vít khung máy định kỳ, đặc biệt sau khi di chuyển máy.","Ghi sổ bảo dưỡng để biết lần thay thế phụ tùng gần nhất."], video: "uRwdKGs2Lbc", date: "02/11/2026", title: "Bảo dưỡng máy in Flexo định kỳ: 7 việc nên làm", excerpt: "Vệ sinh trục anilox, thay dao gạt mực, kiểm tra bản in… giúp máy chạy bền và in đẹp." },
  ],
  jobs: [
    { title: "Thợ cơ khí lắp ráp máy", type: "Toàn thời gian", place: "Xưởng Bình Chánh", desc: "Lắp ráp, căn chỉnh máy in Flexo. Ưu tiên biết hàn, tiện, đọc bản vẽ." },
    { title: "Kỹ thuật viên điện – điều khiển", type: "Toàn thời gian", place: "Xưởng Bình Chánh", desc: "Đấu nối tủ điện, cài đặt biến tần, cảm biến bám hình." },
    { title: "Nhân viên kinh doanh máy in", type: "Toàn thời gian", place: "TP.HCM", desc: "Tư vấn khách qua điện thoại, Zalo; đi gặp khách tại xưởng." },
  ],
  // kw: what each group prints, from the client's keyword list (02/12)
  categories: [
    { id: "khan-lanh", name: "Máy in khăn lạnh – khăn ướt", short: "Khăn lạnh / khăn ướt", icon: "wipes", kw: "Khăn lạnh, khăn ướt, khăn khô" },
    { id: "tui-nilon", name: "Máy in túi nilon PE, PP, PVC", short: "Túi nilon PE / PP / PVC", icon: "bag", kw: "Túi nilon PE, PP, PVC" },
    { id: "tui-banh-mi", name: "Máy in túi bánh mì – bao đũa", short: "Túi bánh mì, bao đũa", icon: "baguette", kw: "Túi bánh mì, bao đũa, bao tăm" },
    { id: "mang-ly", name: "Máy in màng ép miệng ly", short: "Màng ép miệng ly", icon: "cup-sealed", kw: "Màng ép miệng ly trà sữa" },
    { id: "giay-vai", name: "Máy in giấy, vải không dệt", short: "Giấy, vải không dệt", icon: "fabric-roll", kw: "Túi giấy, vải không dệt, túi chống ẩm, nhuộm nền giấy" },
  ],
  // Round 2 (client, 03/12): only the machines in the company's Drive folder; old machines without specs are gone.
  // photos: [file, width, height, body centre as % of width] (centre measured so the machine body, not the image, sits in the middle).
  // specs: rows from the company's spec sheet; folder-to-sheet match is "probably" (docs/materials-inventory.md §2), so the page keeps the "thông số mẫu" label.
  // null = not known yet; the page leaves that field out.
  machines: [
    { id: "flexo-1-mau-ban-tu-dong", video: "uRwdKGs2Lbc", name: "Máy in Flexo 1 màu bán tự động", cat: "khan-lanh", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 170, speed: "0–50 m/phút",
      photos: [["m1-btd", 920, 1203, 59.5]], specs: [["Tốc độ tối đa", "50 m/phút"], ["Khổ in tối đa", "170 mm"], ["Kiểu in", "In hình, chữ; không in được dạng tram hoặc nền"]] },
    { id: "flexo-2-mau-ban-tu-dong", video: "uRwdKGs2Lbc", name: "Máy in Flexo 2 màu bán tự động", cat: "khan-lanh", colors: 2, tech: "Flexo", auto: "Bán tự động", width: 170, speed: "0–50 m/phút",
      photos: [["m2-btd-b", 855, 1247, 58.3], ["m2-btd", 1014, 1600, 54.1], ["m2-studio-b", 886, 1400, 54.1]],
      specs: [["Chức năng", "In Flexo 1 màu hoặc 2 màu"], ["Tốc độ tối đa", "50 m/phút"], ["Khổ in tối đa", "170 mm"], ["Kiểu in", "In hình, chữ; không in được dạng tram hoặc nền"]],
      details: {
        mechanism: "Công nhân gá cuộn màng, lắp bản in, pha mực và căn chỉnh vị trí ban đầu. Khi khởi động, hệ thống kéo màng, truyền mực qua trục Anilox và cuộn thu thành phẩm tự động chạy liên tục; thông thường chỉ cần 1 công nhân đứng kiểm tra và thay cuộn.",
        structure: "Khung thép gia công chắc chắn hạn chế rung lắc khi vận hành; cụm trục truyền động kết hợp biến tần điều chỉnh tốc độ từ 0–50 m/phút, giúp in logo và chữ rõ nét trên màng khăn lạnh khổ tối đa 170 mm.",
        audience: "Phù hợp cho xưởng sản xuất khăn lạnh, khăn ướt vừa và nhỏ cần chủ động in logo 1–2 màu theo đơn hàng riêng mà không phụ thuộc gia công ngoài.",
      },
      policy: {
        warranty: "Hướng dẫn, bảo hành và hỗ trợ kỹ thuật trực tiếp qua điện thoại, Zalo trong quá trình vận hành; thời hạn và phạm vi bảo hành được xác nhận cụ thể theo từng hợp đồng chế tạo máy.",
        install: "Công ty giao máy, lắp đặt tận nơi tại xưởng của quý khách và hướng dẫn công nhân vận hành, căn chỉnh cho đến khi chạy ổn định.",
        parts: "Máy được chế tạo trong nước nên trục phim in, dao gạt mực (loại 30 mm và 50 mm), băng keo dán bản phim luôn sẵn sàng cung cấp và thay thế nhanh.",
        partsLink: true,
      } },
    // group not confirmed: the folder name gives no product; khăn lạnh is the company's main line
    { id: "flexo-1-mau-kho-350", name: "Máy in Flexo 1 màu bán tự động khổ 350 mm", cat: "khan-lanh", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 350, speed: null,
      photos: [["m1-350", 985, 1400, 54.5], ["m1-350-front", 998, 1400, 52.6]] },
    { id: "flexo-1-mau-tui-nilon", hidden: true, video: "nG3b7SPdodk", name: "Máy in Flexo 1 màu in túi nilon", cat: "tui-nilon", colors: 1, tech: "Flexo", auto: "Bán tự động", width: null, speed: null,
      photos: [["m1-nilon", 949, 1400, 53.8]] },
    { id: "flexo-1-mau-350-nilon", video: "wSydUGxZWQU", name: "Máy in Flexo 1 màu khổ 350 mm in túi nilon", cat: "tui-nilon", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 350, speed: null,
      photos: [["m1-350-nilon", 1015, 1184, 59.1]] },
    { id: "flexo-2-mau-350-nilon", name: "Máy in Flexo 2 màu khổ 350 mm in túi nilon", cat: "tui-nilon", colors: 2, tech: "Flexo", auto: null, width: 350, speed: null,
      photos: [["m2-350-nilon", 748, 1305, 51.5], ["m2-350-side", 1055, 1128, 53.2]] },
    // the channel clip "Nhuộm nền decal, giấy bằng mực nước" is assumed to show this machine
    { id: "may-nhuom-nen-giay-650", name: "Máy nhuộm nền giấy khổ 650 mm", cat: "giay-vai", colors: null, tech: "Nhuộm nền bằng mực nước", auto: null, width: 650, speed: null, video: "Dz1vb2VGdlU", tag: "Nhuộm nền",
      photos: [["dye-650", 1268, 760, 49.2]] },
  ],
  // channel clips of the machine types the company makes now (the 7 Drive folders: 1–2 colour Flexo for khăn lạnh/ướt and túi nilon,
  // the nhuộm nền machine), checked against the channel feed 07/12/2026. Matched by title only; id = the title names that exact machine.
  // Order: machine-linked clips first, then newest first.
  videos: [ // R3-14 (07/12): one clip per machine type, no repeats of the 2-colour machines
    { video: "wSydUGxZWQU", title: "Máy in Flexo 1 màu khổ 350 mm in túi nilon", cat: "tui-nilon", id: "flexo-1-mau-350-nilon" },
    { video: "uRwdKGs2Lbc", title: "Máy in Flexo 1 màu và 2 màu bán tự động", cat: "khan-lanh", id: "flexo-2-mau-ban-tu-dong" },
    { video: "Dz1vb2VGdlU", title: "Nhuộm nền decal, giấy bằng mực nước", cat: "giay-vai", id: "may-nhuom-nen-giay-650" },
    { video: "Df3gt2rChbw", title: "Máy in Flexo 2 màu in khăn lạnh", cat: "khan-lanh" },
    { video: "fX8Qp_qdNQk", title: "Máy in Flexo 2 màu in màng PE, PP, giấy", cat: "tui-nilon" },
    { video: "x_SBAmoq2ro", title: "Máy in Flexo 1 màu khăn lạnh tự động", cat: "khan-lanh" },
  ],
  // older models, shown only on product groups with no current machine (túi bánh mì, màng ly), as proof of work
  otherVideos: [
    { video: "K6Akm9JhRN0", title: "Máy in túi bánh mì, bao đũa, bao tăm", cat: "tui-banh-mi" },
    { video: "mGqMhAmn2Jo", title: "Máy in màng ép miệng ly trà sữa 1 màu", cat: "mang-ly" },
    { video: "WLXIO_UuB7o", title: "Máy in Flexo 1 màu bám hình tự động", cat: "mang-ly" },
  ],
};
