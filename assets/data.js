// Sample data for the mockup (window.DAMECO). Machines are the ones in the company's Drive folder (Round 2, 03/12/2026).
// Specs are samples until the company confirms them; channel clips are from YouTube @ctydameco696.
window.DAMECO = {
  company: {
    name: "Quang Minh Đạt",
    logo: "DAMECO",
    fullName: "Công ty TNHH Cơ điện tử Quang Minh Đạt",
    phone: "0903 843 727",
    phoneRaw: "0903843727",
    email: "congtyquangminhdat@gmail.com",
    hours: "7:30 – 12:00 · 13:00 – 17:00",
    founded: 2020,
    taxCode: "0316103146",
    address: "167 Hương lộ 11, Ấp 27, Xã Bình Chánh, TP. Hồ Chí Minh",
    youtube: "https://www.youtube.com/@ctydameco696",
    facebook: "https://www.facebook.com/dai.dotrong.54",
  },
  // photo = khung hình từ video YouTube của công ty (ảnh thật, tạm dùng tới khi có ảnh chụp phụ tùng riêng)
  // the parts the company sells (client answers, 02/12); "bộ trục lấy mực" has no photo yet
  parts: [
    { icon: "cog", name: "Trục phim in", photo: "assets/img/p-shaft.webp", w: 925, h: 1000, desc: "Trục dán phim (bản in) cho máy in Flexo." },
    { icon: "wrench", name: "Dao gạt mực", photo: "assets/img/p-blade.webp", w: 1000, h: 555, desc: "Bản 30 mm và 50 mm." },
    { icon: "layers", name: "Băng keo dán bản", photo: "assets/img/p-tape.webp", w: 571, h: 900, desc: "Băng keo hai mặt dán bản in lên trục." },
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
    { id: "tui-nilon", name: "Máy in túi nilon PE, PP", short: "Túi nilon PE / PP", icon: "bag", kw: "Túi nilon PE, PP, túi chống ẩm" },
    { id: "tui-banh-mi", name: "Máy in túi bánh mì – bao đũa", short: "Túi bánh mì, bao đũa", icon: "baguette", kw: "Túi bánh mì, bao đũa, bao tăm" },
    { id: "mang-ly", name: "Máy in màng ép miệng ly", short: "Màng ép miệng ly", icon: "cup-sealed", kw: "Màng ép miệng ly trà sữa, màng BOPP, PE, OPP" },
    { id: "giay-vai", name: "Máy in giấy, vải không dệt", short: "Giấy, vải không dệt", icon: "fabric-roll", kw: "Túi giấy, vải không dệt, nhuộm nền giấy" },
  ],
  // Round 2 (client, 03/12): only the machines in the company's Drive folder; old machines without specs are gone.
  // photos: [file, width, height, body centre as % of width] (centre measured so the machine body, not the image, sits in the middle).
  // specs: rows from the company's spec sheet; folder-to-sheet match is "probably" (docs/materials-inventory.md §2), so the page keeps the "thông số mẫu" label.
  // null = not known yet; the page leaves that field out.
  machines: [
    { id: "flexo-1-mau-ban-tu-dong", name: "Máy in Flexo 1 màu bán tự động", cat: "khan-lanh", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 170, speed: "0–50 m/phút",
      photos: [["m1-btd", 920, 1203, 59.5]], specs: [["Điện áp vào", "1 pha 220V"], ["Công suất tối đa", "5 kW"], ["Kích thước (dài × rộng × cao)", "1100 × 1000 × 1800 mm"], ["Tốc độ", "0–50 m/phút"], ["Đường kính cuộn nguyên liệu tối đa", "400 mm"], ["Đường kính cuộn thu tối đa", "400 mm"], ["Bề rộng cuộn nguyên liệu tối đa", "170 mm"], ["Bước in", "150–240 mm"], ["Kiểu in", "In hình, chữ; không in được dạng tram hoặc nền"], ["Trang bị", "Tự động thu cuộn; điều khiển PLC, màn hình cảm ứng HMI"]] },
    { id: "flexo-2-mau-ban-tu-dong", name: "Máy in Flexo 2 màu bán tự động", cat: "khan-lanh", colors: 2, tech: "Flexo", auto: "Bán tự động", width: 170, speed: "0–50 m/phút",
      photos: [["m2-btd-b", 855, 1247, 58.3], ["m2-btd", 1014, 1600, 54.1], ["m2-studio-b", 886, 1400, 54.1]], specs: [["Chức năng", "In Flexo 1 màu hoặc 2 màu"], ["Điện áp vào", "1 pha 220V"], ["Công suất tối đa", "7 kW"], ["Kích thước (dài × rộng × cao)", "1300 × 1100 × 1900 mm"], ["Tốc độ", "0–50 m/phút"], ["Đường kính cuộn nguyên liệu tối đa", "400 mm"], ["Đường kính cuộn thu tối đa", "400 mm"], ["Bề rộng cuộn nguyên liệu tối đa", "170 mm"], ["Bước in", "150–240 mm"], ["Độ sai lệch chồng màu", "±1,2 mm"], ["Kiểu in", "In hình, chữ; không in được dạng tram hoặc nền"], ["Trang bị", "Tự động thu cuộn giảm phế; điều khiển PLC, màn hình cảm ứng HMI"]] },
    // group not confirmed: the folder name gives no product; khăn lạnh is the company's main line
    { id: "flexo-1-mau-kho-350", name: "Máy in Flexo 1 màu bán tự động khổ 350 mm", cat: "khan-lanh", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 350, speed: null,
      photos: [["m1-350", 985, 1400, 54.5], ["m1-350-front", 998, 1400, 52.6]] },
    { id: "flexo-1-mau-tui-nilon", name: "Máy in Flexo 1 màu in túi nilon", cat: "tui-nilon", colors: 1, tech: "Flexo", auto: "Bán tự động", width: null, speed: null,
      photos: [["m1-nilon", 949, 1400, 53.8]] },
    { id: "flexo-1-mau-350-nilon", name: "Máy in Flexo 1 màu khổ 350 mm in túi nilon", cat: "tui-nilon", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 350, speed: null,
      photos: [["m1-350-nilon", 1015, 1184, 59.1]] },
    { id: "flexo-2-mau-350-nilon", name: "Máy in Flexo 2 màu khổ 350 mm in túi nilon", cat: "tui-nilon", colors: 2, tech: "Flexo", auto: null, width: 350, speed: null,
      photos: [["m2-350-nilon", 748, 1305, 51.5], ["m2-350-side", 1055, 1128, 53.2]] },
    // the channel clip "Nhuộm nền decal, giấy bằng mực nước" is assumed to show this machine
    { id: "may-nhuom-nen-giay-650", name: "Máy nhuộm nền giấy khổ 650 mm", cat: "giay-vai", colors: null, tech: "Nhuộm nền bằng mực nước", auto: null, width: 650, speed: null, video: "Dz1vb2VGdlU", tag: "Nhuộm nền",
      photos: [["dye-650", 1268, 760, 49.2]] },
  ],
  // clips on the company's YouTube channel, tagged by group (the machines in them are older models)
  videos: [
    { video: "__wu6QOo7-w", title: "Máy in khăn lạnh 3 màu", cat: "khan-lanh" },
    { video: "WWNcTV877OE", title: "Máy in khăn ướt 2 màu 2025", cat: "khan-lanh" },
    { video: "siLbgOfpt1I", title: "Máy in khăn ướt siêu gọn", cat: "khan-lanh" },
    { video: "x_SBAmoq2ro", title: "Máy in Flexo 1 màu khăn lạnh tự động", cat: "khan-lanh" },
    { video: "PXKbq3YgRm8", title: "Máy in Flexo + trục đồng khăn lạnh (2 trong 1)", cat: "khan-lanh" },
    { video: "HXao0EEIjkw", title: "Máy in Flexo 2 màu kết hợp trục đồng (5 chức năng)", cat: "khan-lanh" },
    { video: "P2dr-ehfIIQ", title: "Máy in Flexo 1 màu túi nilon khổ 800mm", cat: "tui-nilon" },
    { video: "-m8XE3yv6IE", title: "Máy in Flexo túi PE, PP 2 màu khổ 500mm", cat: "tui-nilon" },
    { video: "OroVUAWEVgw", title: "Máy in Flexo túi nilon in lật mặt", cat: "tui-nilon" },
    { video: "g6PSZqQLUqA", title: "Máy in Flexo 3 màu khổ 400×700", cat: "tui-nilon" },
    { video: "K6Akm9JhRN0", title: "Máy in túi bánh mì, bao đũa, bao tăm", cat: "tui-banh-mi" },
    { video: "mGqMhAmn2Jo", title: "Máy in màng ép miệng ly trà sữa 1 màu", cat: "mang-ly" },
    { video: "WLXIO_UuB7o", title: "Máy in Flexo 1 màu bám hình tự động", cat: "mang-ly" },
    { video: "fXVvqJlfAjE", title: "Máy in Flexo 4 màu", cat: "giay-vai" },
    { video: "tFnQgWaKpas", title: "Máy in Flexo 2 màu khổ 400mm", cat: "giay-vai" },
    { video: "uRwdKGs2Lbc", title: "Máy in Flexo 1 màu và 2 màu bán tự động", cat: "giay-vai" },
  ],
  extraVideos: [
    { video: "s5TPIlN188I", title: "Bộ đôi máy in Flexo khăn ướt xuất sang thị trường Trung Quốc" },
    { video: "VXmNPtMBR2k", title: "Máy in Flexo túi PE, PP, giấy mới nhất 2024" },
    { video: "PcAxmCDHRiQ", title: "Máy in Flexo 2 màu: in khăn lạnh, giấy, vải, túi nilon" },
    { video: "Dz1vb2VGdlU", title: "Nhuộm nền decal, giấy bằng mực nước trên máy in Flexo" },
  ],
};
