export default function App() {
  return (
    <div className="min-h-screen bg-surface text-ink font-sans antialiased">
      <header className="border-b border-line bg-surface/90 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-base font-bold tracking-tight text-brand">
            Codestar
          </a>
          <a
            href="#dang-ky"
            className="px-4 py-1.5 rounded-md bg-brand text-white text-xs font-semibold hover:bg-brand-dark"
          >
            Đăng ký
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section className="py-16 md:py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto leading-tight">
            Học Lập trình Web Thực chiến cùng Codestar
          </h1>
          <p className="mt-4 text-sm md:text-base text-muted max-w-2xl mx-auto">
            Lộ trình tinh gọn từ HTML, CSS, Tailwind đến dự án thực tế có mentor hướng dẫn trực tiếp.
          </p>
          <div className="mt-7">
            <a
              href="#dang-ky"
              className="inline-block px-5 py-2.5 rounded-md bg-brand text-white text-xs font-semibold hover:bg-brand-dark"
            >
              Đăng ký tư vấn ngay
            </a>
          </div>
        </section>

        <section id="loi-ich" className="pt-4 pb-16">
          <h2 className="text-lg font-bold text-center mb-8">3 Lợi ích nổi bật</h2>
          <div className="grid md:grid-cols-3 gap-5 text-left">
            <div className="p-6 rounded-xl bg-card border border-line">
              <h3 className="text-sm font-bold mb-2">1. Thực hành 100%</h3>
              <p className="text-xs text-muted leading-relaxed">
                Làm sản phẩm thực tế ngay trong từng buổi học để đưa vào CV.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-line">
              <h3 className="text-sm font-bold mb-2">2. Mentor sửa code 1-1</h3>
              <p className="text-xs text-muted leading-relaxed">
                Review từng Pull Request, rèn tư duy viết code sạch chuẩn doanh nghiệp.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-line">
              <h3 className="text-sm font-bold mb-2">3. Hỗ trợ việc làm</h3>
              <p className="text-xs text-muted leading-relaxed">
                Luyện phỏng vấn kỹ thuật và kết nối doanh nghiệp sau khoá học.
              </p>
            </div>
          </div>
        </section>

        <section id="khoa-hoc" className="py-14 border-t border-line">
          <h2 className="text-xl font-bold mb-6">Lưới khóa học</h2>
          <div className="grid md:grid-cols-3 gap-5">
            <article className="p-6 rounded-xl bg-card border border-line flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-brand">Module 01</span>
                <h3 className="text-base font-bold mt-1 mb-2">Frontend & UI</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">
                  HTML5, CSS3, Tailwind CSS, JavaScript hiện đại và giao diện đáp ứng đa thiết bị.
                </p>
              </div>
              <div className="text-xs text-muted pt-3 border-t border-line">Thời lượng: 6 tuần</div>
            </article>

            <article className="p-6 rounded-xl bg-card border border-line flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-brand">Module 02</span>
                <h3 className="text-base font-bold mt-1 mb-2">Backend & API</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">
                  Thiết kế RESTful API, xác thực người dùng, xử lý bất đồng bộ và tối ưu hiệu năng.
                </p>
              </div>
              <div className="text-xs text-muted pt-3 border-t border-line">Thời lượng: 8 tuần</div>
            </article>

            <article className="p-6 rounded-xl bg-card border border-line flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-brand">Module 03</span>
                <h3 className="text-base font-bold mt-1 mb-2">Database & Deploy</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">
                  Thiết kế cơ sở dữ liệu quan hệ, đánh index, kiểm thử và triển khai hệ thống.
                </p>
              </div>
              <div className="text-xs text-muted pt-3 border-t border-line">Thời lượng: 6 tuần</div>
            </article>
          </div>
        </section>

        <section id="cam-nhan" className="py-14 border-t border-line">
          <h2 className="text-xl font-bold mb-6">Cảm nhận học viên</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <blockquote className="p-6 rounded-xl bg-card border border-line">
              <p className="text-xs text-muted leading-relaxed mb-3">
                "Nhờ làm dự án thực tế ở Codestar mà mình hiểu rõ cách tổ chức mã nguồn và làm việc nhóm."
              </p>
              <footer className="text-xs font-semibold">Nguyễn Minh Khoa - Học viên Full-stack</footer>
            </blockquote>
            <blockquote className="p-6 rounded-xl bg-card border border-line">
              <p className="text-xs text-muted leading-relaxed mb-3">
                "Các buổi sửa code rất chi tiết, chỉ ra đúng điểm cần cải thiện về cấu trúc và truy vấn."
              </p>
              <footer className="text-xs font-semibold">Trần Thu Hà - Học viên Backend</footer>
            </blockquote>
          </div>
        </section>

        <section id="dang-ky" className="py-14 border-t border-line">
          <div className="max-w-lg mx-auto p-6 rounded-xl bg-card border border-line">
            <h2 className="text-xl font-bold mb-1">Đăng ký tư vấn</h2>
            <p className="text-xs text-muted mb-5">
              Để lại thông tin để nhận lộ trình chi tiết và lịch khai giảng.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.currentTarget.reset();
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-xs font-medium mb-1">
                  Họ và tên
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Nhập họ và tên"
                  className="w-full px-3.5 py-2 rounded-md bg-surface border border-line text-xs focus:outline-none focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="ten@example.com"
                  className="w-full px-3.5 py-2 rounded-md bg-surface border border-line text-xs focus:outline-none focus:border-brand"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-md bg-brand text-white text-xs font-semibold hover:bg-brand-dark cursor-pointer"
              >
                Đăng ký tư vấn ngay
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-muted">
          <span>Codestar</span>
          <span>Lập trình Web Thực chiến</span>
        </div>
      </footer>
    </div>
  );
}
