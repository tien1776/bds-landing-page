import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Facebook,
  Headphones,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Phone,
  Search,
  X,
  Youtube,
} from 'lucide-react';

const photo = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

const properties = [
  {
    id: 1,
    code: 'BT-01',
    name: 'Biệt thự Vinhomes Riverside',
    location: 'Long Biên, Hà Nội',
    type: 'Biệt thự',
    city: 'Hà Nội',
    price: 18.5,
    priceLabel: '18,5 tỷ',
    beds: 5,
    baths: 4,
    area: '320 m²',
    image: photo('photo-1613490493576-7fde63acd811'),
  },
  {
    id: 2,
    code: 'CN-02',
    name: 'Căn hộ The Metropole',
    location: 'Quận 1, TP. Hồ Chí Minh',
    type: 'Căn hộ',
    city: 'TP. Hồ Chí Minh',
    price: 6.2,
    priceLabel: '6,2 tỷ',
    beds: 3,
    baths: 2,
    area: '98 m²',
    image: photo('photo-1600607687939-ce8a6c25118c'),
  },
  {
    id: 3,
    code: 'NH-03',
    name: 'Nhà phố Vinhomes Central Park',
    location: 'Bình Thạnh, TP. Hồ Chí Minh',
    type: 'Nhà phố',
    city: 'TP. Hồ Chí Minh',
    price: 9.8,
    priceLabel: '9,8 tỷ',
    beds: 4,
    baths: 3,
    area: '145 m²',
    image: photo('photo-1600596542815-ffad4c1539a9'),
  },
  {
    id: 4,
    code: 'BT-04',
    name: 'Biệt thự biển Phạm Văn Đồng',
    location: 'Ngũ Hành Sơn, Đà Nẵng',
    type: 'Biệt thự',
    city: 'Đà Nẵng',
    price: 12.5,
    priceLabel: '12,5 tỷ',
    beds: 4,
    baths: 3,
    area: '260 m²',
    image: photo('photo-1613977257363-707ba9348227'),
  },
  {
    id: 5,
    code: 'CN-05',
    name: 'Căn hộ Kim Ma Green',
    location: 'Ba Đình, Hà Nội',
    type: 'Căn hộ',
    city: 'Hà Nội',
    price: 4.5,
    priceLabel: '4,5 tỷ',
    beds: 2,
    baths: 2,
    area: '76 m²',
    image: photo('photo-1600566753086-00f18fb6b3ea'),
  },
  {
    id: 6,
    code: 'DN-06',
    name: 'Đất nền trung tâm Thủ Thiêm',
    location: 'Quận 2, TP. Hồ Chí Minh',
    type: 'Đất nền',
    city: 'TP. Hồ Chí Minh',
    price: 7.5,
    priceLabel: '7,5 tỷ',
    beds: 0,
    baths: 0,
    area: '210 m²',
    image: photo('photo-1570129477492-45c003edd2be'),
  },
];

const checks = [
  {
    number: '01',
    title: 'Đọc giấy tờ trước khi đăng',
    desc: 'Đối chiếu sổ và thông tin quy hoạch của từng căn.',
  },
  {
    number: '02',
    title: 'Xem nhà cùng chủ sở hữu',
    desc: 'Đo diện tích thực tế và ghi lại hiện trạng.',
  },
  {
    number: '03',
    title: 'Báo giá rõ ràng',
    desc: 'Giá cuối cùng kèm các khoản bạn cần chuẩn bị.',
  },
  {
    number: '04',
    title: 'Hỗ trợ đến lúc ký hợp đồng',
    desc: 'Giải thích từng điều khoản trước khi bạn ký.',
  },
];

const services = [
  {
    number: '01',
    title: 'Mua bán',
    desc: 'Tìm căn phù hợp, xem thực tế và hoàn tất hợp đồng.',
  },
  {
    number: '02',
    title: 'Cho thuê',
    desc: 'Kết nối chủ nhà với người thuê và theo dõi hợp đồng.',
  },
  {
    number: '03',
    title: 'Tư vấn đầu tư',
    desc: 'So sánh vị trí, giá và khả năng khai thác của từng căn.',
  },
];

