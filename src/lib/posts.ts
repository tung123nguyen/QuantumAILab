export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; text: string }
  | { type: "code"; lang?: string; code: string };

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string; // category slug
  date: string; // ISO yyyy-mm-dd
  readingMinutes: number;
  author: { name: string; role: string };
  tags: string[];
  featured?: boolean;
  content: Block[];
};

export const categories: Category[] = [
  {
    slug: "quantum-algorithms",
    name: "Quantum Algorithms",
    description:
      "Thuật toán lượng tử nền tảng: tìm kiếm, tối ưu hóa, phân tích thừa số và biến đổi Fourier.",
  },
  {
    slug: "quantum-machine-learning",
    name: "Quantum Machine Learning",
    description:
      "Học máy lượng tử: mạch biến phân, quantum kernel, huấn luyện và các thách thức gradient.",
  },
];

export const posts: Post[] = [
  {
    slug: "thuat-toan-grover",
    title: "Thuật toán Grover: tăng tốc tìm kiếm bằng khuếch đại biên độ",
    excerpt:
      "Vì sao Grover chỉ cần khoảng √N bước để tìm phần tử trong tập N phần tử, và khi nào lợi thế bậc hai này thực sự có ý nghĩa.",
    category: "quantum-algorithms",
    date: "2026-06-18",
    readingMinutes: 7,
    author: { name: "Nguyễn Minh Quân", role: "Nghiên cứu viên thuật toán" },
    tags: ["Grover", "Amplitude Amplification", "Search"],
    featured: true,
    content: [
      {
        type: "p",
        text: "Thuật toán Grover là một trong những kết quả đẹp nhất của điện toán lượng tử: nó cho phép tìm một phần tử thỏa điều kiện trong tập không có cấu trúc gồm N phần tử chỉ với khoảng √N lần truy vấn, thay vì N/2 như máy tính cổ điển.",
      },
      { type: "h2", text: "Bài toán tìm kiếm phi cấu trúc" },
      {
        type: "p",
        text: "Hãy tưởng tượng một hàm oracle f(x) trả về 1 đúng tại một (hoặc một vài) giá trị x* và trả về 0 ở mọi nơi khác. Cổ điển, ta không có cách nào tốt hơn việc thử lần lượt — trung bình mất N/2 lần gọi. Grover thay đổi điều đó một cách căn bản.",
      },
      { type: "h2", text: "Khuếch đại biên độ" },
      {
        type: "p",
        text: "Ý tưởng cốt lõi là biểu diễn toàn bộ N khả năng dưới dạng chồng chập đều, rồi lặp lại hai phép biến đổi để dồn biên độ xác suất về phía lời giải:",
      },
      {
        type: "ol",
        items: [
          "Oracle: đảo dấu biên độ của trạng thái lời giải |x*⟩.",
          "Diffusion: phản xạ toàn bộ trạng thái quanh giá trị trung bình, làm biên độ lời giải lớn dần.",
        ],
      },
      {
        type: "p",
        text: "Mỗi vòng lặp xoay vector trạng thái một góc nhỏ về phía lời giải. Sau khoảng (π/4)·√N vòng, xác suất đo được lời giải tiến gần tới 1.",
      },
      {
        type: "callout",
        text: "Lưu ý: lặp quá số vòng tối ưu sẽ làm xác suất GIẢM trở lại. Grover không phải 'càng nhiều càng tốt' — số vòng cần được tính chính xác theo N.",
      },
      { type: "h2", text: "Khi nào Grover thực sự hữu ích?" },
      {
        type: "p",
        text: "Lợi thế bậc hai rất giá trị cho các bài toán brute-force lớn: dò khóa đối xứng, kiểm thử SAT, hay làm khối xây dựng cho các thuật toán phức tạp hơn. Tuy nhiên, chi phí gọi oracle và yêu cầu về độ kết hợp của qubit khiến lợi thế thực tế chỉ xuất hiện ở quy mô đủ lớn và phần cứng đủ tốt.",
      },
      {
        type: "quote",
        text: "Grover không phá vỡ mật mã đối xứng — nó chỉ buộc ta tăng gấp đôi độ dài khóa. AES-256 vẫn an toàn trong kỷ nguyên lượng tử.",
      },
    ],
  },
  {
    slug: "qaoa-toi-uu-to-hop",
    title: "QAOA: tối ưu tổ hợp trên phần cứng lượng tử nhiễu",
    excerpt:
      "Quantum Approximate Optimization Algorithm kết hợp mạch lượng tử nông với bộ tối ưu cổ điển để tấn công các bài toán NP-khó như Max-Cut.",
    category: "quantum-algorithms",
    date: "2026-05-30",
    readingMinutes: 8,
    author: { name: "Trần Hải Đăng", role: "Kỹ sư lượng tử" },
    tags: ["QAOA", "Optimization", "Max-Cut", "Hybrid"],
    content: [
      {
        type: "p",
        text: "QAOA là một thuật toán lai (hybrid) được thiết kế cho kỷ nguyên NISQ — phần cứng lượng tử quy mô trung bình còn nhiều nhiễu. Thay vì đòi hỏi mạch sâu, nó dùng một mạch nông có tham số và để bộ tối ưu cổ điển điều chỉnh các tham số đó.",
      },
      { type: "h2", text: "Cấu trúc của QAOA" },
      {
        type: "p",
        text: "Bài toán tối ưu được mã hóa thành một Hamiltonian chi phí H_C, sao cho trạng thái cơ bản của nó tương ứng với lời giải tối ưu. QAOA xen kẽ hai toán tử:",
      },
      {
        type: "ul",
        items: [
          "Toán tử chi phí e^(-iγH_C): gắn pha tỉ lệ với giá trị mục tiêu.",
          "Toán tử trộn e^(-iβH_B): tạo giao thoa giữa các cấu hình.",
          "Lặp p lớp (γ, β) — p càng lớn, lời giải càng gần tối ưu.",
        ],
      },
      { type: "h2", text: "Vòng lặp lai cổ điển – lượng tử" },
      {
        type: "ol",
        items: [
          "Chạy mạch với bộ tham số (γ, β) hiện tại và đo kỳ vọng ⟨H_C⟩.",
          "Bộ tối ưu cổ điển (COBYLA, SPSA, gradient...) đề xuất tham số mới.",
          "Lặp lại đến khi hội tụ, rồi lấy mẫu để thu được lời giải tốt nhất.",
        ],
      },
      {
        type: "callout",
        text: "QAOA đặc biệt phù hợp Max-Cut, MaxSAT và các bài toán QUBO — những bài toán dễ ánh xạ sang Hamiltonian Ising.",
      },
      { type: "h2", text: "Thách thức thực tế" },
      {
        type: "p",
        text: "Hiệu năng QAOA nhạy cảm với chất lượng bộ tối ưu cổ điển và mức nhiễu phần cứng. Khởi tạo tham số tốt, kỹ thuật giảm nhiễu (error mitigation) và lựa chọn p hợp lý là những yếu tố quyết định lợi thế thực tế.",
      },
    ],
  },
  {
    slug: "bien-doi-fourier-luong-tu-shor",
    title: "Biến đổi Fourier lượng tử và sức mạnh của thuật toán Shor",
    excerpt:
      "Cách QFT khai thác tính chu kỳ để phân tích thừa số nhanh theo đa thức — mối đe dọa với RSA và động lực cho mật mã hậu lượng tử.",
    category: "quantum-algorithms",
    date: "2026-05-12",
    readingMinutes: 9,
    author: { name: "Lê Thu Hà", role: "Nhà mật mã học" },
    tags: ["Shor", "QFT", "Factoring", "Cryptography"],
    content: [
      {
        type: "p",
        text: "Thuật toán Shor (1994) là khoảnh khắc khiến cả thế giới chú ý đến điện toán lượng tử: nó phân tích một số nguyên thành thừa số nguyên tố trong thời gian đa thức, đe dọa trực tiếp các hệ mật khóa công khai như RSA.",
      },
      { type: "h2", text: "Từ phân tích thừa số đến tìm chu kỳ" },
      {
        type: "p",
        text: "Shor quy bài toán phân tích thừa số về bài toán tìm chu kỳ của hàm f(x) = a^x mod N. Tìm được chu kỳ r, ta có thể suy ra các thừa số của N bằng các bước cổ điển đơn giản.",
      },
      { type: "h2", text: "QFT — trái tim của thuật toán" },
      {
        type: "p",
        text: "Biến đổi Fourier lượng tử (QFT) trích xuất thông tin chu kỳ ẩn trong chồng chập trạng thái. Điều kỳ diệu là QFT trên n qubit chỉ cần O(n²) cổng — nhanh theo cấp số nhân so với FFT cổ điển trên 2^n biên độ.",
      },
      {
        type: "quote",
        text: "Lượng tử không tính nhanh hơn bằng cách thử mọi khả năng — nó dùng giao thoa để triệt tiêu đáp án sai và khuếch đại đáp án đúng.",
      },
      { type: "h2", text: "Hệ quả: mật mã hậu lượng tử" },
      {
        type: "p",
        text: "Vì Shor đe dọa RSA và ECC, cộng đồng đang chuyển sang các thuật toán kháng lượng tử dựa trên lưới (lattice) như Kyber và Dilithium đã được NIST chuẩn hóa. Đây là lý do 'di trú mật mã' trở thành ưu tiên ngay từ bây giờ, dù máy lượng tử đủ lớn vẫn chưa xuất hiện.",
      },
    ],
  },
  {
    slug: "mang-luong-tu-bien-phan-vqc",
    title: "Mạng lượng tử biến phân (VQC): kiến trúc và cách huấn luyện",
    excerpt:
      "Variational Quantum Circuit là 'mạng nơ-ron' của thế giới lượng tử: mã hóa dữ liệu, ansatz có tham số và huấn luyện bằng gradient.",
    category: "quantum-machine-learning",
    date: "2026-06-22",
    readingMinutes: 8,
    author: { name: "Phạm Anh Khoa", role: "Nghiên cứu viên QML" },
    tags: ["VQC", "Variational", "Ansatz", "Training"],
    featured: true,
    content: [
      {
        type: "p",
        text: "Variational Quantum Circuit (VQC) là khối xây dựng trung tâm của học máy lượng tử hiện đại. Về bản chất, nó là một mạch lượng tử có tham số θ, đóng vai trò tương tự trọng số trong mạng nơ-ron cổ điển.",
      },
      { type: "h2", text: "Ba thành phần của một VQC" },
      {
        type: "ul",
        items: [
          "Feature map: mã hóa dữ liệu cổ điển x vào trạng thái lượng tử |φ(x)⟩.",
          "Ansatz: lớp cổng có tham số U(θ) tạo ra không gian giả thuyết.",
          "Đo lường: ánh xạ trạng thái cuối về đầu ra cổ điển để tính mất mát.",
        ],
      },
      { type: "h2", text: "Huấn luyện bằng parameter-shift" },
      {
        type: "p",
        text: "Điểm tinh tế là tính gradient của mạch lượng tử. Quy tắc parameter-shift cho phép tính đạo hàm chính xác bằng cách chạy mạch tại θ ± π/2 — không cần xấp xỉ sai phân hữu hạn:",
      },
      {
        type: "code",
        lang: "python",
        code: "import pennylane as qml\nfrom pennylane import numpy as np\n\ndev = qml.device(\"default.qubit\", wires=2)\n\n@qml.qnode(dev)\ndef circuit(x, theta):\n    # Feature map\n    qml.AngleEmbedding(x, wires=[0, 1])\n    # Ansatz có tham số\n    qml.StronglyEntanglingLayers(theta, wires=[0, 1])\n    return qml.expval(qml.PauliZ(0))\n\nopt = qml.AdamOptimizer(stepsize=0.05)\ntheta = np.random.randn(3, 2, 3, requires_grad=True)\n\nfor epoch in range(100):\n    theta = opt.step(lambda t: cost(circuit, t), theta)",
      },
      {
        type: "callout",
        text: "Feature map quyết định khả năng phân tách dữ liệu. Một feature map khó mô phỏng cổ điển là điều kiện cần (nhưng chưa đủ) để có lợi thế lượng tử.",
      },
      { type: "h2", text: "Khi nào nên dùng VQC?" },
      {
        type: "p",
        text: "VQC tỏ ra hứa hẹn với dữ liệu có cấu trúc lượng tử tự nhiên (hóa học, vật liệu) hoặc khi feature map tạo ra không gian đặc trưng giàu mà mô hình cổ điển khó tái tạo. Với dữ liệu bảng thông thường, mô hình cổ điển vẫn thường thắng — hãy đo đạc, đừng tin lời quảng cáo.",
      },
    ],
  },
  {
    slug: "quantum-kernel-khong-gian-hilbert",
    title: "Quantum kernel: học máy trong không gian Hilbert lớn vô hạn",
    excerpt:
      "Thay vì huấn luyện mạch sâu, quantum kernel chỉ dùng máy lượng tử để đo độ tương đồng giữa các điểm dữ liệu, rồi để SVM cổ điển lo phần còn lại.",
    category: "quantum-machine-learning",
    date: "2026-06-05",
    readingMinutes: 7,
    author: { name: "Đỗ Phương Linh", role: "Nhà khoa học dữ liệu" },
    tags: ["Quantum Kernel", "SVM", "Feature Map"],
    content: [
      {
        type: "p",
        text: "Phương pháp quantum kernel đảo ngược tư duy: thay vì tối ưu một mạch lớn, ta dùng máy lượng tử như một 'thước đo độ tương đồng' và giao việc phân loại cho thuật toán cổ điển đã được hiểu rõ như SVM.",
      },
      { type: "h2", text: "Kernel là gì?" },
      {
        type: "p",
        text: "Kernel K(x, x') đo mức độ giống nhau giữa hai điểm dữ liệu trong một không gian đặc trưng. Quantum kernel định nghĩa độ tương đồng đó là bình phương độ phủ giữa hai trạng thái lượng tử mã hóa dữ liệu: K(x, x') = |⟨φ(x)|φ(x')⟩|².",
      },
      { type: "h2", text: "Quy trình hai bước" },
      {
        type: "ol",
        items: [
          "Dùng máy lượng tử ước lượng ma trận kernel cho mọi cặp điểm trong tập huấn luyện.",
          "Đưa ma trận kernel vào SVM cổ điển để tìm siêu phẳng phân tách tối ưu.",
        ],
      },
      {
        type: "callout",
        text: "Ưu điểm: bài toán tối ưu của SVM là lồi — không có barren plateau như khi huấn luyện VQC trực tiếp.",
      },
      { type: "h2", text: "Lợi thế và giới hạn" },
      {
        type: "p",
        text: "Lợi thế lượng tử chỉ xuất hiện khi feature map tạo ra một kernel mà máy cổ điển không thể ước lượng hiệu quả. Nếu kernel đó vẫn mô phỏng được cổ điển, ta không thu được gì. Thiết kế feature map vì thế là nghệ thuật cốt lõi của quantum kernel.",
      },
    ],
  },
  {
    slug: "barren-plateau-thach-thuc-gradient",
    title: "Barren plateau: thách thức gradient lớn nhất của QNN",
    excerpt:
      "Khi số qubit tăng, gradient của nhiều mạch biến phân triệt tiêu theo cấp số nhân — khiến việc huấn luyện gần như bất khả thi. Vì sao và cách khắc phục?",
    category: "quantum-machine-learning",
    date: "2026-05-20",
    readingMinutes: 9,
    author: { name: "Phạm Anh Khoa", role: "Nghiên cứu viên QML" },
    tags: ["Barren Plateau", "Gradient", "Trainability"],
    content: [
      {
        type: "p",
        text: "Barren plateau là hiện tượng 'cao nguyên cằn cỗi': bề mặt hàm mất mát trở nên phẳng lì đến mức gradient gần như bằng 0 ở khắp nơi, khiến bộ tối ưu không biết đi về hướng nào.",
      },
      { type: "h2", text: "Vì sao gradient biến mất?" },
      {
        type: "p",
        text: "Với các ansatz ngẫu nhiên đủ sâu, phương sai của gradient giảm theo cấp số nhân với số qubit. Trên không gian Hilbert khổng lồ, một mạch khởi tạo ngẫu nhiên gần như luôn rơi vào vùng phẳng — và càng nhiều qubit, vùng phẳng càng áp đảo.",
      },
      {
        type: "quote",
        text: "Nghịch lý của QML: chính sự rộng lớn của không gian Hilbert vừa là sức mạnh, vừa là nguyên nhân khiến mô hình khó huấn luyện.",
      },
      { type: "h2", text: "Các chiến lược khắc phục" },
      {
        type: "ul",
        items: [
          "Khởi tạo thông minh: bắt đầu gần đồng nhất (identity) để giữ gradient đủ lớn lúc đầu.",
          "Ansatz có cấu trúc: dùng kiến trúc phù hợp bài toán thay vì mạch ngẫu nhiên.",
          "Hàm mất mát cục bộ: đo trên ít qubit thay vì toàn cục để giảm phẳng hóa.",
          "Huấn luyện theo lớp (layerwise): mở rộng dần độ sâu mạch.",
        ],
      },
      {
        type: "callout",
        text: "Quantum kernel và một số phương pháp dựa trên cấu trúc tránh được barren plateau — đây là lý do chúng vẫn rất được quan tâm.",
      },
      { type: "h2", text: "Hướng nghiên cứu hiện nay" },
      {
        type: "p",
        text: "Hiểu rõ điều kiện sinh ra barren plateau giúp cộng đồng thiết kế các mô hình 'có thể huấn luyện được' ngay từ đầu. Đây là một trong những hướng nghiên cứu sôi động nhất của QML và là trọng tâm tại Quantum AI Lab.",
      },
    ],
  },
];

export function getAllPosts(): Post[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return getAllPosts().filter((p) => p.category === categorySlug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getRelatedPosts(post: Post, limit = 2): Post[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
