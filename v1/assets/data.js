// Dữ liệu mẫu cho mockup. Tên máy + video lấy từ kênh YouTube @ctydameco696.
// Thông số kỹ thuật là GIẢ ĐỊNH để minh họa bố cục — cần công ty cung cấp số liệu thật.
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
    { icon: "cog", name: "Trục phim in", photo: "../v1/assets/img/p-shaft.webp", w: 925, h: 1000, desc: "Trục dán phim (bản in) cho máy in Flexo." },
    { icon: "wrench", name: "Dao gạt mực", photo: "../v1/assets/img/p-blade.webp", w: 1000, h: 555, desc: "Bản 30 mm và 50 mm." },
    { icon: "layers", name: "Băng keo dán bản", photo: "../v1/assets/img/p-tape.webp", w: 571, h: 900, desc: "Băng keo hai mặt dán bản in lên trục." },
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
  categories: [
    { id: "khan-lanh", name: "Máy in khăn lạnh – khăn ướt", short: "Khăn lạnh / khăn ướt" },
    { id: "tui-nilon", name: "Máy in túi nilon PE, PP", short: "Túi nilon PE / PP" },
    { id: "tui-banh-mi", name: "Máy in túi bánh mì – bao đũa", short: "Túi bánh mì, bao đũa" },
    { id: "mang-ly", name: "Máy in màng ép miệng ly", short: "Màng ép miệng ly" },
    { id: "giay-vai", name: "Máy in giấy, vải không dệt", short: "Giấy, vải không dệt" },
  ],
  machines: [
    { id: "khan-lanh-3-mau", name: "Máy in khăn lạnh 3 màu", cat: "khan-lanh", colors: 3, tech: "Flexo", auto: "Tự động", width: 300, speed: "40–60 m/phút", video: "__wu6QOo7-w", tag: "Hiện đại nhất" },
    { id: "khan-uot-2-mau-2025", name: "Máy in khăn ướt 2 màu 2025", cat: "khan-lanh", colors: 2, tech: "Flexo", auto: "Tự động", width: 300, speed: "40–60 m/phút", video: "WWNcTV877OE", tag: "Mới 2025" },
    { id: "khan-uot-sieu-gon", name: "Máy in khăn ướt siêu gọn", cat: "khan-lanh", colors: 1, tech: "Flexo", auto: "Bán tự động", width: 250, speed: "20–30 m/phút", video: "siLbgOfpt1I", tag: "Giá rẻ" },
    { id: "khan-lanh-1-mau-tu-dong", name: "Máy in Flexo 1 màu khăn lạnh tự động", cat: "khan-lanh", colors: 1, tech: "Flexo", auto: "Tự động", width: 300, speed: "30–50 m/phút", video: "x_SBAmoq2ro" },
    { id: "flexo-truc-dong-2in1", name: "Máy in Flexo + trục đồng khăn lạnh (2 trong 1)", cat: "khan-lanh", colors: 1, tech: "Flexo + trục đồng", auto: "Tự động", width: 300, speed: "30–50 m/phút", video: "PXKbq3YgRm8", tag: "2 trong 1" },
    { id: "flexo-2-mau-truc-dong-5cn", name: "Máy in Flexo 2 màu kết hợp trục đồng (5 chức năng)", cat: "khan-lanh", colors: 3, tech: "Flexo + trục đồng", auto: "Tự động", width: 350, speed: "40–60 m/phút", video: "HXao0EEIjkw", tag: "5 chức năng" },
    { id: "tui-nilon-800", name: "Máy in Flexo 1 màu túi nilon khổ 800mm", cat: "tui-nilon", colors: 1, tech: "Flexo", auto: "Tự động", width: 800, speed: "30–50 m/phút", video: "P2dr-ehfIIQ", tag: "Khổ lớn" },
    { id: "tui-pe-pp-2-mau-500", name: "Máy in Flexo túi PE, PP 2 màu khổ 500mm", cat: "tui-nilon", colors: 2, tech: "Flexo", auto: "Tự động", width: 500, speed: "30–50 m/phút", video: "-m8XE3yv6IE" },
    { id: "tui-nilon-lat-mat", name: "Máy in Flexo túi nilon in lật mặt", cat: "tui-nilon", colors: 2, tech: "Flexo", auto: "Tự động", width: 500, speed: "30–50 m/phút", video: "OroVUAWEVgw", tag: "In 2 mặt" },
    { id: "flexo-3-mau-400x700", name: "Máy in Flexo 3 màu khổ 400×700", cat: "tui-nilon", colors: 3, tech: "Flexo", auto: "Tự động", width: 400, speed: "30–50 m/phút", video: "g6PSZqQLUqA" },
    { id: "tui-banh-mi-bao-dua", name: "Máy in túi bánh mì, bao đũa, bao tăm", cat: "tui-banh-mi", colors: 2, tech: "Flexo", auto: "Tự động", width: 300, speed: "30–50 m/phút", video: "K6Akm9JhRN0", tag: "Bán chạy" },
    { id: "mang-ep-mieng-ly", name: "Máy in màng ép miệng ly trà sữa 1 màu", cat: "mang-ly", colors: 1, tech: "Flexo", auto: "Tự động", width: 250, speed: "20–40 m/phút", video: "mGqMhAmn2Jo" },
    { id: "bam-hinh-tu-dong", name: "Máy in Flexo 1 màu bám hình tự động", cat: "mang-ly", colors: 1, tech: "Flexo", auto: "Bám hình tự động", width: 300, speed: "30–50 m/phút", video: "WLXIO_UuB7o", tag: "Bám hình" },
    { id: "flexo-4-mau", name: "Máy in Flexo 4 màu", cat: "giay-vai", colors: 4, tech: "Flexo", auto: "Tự động", width: 600, speed: "40–60 m/phút", video: "fXVvqJlfAjE", tag: "4 màu" },
    { id: "flexo-2-mau-400", name: "Máy in Flexo 2 màu khổ 400mm", cat: "giay-vai", colors: 2, tech: "Flexo", auto: "Tự động", width: 400, speed: "30–50 m/phút", video: "tFnQgWaKpas" },
    { id: "flexo-1-2-mau-ban-tu-dong", name: "Máy in Flexo 1 màu và 2 màu bán tự động", cat: "giay-vai", colors: 2, tech: "Flexo", auto: "Bán tự động", width: 300, speed: "20–30 m/phút", video: "uRwdKGs2Lbc" },
  ],
  extraVideos: [
    { video: "s5TPIlN188I", title: "Bộ đôi máy in Flexo khăn ướt xuất sang thị trường Trung Quốc" },
    { video: "VXmNPtMBR2k", title: "Máy in Flexo túi PE, PP, giấy mới nhất 2024" },
    { video: "PcAxmCDHRiQ", title: "Máy in Flexo 2 màu: in khăn lạnh, giấy, vải, túi nilon" },
    { video: "Dz1vb2VGdlU", title: "Nhuộm nền decal, giấy bằng mực nước trên máy in Flexo" },
  ],
};