const testimonials = [
  {
    quote:
      'Từ lúc gọi đến khi nhận chìa khóa là ba tuần. Chị tư vấn kỹ, hỗ trợ giấy tờ chu đáo nên tôi không phải tự lo nhiều.',
    name: 'Nguyễn Thu Hà',
    role: 'Mua căn hộ',
    city: 'Hà Nội',
    avatar: photo('photo-1494790108377-be9c29b29330', 200),
  },
  {
    quote:
      'Tôi được gửi ba căn đúng ngân sách đã đăng ký, cùng bảng so sánh vị trí và dòng tiền. Quyết định vì thế nhẹ hơn nhiều.',
    name: 'Trần Minh Khôi',
    role: 'Đầu tư',
    city: 'TP. Hồ Chí Minh',
    avatar: photo('photo-1500648767791-00dcc994a43e', 200),
  },
  {
    quote:
      'Ảnh trên trang đúng với nhà ngoài thực tế. Đến nơi xem xong tôi mới biết mình thích căn đó từ đầu.',
    name: 'Lê Thị Mỹ Linh',
    role: 'Thuê biệt thự',
    city: 'Đà Nẵng',
    avatar: photo('photo-1534528741775-53994a69daeb', 200),
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    type: 'Tất cả',
    city: 'Tất cả',
    budget: 'Tất cả',
  });
  const [showTop, setShowTop] = useState(false);
  const [activeProperty, setActiveProperty] = useState(null);

  const results = useMemo(
    () =>
      properties.filter((item) => {
        const matchType = filters.type === 'Tất cả' || item.type === filters.type;
        const matchCity = filters.city === 'Tất cả' || item.city === filters.city;
        let matchBudget = true;
        if (filters.budget === 'Dưới 5 tỷ') matchBudget = item.price < 5;
        if (filters.budget === '5 - 10 tỷ')
          matchBudget = item.price >= 5 && item.price <= 10;
        if (filters.budget === 'Trên 10 tỷ') matchBudget = item.price > 10;
        return matchType && matchCity && matchBudget;
      }),
    [filters],
  );

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activeProperty) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setActiveProperty(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeProperty]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

  const resetFilters = () =>
    setFilters({ type: 'Tất cả', city: 'Tất cả', budget: 'Tất cả' });

  const hasFilters = Object.values(filters).some((value) => value !== 'Tất cả');
  const featured = properties[0];

  return (
    <div className="site-wrapper">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Tư vấn mua, thuê và đầu tư bất động sản</span>
          <div className="topbar-contact">
            <a href="tel:19006868">
              <Phone /> 1900 6868
            </a>
            <span className="topbar-divider" />
            <a href="mailto:hello@novahome.vn">
              <Mail /> hello@novahome.vn
            </a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="NovaHome">
            <span className="brand-mark">
              <Building2 />
            </span>
            <span className="brand-text">NovaHome</span>
          </a>

          <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Trang chủ</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Dự án</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Cách làm việc</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Dịch vụ</a>
            <a href="#testimonials" onClick={() => setMenuOpen(false)}>Khách hàng</a>
            <a className="nav-contact-mobile" href="#contact" onClick={() => setMenuOpen(false)}>Liên hệ</a>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href="tel:19006868">
              <Phone /> <span>1900 6868</span>
            </a>
            <a className="btn btn-dark btn-small" href="#contact">Đăng tin <ArrowUpRight /></a>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div
            className="hero-bg"
            style={{ backgroundImage: `url(${photo('photo-1600585154340-be6161a56a0c', 2000)})` }}
          />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-text">
              <div className="eyebrow">NovaHome — mua, thuê, đầu tư</div>
              <h1>
                Tìm nhà ở và đầu tư
                <br />
                tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng
              </h1>
              <p>
                Xem nhà phố, căn hộ, biệt thự và đất nền đã được đối chiếu thông tin.
                Lọc theo nhu cầu rồi liên hệ xem thực tế.
              </p>
            </div>

            <div className="search-panel">
              <div className="search-field">
                <label htmlFor="type">Loại bất động sản</label>
                <select id="type" value={filters.type} onChange={(e) => updateFilter('type', e.target.value)}>
                  {['Tất cả', 'Nhà phố', 'Căn hộ', 'Biệt thự', 'Đất nền'].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="search-field">
                <label htmlFor="city">Khu vực</label>
                <select id="city" value={filters.city} onChange={(e) => updateFilter('city', e.target.value)}>
                  {['Tất cả', 'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng'].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="search-field">
                <label htmlFor="budget">Ngân sách</label>
                <select id="budget" value={filters.budget} onChange={(e) => updateFilter('budget', e.target.value)}>
                  {['Tất cả', 'Dưới 5 tỷ', '5 - 10 tỷ', 'Trên 10 tỷ'].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <button className="btn btn-primary search-button" onClick={scrollToProjects}>
                <Search /> Tìm kiếm
              </button>
            </div>

            <div className="hero-stats">
              <div><strong>03</strong><span>khu vực</span></div>
              <div><strong>04</strong><span>loại bất động sản</span></div>
              <div><strong>06</strong><span>căn trong danh sách</span></div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Dự án</div>
                <h2>Nhà đang mở bán</h2>
              </div>
              <p>
                Chọn loại, khu vực và ngân sách ở thanh tìm kiếm phía trên.
                Kết quả cập nhật ngay tại đây.
              </p>
            </div>

            <div className="results-bar">
              <span>Hiển thị {results.length} căn phù hợp</span>
              {hasFilters && (
                <button onClick={resetFilters}>Xóa bộ lọc <X /></button>
              )}
            </div>

            {results.length > 0 ? (
              <div className="property-grid">
                {results.map((item) => (
                  <article className="property-card" key={item.id}>
                    <div className="property-image">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <button
                        className={`favorite ${favorites.includes(item.id) ? 'active' : ''}`}
                        aria-label={`Lưu ${item.name}`}
                        onClick={() => toggleFavorite(item.id)}
                      >
                        <Heart fill={favorites.includes(item.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="property-body">
                      <div className="property-location"><MapPin /> {item.location}</div>
                      <h3><span className="property-code">{item.code}</span>{item.name}</h3>
                      <div className="property-price">{item.priceLabel}</div>
                      <div className="property-specs">
                        <span><BedDouble /> {item.beds} phòng ngủ</span>
                        <span><Bath /> {item.baths} WC</span>
                        <span><Maximize2 /> {item.area}</span>
                      </div>
                      <button
                        className="property-link"
                        onClick={() => setActiveProperty(item)}
                        aria-label={`Xem video demo ${item.name}`}
                      >
                        Xem chi tiết <ArrowUpRight />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>Không có căn nào khớp bộ lọc hiện tại.</p>
                <button className="btn btn-primary" onClick={resetFilters}>Xóa bộ lọc</button>
              </div>
            )}

            <div className="projects-footer">
              <a className="btn btn-outline" href="#contact">Xem tất cả dự án <ArrowRight /></a>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="document-card">
              <div className="document-head">
                <span>Phiếu thông tin căn nhà</span>
                <span className="mono">{featured.code}</span>
              </div>
              <div className="document-address">{featured.location}</div>
              <div className="document-rows">
                <div><span>Diện tích</span><strong>{featured.area}</strong></div>
                <div><span>Phòng ngủ</span><strong>{featured.beds}</strong></div>
                <div><span>Giá chào</span><strong>{featured.priceLabel}</strong></div>
                <div><span>Loại</span><strong>{featured.type}</strong></div>
              </div>
              <div className="document-foot">Đối chiếu thông tin · 28/11/2026</div>
            </div>

            <div className="about-content">
              <div className="eyebrow">Cách làm việc</div>
              <h2>Một căn nhà được kiểm tra thế nào trước khi đăng tin</h2>
              <p className="about-lead">
                Chúng tôi chỉ đăng những căn đã xem thực tế và đối chiếu giấy tờ.
                Bạn nhận được thông tin đúng như những gì sẽ thấy khi đi xem.
              </p>
              <div className="check-list">
                {checks.map(({ number, title, desc }) => (
                  <div className="check-row" key={number}>
                    <span className="mono">{number}</span>
                    <div>
                      <h4>{title}</h4>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a className="btn btn-primary" href="#contact">Gọi tư vấn <ArrowRight /></a>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-head centered">
              <div>
                <div className="eyebrow">Dịch vụ</div>
                <h2>Mua, thuê và tư vấn đầu tư</h2>
              </div>
              <p>
                Ba dịch vụ đi theo nhu cầu của bạn, từ căn để ở đến căn để khai thác.
              </p>
            </div>
            <div className="services-grid">
              {services.map(({ number, title, desc }) => (
                <article className="service-card" key={number}>
                  <span className="mono service-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <a href="#contact">Liên hệ <ArrowUpRight /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section testimonials" id="testimonials">
          <div className="container">
            <div className="section-head centered">
              <div>
                <div className="eyebrow">Khách hàng</div>
                <h2>Chia sẻ từ khách hàng</h2>
              </div>
              <p>Ba trải nghiệm khi mua và thuê nhà cùng NovaHome.</p>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <article className="testimonial-card" key={item.name}>
                  <p>“{item.quote}”</p>
                  <div className="testimonial-author">
                    <img src={item.avatar} alt={item.name} loading="lazy" />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.role} · {item.city}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container cta-content">
            <div className="eyebrow">Liên hệ</div>
            <h2>Gọi để xem nhà trong hôm nay</h2>
            <p>Để lại nhu cầu hoặc gọi hotline để được tư vấn.</p>
            <div className="cta-buttons">
              <a className="btn btn-light btn-large" href="tel:19006868"><Phone /> 1900 6868</a>
              <a className="btn btn-ghost btn-large" href="mailto:hello@novahome.vn">Gửi email <ArrowRight /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <a className="brand" href="#home">
              <span className="brand-mark"><Building2 /></span>
              <span className="brand-text">NovaHome</span>
            </a>
            <p>
              Chúng tôi kết nối người mua và người thuê với những căn nhà đã được
              xem thực tế tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng.
            </p>
            <div className="socials">
              <a href="#home" aria-label="Facebook"><Facebook /></a>
              <a href="#home" aria-label="Instagram"><Instagram /></a>
              <a href="#home" aria-label="Youtube"><Youtube /></a>
              <a href="#home" aria-label="Linkedin"><Linkedin /></a>
            </div>
          </div>
          <div className="footer-column">
            <h4>Khám phá</h4>
            <a href="#home">Trang chủ</a>
            <a href="#projects">Dự án</a>
            <a href="#services">Dịch vụ</a>
            <a href="#testimonials">Khách hàng</a>
          </div>
          <div className="footer-column">
            <h4>Hỗ trợ</h4>
            <a href="#about">Cách làm việc</a>
            <a href="#contact">Liên hệ</a>
            <a href="#contact">Câu hỏi thường gặp</a>
            <a href="#contact">Chính sách bảo mật</a>
          </div>
          <div className="footer-column footer-contact">
            <h4>Liên hệ</h4>
            <p><MapPin /> 125 Nguyễn Du, Quận 1, TP. Hồ Chí Minh</p>
            <p><Phone /> 1900 6868</p>
            <p><Mail /> hello@novahome.vn</p>
            <p><Headphones /> Hỗ trợ mỗi ngày</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 NovaHome</span>
          <span>Unslop by @heydamir · CC BY 4.0</span>
        </div>
      </footer>

      {activeProperty && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveProperty(null)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Video demo ${activeProperty.name}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="mono modal-code">{activeProperty.code}</span>
                <h3>{activeProperty.name}</h3>
                <p><MapPin /> {activeProperty.location}</p>
              </div>
              <button
                className="modal-close"
                aria-label="Đóng video"
                onClick={() => setActiveProperty(null)}
              >
                <X />
              </button>
            </div>
            <video
              className="modal-video"
              controls
              playsInline
              preload="metadata"
              src={`/videos/${activeProperty.code}.mp4`}
              aria-label={`Video demo các góc review ${activeProperty.name}`}
            >
              Trình duyệt của bạn không hỗ trợ video.
            </video>
            <div className="modal-foot">
              <span>
                {activeProperty.priceLabel} · {activeProperty.area} · {activeProperty.beds} phòng ngủ · {activeProperty.baths} WC
              </span>
              <a href="#contact" onClick={() => setActiveProperty(null)}>
                Liên hệ xem nhà <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        className={`to-top ${showTop ? 'show' : ''}`}
        aria-label="Về đầu trang"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUpRight />
      </button>
    </div>
  );
}

export default App;
