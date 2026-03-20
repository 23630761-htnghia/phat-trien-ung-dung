const STORAGE_KEY = "libraryhub-vibe-coding-2";

const initialState = {
  session: null,
  readers: [
    { id: "DG001", name: "Nguyễn Minh Châu", className: "CNTT1", birthDate: "2004-06-15", gender: "Nữ", status: "active" },
    { id: "DG002", name: "Trần Quốc Bảo", className: "QTKD2", birthDate: "2003-11-08", gender: "Nam", status: "active" },
    { id: "DG003", name: "Lê Hoàng Nam", className: "DTVT3", birthDate: "2004-01-23", gender: "Nam", status: "blocked" },
    { id: "DG004", name: "Phạm Thảo Vy", className: "KETOAN1", birthDate: "2004-09-02", gender: "Nữ", status: "active" },
    { id: "DG005", name: "Ngô Đức Huy", className: "DULICH2", birthDate: "2003-12-19", gender: "Nam", status: "active" },
    { id: "DG006", name: "Bùi Gia Hân", className: "CNTT2", birthDate: "2004-03-11", gender: "Nữ", status: "active" },
    { id: "DG007", name: "Võ Anh Khoa", className: "CNTT3", birthDate: "2004-05-24", gender: "Nam", status: "active" },
    { id: "DG008", name: "Đặng Ngọc Yến", className: "QTKD1", birthDate: "2004-07-13", gender: "Nữ", status: "active" },
    { id: "DG009", name: "Trịnh Hoài Phương", className: "DTVT1", birthDate: "2003-10-06", gender: "Nữ", status: "active" },
    { id: "DG010", name: "Lý Quốc Thắng", className: "KETOAN2", birthDate: "2004-01-28", gender: "Nam", status: "active" },
    { id: "DG011", name: "Mai Thanh Tùng", className: "DULICH1", birthDate: "2003-08-17", gender: "Nam", status: "active" },
    { id: "DG012", name: "Nguyễn Khánh Linh", className: "CNTT4", birthDate: "2004-11-09", gender: "Nữ", status: "active" },
    { id: "DG013", name: "Phan Minh Triết", className: "QTKD3", birthDate: "2003-09-21", gender: "Nam", status: "active" },
    { id: "DG014", name: "Huỳnh Bảo Trâm", className: "KETOAN3", birthDate: "2004-02-14", gender: "Nữ", status: "active" },
    { id: "DG015", name: "Đoàn Gia Bảo", className: "DULICH3", birthDate: "2003-12-01", gender: "Nam", status: "active" },
    { id: "DG016", name: "Nguyễn Hải My", className: "CNTT5", birthDate: "2004-06-01", gender: "Nữ", status: "active" },
    { id: "DG017", name: "Trần Đức Long", className: "DTVT2", birthDate: "2004-04-18", gender: "Nam", status: "active" },
    { id: "DG018", name: "Lâm Mỹ Tiên", className: "QTKD4", birthDate: "2003-11-30", gender: "Nữ", status: "active" },
    { id: "DG019", name: "Bùi Nhật Nam", className: "KETOAN4", birthDate: "2004-03-26", gender: "Nam", status: "active" },
    { id: "DG020", name: "Phạm Quỳnh Anh", className: "DULICH4", birthDate: "2004-10-12", gender: "Nữ", status: "active" }
  ],
  categories: [
    { id: "CN001", name: "Công nghệ thông tin", description: "Sách lập trình, hệ thống thông tin và trí tuệ nhân tạo" },
    { id: "CN002", name: "Quản trị kinh doanh", description: "Sách marketing, tài chính và vận hành" },
    { id: "CN003", name: "Điện tử viễn thông", description: "Tài liệu mạch điện, viễn thông và IoT" },
    { id: "CN004", name: "Kế toán", description: "Sách nguyên lý kế toán, kiểm toán và quản trị tài chính" },
    { id: "CN005", name: "Du lịch", description: "Tài liệu quản trị lữ hành, nhà hàng khách sạn và hướng dẫn du lịch" }
  ],
  titles: [
    { id: "DS001", name: "Clean Code", publisher: "Prentice Hall", pages: 464, size: "17x24", author: "Robert C. Martin", quantity: 4, categoryId: "CN001" },
    { id: "DS002", name: "Marketing Căn Bản", publisher: "NXB Trẻ", pages: 320, size: "16x24", author: "Philip Kotler", quantity: 4, categoryId: "CN002" },
    { id: "DS003", name: "Digital Communications", publisher: "Pearson", pages: 540, size: "19x27", author: "John Proakis", quantity: 4, categoryId: "CN003" },
    { id: "DS004", name: "Nguyên Lý Kế Toán", publisher: "NXB Tài Chính", pages: 410, size: "16x24", author: "Nguyễn Văn Công", quantity: 4, categoryId: "CN004" },
    { id: "DS005", name: "Quản Trị Kinh Doanh Lữ Hành", publisher: "NXB Lao Động", pages: 356, size: "16x24", author: "Trần Thị Mai", quantity: 4, categoryId: "CN005" }
  ],
  copies: [
    { id: "S001", titleId: "DS001", status: "available", importedAt: "2026-01-12" },
    { id: "S002", titleId: "DS001", status: "borrowed", importedAt: "2026-01-12" },
    { id: "S003", titleId: "DS001", status: "available", importedAt: "2026-01-15" },
    { id: "S004", titleId: "DS001", status: "available", importedAt: "2026-01-16" },
    { id: "S005", titleId: "DS002", status: "available", importedAt: "2026-02-08" },
    { id: "S006", titleId: "DS002", status: "available", importedAt: "2026-02-09" },
    { id: "S007", titleId: "DS002", status: "damaged", importedAt: "2026-02-10" },
    { id: "S008", titleId: "DS002", status: "available", importedAt: "2026-02-11" },
    { id: "S009", titleId: "DS003", status: "available", importedAt: "2026-02-16" },
    { id: "S010", titleId: "DS003", status: "available", importedAt: "2026-02-17" },
    { id: "S011", titleId: "DS003", status: "available", importedAt: "2026-02-18" },
    { id: "S012", titleId: "DS003", status: "available", importedAt: "2026-02-19" },
    { id: "S013", titleId: "DS004", status: "available", importedAt: "2026-03-01" },
    { id: "S014", titleId: "DS004", status: "available", importedAt: "2026-03-02" },
    { id: "S015", titleId: "DS004", status: "available", importedAt: "2026-03-03" },
    { id: "S016", titleId: "DS004", status: "available", importedAt: "2026-03-04" },
    { id: "S017", titleId: "DS005", status: "available", importedAt: "2026-03-05" },
    { id: "S018", titleId: "DS005", status: "available", importedAt: "2026-03-06" },
    { id: "S019", titleId: "DS005", status: "available", importedAt: "2026-03-07" },
    { id: "S020", titleId: "DS005", status: "available", importedAt: "2026-03-08" }
  ],
  staff: [
    { id: "NV001", name: "Phạm Thu Hà", role: "admin", username: "admin", password: "admin123", phone: "0901000001", active: true },
    { id: "NV002", name: "Nguyễn Thị Lan", role: "librarian", username: "thuthu", password: "123456", phone: "0901000002", active: true }
  ],
  loans: [
    { id: "PM001", copyId: "S002", readerId: "DG002", staffId: "NV002", borrowedAt: "2026-03-10", returnedAt: "", status: "borrowed", conditionOnReturn: "" }
  ]
};
const state = loadState();
const app = document.getElementById("app");

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(initialState);
  try {
    const parsed = JSON.parse(saved);
    const merged = { ...structuredClone(initialState), ...parsed };

    // Tự động nâng cấp dữ liệu mẫu cũ lên bộ seed mới nếu localStorage đang lưu bản cũ.
    if (!parsed.readers || parsed.readers.length < initialState.readers.length) merged.readers = structuredClone(initialState.readers);
    if (!parsed.categories || parsed.categories.length < initialState.categories.length) merged.categories = structuredClone(initialState.categories);
    if (!parsed.titles || parsed.titles.length < initialState.titles.length) merged.titles = structuredClone(initialState.titles);
    if (!parsed.copies || parsed.copies.length < initialState.copies.length) merged.copies = structuredClone(initialState.copies);
    if (!parsed.staff || parsed.staff.length < initialState.staff.length) merged.staff = structuredClone(initialState.staff);
    if (!parsed.loans || parsed.loans.length < initialState.loans.length) merged.loans = structuredClone(initialState.loans);

    return merged;
  } catch {
    return structuredClone(initialState);
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid(prefix, collection) {
  let next = collection.length + 1;
  let id = `${prefix}${String(next).padStart(3, "0")}`;
  while (collection.some((item) => item.id === id)) {
    next += 1;
    id = `${prefix}${String(next).padStart(3, "0")}`;
  }
  return id;
}

function currentUser() {
  return state.staff.find((item) => item.id === state.session?.staffId) || null;
}

function categoryName(categoryId) {
  return state.categories.find((item) => item.id === categoryId)?.name || "Chưa xếp";
}

function titleName(titleId) {
  return state.titles.find((item) => item.id === titleId)?.name || "Không rõ";
}

function copyDetail(copyId) {
  const copy = state.copies.find((item) => item.id === copyId);
  return copy ? `${copy.id} - ${titleName(copy.titleId)}` : "Không rõ";
}

function readerName(readerId) {
  return state.readers.find((item) => item.id === readerId)?.name || "Không rõ";
}

function staffName(staffId) {
  return state.staff.find((item) => item.id === staffId)?.name || "Không rõ";
}

function availableCopies(titleId) {
  return state.copies.filter((item) => item.titleId === titleId && item.status === "available").length;
}

function readerHasActiveLoan(readerId) {
  return state.loans.some((item) => item.readerId === readerId && item.status === "borrowed");
}

function titleBorrowCount(titleId) {
  return state.loans.filter((loan) => state.copies.find((copy) => copy.id === loan.copyId)?.titleId === titleId).length;
}

function overdueDays(dateString) {
  const borrowed = new Date(dateString);
  const today = new Date();
  const diff = Math.floor((today - borrowed) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff - 14);
}

function statusLabel(status) {
  const labels = {
    active: "Đang hoạt động",
    blocked: "Bị khóa",
    available: "Sẵn sàng",
    borrowed: "Đang mượn",
    damaged: "Hư hỏng",
    returned: "Đã trả"
  };
  return labels[status] || status;
}

function roleLabel(role) {
  return role === "admin" ? "Quản trị viên" : role === "librarian" ? "Thủ thư" : role;
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  Object.assign(state, structuredClone(initialState));
  render();
}

function navButton(id, label, current) {
  return `<button class="nav-item ${current === id ? "active" : ""}" data-nav="${id}">${label}</button>`;
}

function render() {
  if (!state.session) return renderLogin();
  const screen = state.session.screen || "dashboard";
  const user = currentUser();
  const isAdmin = user?.role === "admin";
  app.innerHTML = `
    <div class="app-shell app-layout">
      <aside class="sidebar">
        <div class="brand">
          <p>Vibe Coding 2</p>
          <h1>LibraryHub</h1>
          <p class="muted">Quản lý thư viện cho trường đại học, tập trung vào nghiệp vụ và demo để nộp bài.</p>
        </div>
        <div class="nav-list">
          ${navButton("dashboard", "Tổng quan", screen)}
          ${navButton("readers", "Thẻ độc giả", screen)}
          ${navButton("categories", "Chuyên ngành", screen)}
          ${navButton("titles", "Đầu sách", screen)}
          ${navButton("copies", "Bản sao sách", screen)}
          ${navButton("loans", "Mượn trả", screen)}
          ${isAdmin ? navButton("staff", "Nhân viên", screen) : ""}
          ${navButton("reports", "Báo cáo", screen)}
        </div>
        <div class="sidebar-footer">
          <div>
            <strong>${user?.name || ""}</strong>
            <div class="muted small">${roleLabel(user?.role)} - ${user?.username || ""}</div>
          </div>
          <div class="inline-actions">
            <button class="ghost" data-action="reset-data">Khôi phục dữ liệu mẫu</button>
            <button class="danger" data-action="logout">Đăng xuất</button>
          </div>
        </div>
      </aside>
      <main class="main">${renderScreen(screen, user)}</main>
    </div>
  `;
  bindAppEvents();
}
function renderScreen(screen, user) {
  switch (screen) {
    case "readers": return renderReaders();
    case "categories": return renderCategories();
    case "titles": return renderTitles();
    case "copies": return renderCopies();
    case "loans": return renderLoans(user);
    case "staff": return renderStaff();
    case "reports": return renderReports();
    default: return renderDashboard(user);
  }
}

function renderLogin() {
  app.innerHTML = `
    <div class="login-screen app-shell">
      <div class="login-card">
        <section class="login-hero">
          <p>Hệ thống quản lý thư viện</p>
          <h1>LibraryHub</h1>
          <p>Ứng dụng phục vụ quản lý độc giả, đầu sách, bản sao, mượn trả, nhân viên và báo cáo trong một giao diện duy nhất.</p>
          <div class="login-badges">
            <span class="badge">Admin và Thủ thư</span>
            <span class="badge">LocalStorage</span>
            <span class="badge">Báo cáo sử dụng được</span>
            <span class="badge">Demo offline</span>
          </div>
        </section>
        <section class="login-form">
          <div>
            <p class="helper">Đăng nhập trước khi thực hiện các nghiệp vụ trong hệ thống.</p>
            <h2 class="section-title">Đăng nhập</h2>
          </div>
          <form id="login-form">
            <div class="form-grid">
              <label><div class="small muted">Tên đăng nhập</div><input name="username" value="admin" required /></label>
              <label><div class="small muted">Mật khẩu</div><input type="password" name="password" value="admin123" required /></label>
            </div>
            <div class="inline-actions" style="margin-top:16px;"><button class="primary" type="submit">Đăng nhập</button></div>
          </form>
          <div class="demo-box"><strong>Tài khoản demo</strong><div>Admin: admin / admin123</div><div>Thủ thư: thuthu / 123456</div></div>
          <div id="login-error" class="helper"></div>
        </section>
      </div>
    </div>
  `;
  document.getElementById("login-form").addEventListener("submit", handleLogin);
}

function renderDashboard(user) {
  const activeLoans = state.loans.filter((item) => item.status === "borrowed");
  const stats = [
    { label: "Độc giả", value: state.readers.length },
    { label: "Đầu sách", value: state.titles.length },
    { label: "Bản sao khả dụng", value: state.copies.filter((item) => item.status === "available").length },
    { label: "Phiếu mượn đang mở", value: activeLoans.length }
  ];
  const popularTitles = [...state.titles].map((title) => ({ ...title, borrowed: titleBorrowCount(title.id) })).sort((a, b) => b.borrowed - a.borrowed).slice(0, 3);
  return `
    <section class="hero-panel">
      <div>
        <p class="muted">Xin chào, ${user.name}</p>
        <h2 class="section-title">Bảng điều khiển thư viện</h2>
        <p>Trang tổng quan để kiểm soát nghiệp vụ trong bài tập: cấp thẻ độc giả, nhập sách, mượn trả, phân quyền và thống kê.</p>
        <div class="hero-actions"><button class="primary" data-nav="loans">Lập phiếu mượn</button><button class="secondary" data-nav="reports">Xem báo cáo</button></div>
      </div>
      <div class="note-box"><strong>Ngữ cảnh demo</strong><p class="small">Hệ thống đang sử dụng dữ liệu mẫu để minh họa. Bạn có thể sửa, thêm, xóa và khôi phục dữ liệu bất cứ lúc nào.</p></div>
    </section>
    <section class="kpi-grid">${stats.map((item) => `<div class="kpi"><div class="muted">${item.label}</div><h3>${item.value}</h3></div>`).join("")}</section>
    <section class="two-col">
      <div class="panel"><div class="toolbar"><h3 class="section-title">Phiếu mượn cần xử lý</h3></div><div class="card-list">${activeLoans.length ? activeLoans.map((loan) => `<div class="card-item"><strong>${copyDetail(loan.copyId)}</strong><div class="small muted">Độc giả: ${readerName(loan.readerId)} | Thủ thư: ${staffName(loan.staffId)}</div><div class="small muted">Ngày mượn: ${loan.borrowedAt} | Quá hạn: ${overdueDays(loan.borrowedAt)} ngày</div></div>`).join("") : `<div class="empty">Không có phiếu mượn nào đang mở.</div>`}</div></div>
      <div class="panel"><div class="toolbar"><h3 class="section-title">Đầu sách được mượn nhiều</h3></div><div class="card-list">${popularTitles.map((item) => `<div class="card-item"><strong>${item.name}</strong><div class="small muted">Tác giả: ${item.author}</div><div class="small muted">Số lượt mượn: ${item.borrowed}</div></div>`).join("")}</div></div>
    </section>
  `;
}

function renderReaders() {
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Quản lý thẻ độc giả</h2><p class="muted">Thêm, sửa, xóa thẻ thư viện và in thông tin thẻ cho sinh viên.</p></div><input class="search-box" id="reader-search" placeholder="Tìm theo mã, tên hoặc lớp" /></div>
      <div class="two-col">
        <form id="reader-form" class="panel" style="padding:18px; box-shadow:none;"><input type="hidden" name="id" /><div class="form-grid"><label><div class="small muted">Mã độc giả</div><input name="readerId" placeholder="Tự động nếu để trống" /></label><label><div class="small muted">Họ tên</div><input name="name" required /></label><label><div class="small muted">Lớp</div><input name="className" required /></label><label><div class="small muted">Ngày sinh</div><input type="date" name="birthDate" required /></label><label><div class="small muted">Giới tính</div><select name="gender"><option>Nam</option><option>Nữ</option><option>Khác</option></select></label><label><div class="small muted">Trạng thái</div><select name="status"><option value="active">Đang hoạt động</option><option value="blocked">Bị khóa</option></select></label></div><div class="inline-actions" style="margin-top:16px;"><button type="submit" class="primary">Lưu thẻ</button><button type="button" class="ghost" data-clear-form="reader-form">Nhập mới</button></div></form>
        <div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Danh sách độc giả</h3><div class="table-wrap"><table><thead><tr><th>Mã</th><th>Họ tên</th><th>Lớp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody id="reader-table"></tbody></table></div></div>
      </div></section>
  `;
}

function renderCategories() {
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Quản lý chuyên ngành</h2><p class="muted">Tổ chức đầu sách theo từng chuyên ngành để thư viện quản lý tốt hơn.</p></div></div><div class="two-col"><form id="category-form" class="panel" style="padding:18px; box-shadow:none;"><input type="hidden" name="id" /><label><div class="small muted">Mã chuyên ngành</div><input name="categoryId" placeholder="Tự động nếu để trống" /></label><label><div class="small muted">Tên chuyên ngành</div><input name="name" required /></label><label><div class="small muted">Mô tả</div><textarea name="description" required></textarea></label><div class="inline-actions" style="margin-top:16px;"><button type="submit" class="primary">Lưu chuyên ngành</button><button type="button" class="ghost" data-clear-form="category-form">Nhập mới</button></div></form><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Danh sách chuyên ngành</h3><div class="card-list" id="category-list"></div></div></div></section>
  `;
}

function renderTitles() {
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Quản lý đầu sách</h2><p class="muted">Nhập mới, cập nhật và xóa đầu sách trong thư viện.</p></div></div><div class="two-col"><form id="title-form" class="panel" style="padding:18px; box-shadow:none;"><input type="hidden" name="id" /><div class="form-grid"><label><div class="small muted">Mã đầu sách</div><input name="titleId" placeholder="Tự động nếu để trống" /></label><label><div class="small muted">Tên đầu sách</div><input name="name" required /></label><label><div class="small muted">Nhà xuất bản</div><input name="publisher" required /></label><label><div class="small muted">Số trang</div><input type="number" min="1" name="pages" required /></label><label><div class="small muted">Kích thước</div><input name="size" required /></label><label><div class="small muted">Tác giả</div><input name="author" required /></label><label><div class="small muted">Số lượng sách</div><input type="number" min="0" name="quantity" required /></label><label><div class="small muted">Chuyên ngành</div><select name="categoryId">${state.categories.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select></label></div><div class="inline-actions" style="margin-top:16px;"><button type="submit" class="primary">Lưu đầu sách</button><button type="button" class="ghost" data-clear-form="title-form">Nhập mới</button></div></form><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Danh sách đầu sách</h3><div class="table-wrap"><table><thead><tr><th>Mã</th><th>Tên sách</th><th>Chuyên ngành</th><th>Số bản khả dụng</th><th>Thao tác</th></tr></thead><tbody id="title-table"></tbody></table></div></div></div></section>
  `;
}

function renderCopies() {
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Quản lý bản sao sách</h2><p class="muted">Mỗi đầu sách có nhiều bản sao, theo dõi mã sách, tình trạng và ngày nhập.</p></div></div><div class="two-col"><form id="copy-form" class="panel" style="padding:18px; box-shadow:none;"><input type="hidden" name="id" /><div class="form-grid"><label><div class="small muted">Mã sách</div><input name="copyId" placeholder="Tự động nếu để trống" /></label><label><div class="small muted">Thuộc đầu sách</div><select name="titleId">${state.titles.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select></label><label><div class="small muted">Tình trạng</div><select name="status"><option value="available">Sẵn sàng</option><option value="borrowed">Đang mượn</option><option value="damaged">Hư hỏng</option></select></label><label><div class="small muted">Ngày nhập</div><input type="date" name="importedAt" required /></label></div><div class="inline-actions" style="margin-top:16px;"><button type="submit" class="primary">Lưu bản sao</button><button type="button" class="ghost" data-clear-form="copy-form">Nhập mới</button></div></form><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Danh sách bản sao</h3><div class="table-wrap"><table><thead><tr><th>Mã sách</th><th>Đầu sách</th><th>Tình trạng</th><th>Ngày nhập</th><th>Thao tác</th></tr></thead><tbody id="copy-table"></tbody></table></div></div></div></section>
  `;
}
function renderLoans(user) {
  const activeLoans = state.loans.filter((item) => item.status === "borrowed");
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Quản lý mượn trả</h2><p class="muted">Mỗi độc giả một lần chỉ mượn một cuốn sách. Thủ thư lập phiếu và ghi nhận trả sách.</p></div></div><div class="two-col"><form id="loan-form" class="panel" style="padding:18px; box-shadow:none;"><div class="form-grid"><label><div class="small muted">Độc giả</div><select name="readerId">${state.readers.map((item) => `<option value="${item.id}">${item.id} - ${item.name}</option>`).join("")}</select></label><label><div class="small muted">Bản sao sách</div><select name="copyId">${state.copies.map((item) => `<option value="${item.id}">${item.id} - ${titleName(item.titleId)} - ${statusLabel(item.status)}</option>`).join("")}</select></label><label><div class="small muted">Mã thủ thư</div><input value="${user.id}" disabled /></label><label><div class="small muted">Ngày mượn</div><input type="date" name="borrowedAt" value="${new Date().toISOString().slice(0,10)}" required /></label></div><div class="inline-actions" style="margin-top:16px;"><button type="submit" class="primary">Lập phiếu mượn</button></div><div class="note-box" style="margin-top:16px;"><div class="small">Ràng buộc nghiệp vụ:</div><div class="small">Độc giả phải ở trạng thái hoạt động, không có phiếu mượn đang mở, và bản sao sách phải ở trạng thái sẵn sàng.</div></div></form><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Phiếu mượn đang mở</h3><div class="table-wrap"><table><thead><tr><th>Mã phiếu</th><th>Sách</th><th>Độc giả</th><th>Ngày mượn</th><th>Tình trạng</th><th>Trả sách</th></tr></thead><tbody>${activeLoans.length ? activeLoans.map((loan) => `<tr><td>${loan.id}</td><td>${copyDetail(loan.copyId)}</td><td>${readerName(loan.readerId)}</td><td>${loan.borrowedAt}</td><td><span class="status ${overdueDays(loan.borrowedAt) > 0 ? "overdue" : loan.status}">${overdueDays(loan.borrowedAt) > 0 ? `Quá hạn ${overdueDays(loan.borrowedAt)} ngày` : statusLabel(loan.status)}</span></td><td><button class="secondary" data-return-loan="${loan.id}">Ghi nhận trả</button></td></tr>`).join("") : `<tr><td colspan="6"><div class="empty">Chưa có phiếu mượn nào đang mở.</div></td></tr>`}</tbody></table></div></div></div><section class="panel" style="margin-top:18px; box-shadow:none; padding:18px;"><div class="toolbar"><h3 class="section-title">Lịch sử mượn trả</h3></div><div class="table-wrap"><table><thead><tr><th>Mã phiếu</th><th>Sách</th><th>Độc giả</th><th>Thủ thư</th><th>Mượn</th><th>Trả</th><th>Kết quả</th></tr></thead><tbody>${state.loans.map((loan) => `<tr><td>${loan.id}</td><td>${copyDetail(loan.copyId)}</td><td>${readerName(loan.readerId)}</td><td>${staffName(loan.staffId)}</td><td>${loan.borrowedAt}</td><td>${loan.returnedAt || "-"}</td><td><span class="status ${loan.status === "returned" ? "returned" : "borrowed"}">${statusLabel(loan.status)}${loan.conditionOnReturn ? ` / ${statusLabel(loan.conditionOnReturn)}` : ""}</span></td></tr>`).join("")}</tbody></table></div></section></section>
  `;
}

function renderStaff() {
  const user = currentUser();
  if (user?.role !== "admin") return `<section class="panel"><div class="empty">Chỉ quản trị viên mới được quản lý nhân viên.</div></section>`;
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Quản lý nhân viên và tài khoản</h2><p class="muted">Admin cập nhật thông tin thủ thư, tạo tài khoản và phân quyền trong hệ thống.</p></div></div><div class="two-col"><form id="staff-form" class="panel" style="padding:18px; box-shadow:none;"><input type="hidden" name="id" /><div class="form-grid"><label><div class="small muted">Mã nhân viên</div><input name="staffId" placeholder="Tự động nếu để trống" /></label><label><div class="small muted">Họ tên</div><input name="name" required /></label><label><div class="small muted">Số điện thoại</div><input name="phone" required /></label><label><div class="small muted">Vai trò</div><select name="role"><option value="librarian">Thủ thư</option><option value="admin">Quản trị viên</option></select></label><label><div class="small muted">Tên đăng nhập</div><input name="username" required /></label><label><div class="small muted">Mật khẩu</div><input name="password" required /></label><label><div class="small muted">Trạng thái</div><select name="active"><option value="true">Đang hoạt động</option><option value="false">Ngưng hoạt động</option></select></label></div><div class="inline-actions" style="margin-top:16px;"><button type="submit" class="primary">Lưu nhân viên</button><button type="button" class="ghost" data-clear-form="staff-form">Nhập mới</button></div></form><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Danh sách nhân viên</h3><div class="table-wrap"><table><thead><tr><th>Mã</th><th>Họ tên</th><th>Vai trò</th><th>Tài khoản</th><th>Thao tác</th></tr></thead><tbody id="staff-table"></tbody></table></div></div></div></section>
  `;
}

function renderReports() {
  const topTitles = [...state.titles].map((item) => ({ ...item, borrowed: titleBorrowCount(item.id) })).sort((a, b) => b.borrowed - a.borrowed);
  const unreturned = state.loans.filter((item) => item.status === "borrowed");
  return `
    <section class="panel"><div class="toolbar"><div><h2 class="section-title">Báo cáo thống kê</h2><p class="muted">Tổng hợp các đầu sách được mượn nhiều nhất và danh sách độc giả chưa trả sách.</p></div></div><div class="stats-grid"><div class="stat-card"><div class="muted">Tổng số độc giả</div><h3>${state.readers.length}</h3></div><div class="stat-card"><div class="muted">Tổng số đầu sách</div><h3>${state.titles.length}</h3></div><div class="stat-card"><div class="muted">Sách đang mượn</div><h3>${unreturned.length}</h3></div><div class="stat-card"><div class="muted">Sách hư</div><h3>${state.copies.filter((item) => item.status === "damaged").length}</h3></div></div><div class="two-col" style="margin-top:18px;"><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Top đầu sách được mượn nhiều nhất</h3><div class="table-wrap"><table><thead><tr><th>Mã</th><th>Tên đầu sách</th><th>Tác giả</th><th>Lượt mượn</th></tr></thead><tbody>${topTitles.map((item) => `<tr><td>${item.id}</td><td>${item.name}</td><td>${item.author}</td><td>${item.borrowed}</td></tr>`).join("")}</tbody></table></div></div><div class="panel" style="padding:18px; box-shadow:none;"><h3 class="section-title">Độc giả chưa trả sách</h3><div class="card-list">${unreturned.length ? unreturned.map((item) => `<div class="card-item"><strong>${readerName(item.readerId)}</strong><div class="small muted">Sách: ${copyDetail(item.copyId)}</div><div class="small muted">Ngày mượn: ${item.borrowedAt} | Quá hạn: ${overdueDays(item.borrowedAt)} ngày</div></div>`).join("") : `<div class="empty">Tất cả độc giả đã trả sách.</div>`}</div></div></div></section>
  `;
}

function bindAppEvents() {
  document.querySelectorAll("[data-nav]").forEach((button) => button.addEventListener("click", () => {
    state.session.screen = button.dataset.nav;
    persist();
    render();
  }));
  document.querySelector("[data-action='logout']")?.addEventListener("click", () => {
    state.session = null;
    persist();
    render();
  });
  document.querySelector("[data-action='reset-data']")?.addEventListener("click", resetDemoData);
  document.querySelectorAll("[data-clear-form]").forEach((button) => button.addEventListener("click", () => document.getElementById(button.dataset.clearForm).reset()));
  document.getElementById("reader-form")?.addEventListener("submit", saveReader);
  document.getElementById("category-form")?.addEventListener("submit", saveCategory);
  document.getElementById("title-form")?.addEventListener("submit", saveTitle);
  document.getElementById("copy-form")?.addEventListener("submit", saveCopy);
  document.getElementById("loan-form")?.addEventListener("submit", saveLoan);
  document.getElementById("staff-form")?.addEventListener("submit", saveStaff);
  document.getElementById("reader-search")?.addEventListener("input", fillReaderTable);
  fillReaderTable();
  fillCategoryList();
  fillTitleTable();
  fillCopyTable();
  fillStaffTable();
  document.querySelectorAll("[data-return-loan]").forEach((button) => button.addEventListener("click", () => returnLoan(button.dataset.returnLoan)));
}

function handleLogin(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "").trim();
  const user = state.staff.find((item) => item.username === username && item.password === password && item.active);
  if (!user) return document.getElementById("login-error").textContent = "Sai thông tin đăng nhập hoặc tài khoản đã bị khóa.";
  state.session = { staffId: user.id, screen: "dashboard" };
  persist();
  render();
}
function fillReaderTable() {
  const body = document.getElementById("reader-table");
  if (!body) return;
  const keyword = document.getElementById("reader-search")?.value?.toLowerCase() || "";
  const readers = state.readers.filter((item) => [item.id, item.name, item.className].join(" ").toLowerCase().includes(keyword));
  body.innerHTML = readers.map((item) => `<tr><td>${item.id}</td><td>${item.name}<div class="small muted">${item.gender} | ${item.birthDate}</div></td><td>${item.className}</td><td><span class="status ${item.status}">${statusLabel(item.status)}</span></td><td><div class="inline-actions"><button class="secondary" data-edit-reader="${item.id}">Sửa</button><button class="ghost" data-print-reader="${item.id}">In thẻ</button><button class="danger" data-delete-reader="${item.id}">Xóa</button></div></td></tr>`).join("") || `<tr><td colspan="5"><div class="empty">Không có độc giả phù hợp.</div></td></tr>`;
  document.querySelectorAll("[data-edit-reader]").forEach((button) => button.addEventListener("click", () => editReader(button.dataset.editReader)));
  document.querySelectorAll("[data-delete-reader]").forEach((button) => button.addEventListener("click", () => deleteReader(button.dataset.deleteReader)));
  document.querySelectorAll("[data-print-reader]").forEach((button) => button.addEventListener("click", () => printReader(button.dataset.printReader)));
}

function fillCategoryList() {
  const list = document.getElementById("category-list");
  if (!list) return;
  list.innerHTML = state.categories.map((item) => `<div class="card-item"><strong>${item.id} - ${item.name}</strong><div class="small muted">${item.description}</div><div class="inline-actions" style="margin-top:10px;"><button class="secondary" data-edit-category="${item.id}">Sửa</button><button class="danger" data-delete-category="${item.id}">Xóa</button></div></div>`).join("");
  document.querySelectorAll("[data-edit-category]").forEach((button) => button.addEventListener("click", () => editCategory(button.dataset.editCategory)));
  document.querySelectorAll("[data-delete-category]").forEach((button) => button.addEventListener("click", () => deleteCategory(button.dataset.deleteCategory)));
}

function fillTitleTable() {
  const body = document.getElementById("title-table");
  if (!body) return;
  body.innerHTML = state.titles.map((item) => `<tr><td>${item.id}</td><td>${item.name}<div class="small muted">${item.author} | ${item.publisher}</div></td><td>${categoryName(item.categoryId)}</td><td>${availableCopies(item.id)} / ${state.copies.filter((copy) => copy.titleId === item.id).length}</td><td><div class="inline-actions"><button class="secondary" data-edit-title="${item.id}">Sửa</button><button class="danger" data-delete-title="${item.id}">Xóa</button></div></td></tr>`).join("");
  document.querySelectorAll("[data-edit-title]").forEach((button) => button.addEventListener("click", () => editTitle(button.dataset.editTitle)));
  document.querySelectorAll("[data-delete-title]").forEach((button) => button.addEventListener("click", () => deleteTitle(button.dataset.deleteTitle)));
}

function fillCopyTable() {
  const body = document.getElementById("copy-table");
  if (!body) return;
  body.innerHTML = state.copies.map((item) => `<tr><td>${item.id}</td><td>${titleName(item.titleId)}</td><td><span class="status ${item.status}">${statusLabel(item.status)}</span></td><td>${item.importedAt}</td><td><div class="inline-actions"><button class="secondary" data-edit-copy="${item.id}">Sửa</button><button class="danger" data-delete-copy="${item.id}">Xóa</button></div></td></tr>`).join("");
  document.querySelectorAll("[data-edit-copy]").forEach((button) => button.addEventListener("click", () => editCopy(button.dataset.editCopy)));
  document.querySelectorAll("[data-delete-copy]").forEach((button) => button.addEventListener("click", () => deleteCopy(button.dataset.deleteCopy)));
}

function fillStaffTable() {
  const body = document.getElementById("staff-table");
  if (!body) return;
  body.innerHTML = state.staff.map((item) => `<tr><td>${item.id}</td><td>${item.name}<div class="small muted">${item.phone}</div></td><td>${roleLabel(item.role)}</td><td>${item.username}<div class="small muted">${item.active ? "Đang hoạt động" : "Ngưng hoạt động"}</div></td><td><div class="inline-actions"><button class="secondary" data-edit-staff="${item.id}">Sửa</button><button class="danger" data-delete-staff="${item.id}">Xóa</button></div></td></tr>`).join("");
  document.querySelectorAll("[data-edit-staff]").forEach((button) => button.addEventListener("click", () => editStaff(button.dataset.editStaff)));
  document.querySelectorAll("[data-delete-staff]").forEach((button) => button.addEventListener("click", () => deleteStaff(button.dataset.deleteStaff)));
}

function formObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function saveReader(event) {
  event.preventDefault();
  const data = formObject(event.target);
  const id = data.id || data.readerId || uid("DG", state.readers);
  const payload = { id, name: data.name.trim(), className: data.className.trim(), birthDate: data.birthDate, gender: data.gender, status: data.status };
  const idx = state.readers.findIndex((item) => item.id === data.id);
  if (idx >= 0) state.readers[idx] = payload; else state.readers.push(payload);
  persist();
  render();
}

function saveCategory(event) {
  event.preventDefault();
  const data = formObject(event.target);
  const id = data.id || data.categoryId || uid("CN", state.categories);
  const payload = { id, name: data.name.trim(), description: data.description.trim() };
  const idx = state.categories.findIndex((item) => item.id === data.id);
  if (idx >= 0) state.categories[idx] = payload; else state.categories.push(payload);
  persist();
  render();
}

function saveTitle(event) {
  event.preventDefault();
  const data = formObject(event.target);
  const id = data.id || data.titleId || uid("DS", state.titles);
  const payload = { id, name: data.name.trim(), publisher: data.publisher.trim(), pages: Number(data.pages), size: data.size.trim(), author: data.author.trim(), quantity: Number(data.quantity), categoryId: data.categoryId };
  const idx = state.titles.findIndex((item) => item.id === data.id);
  if (idx >= 0) state.titles[idx] = payload; else state.titles.push(payload);
  persist();
  render();
}

function saveCopy(event) {
  event.preventDefault();
  const data = formObject(event.target);
  const id = data.id || data.copyId || uid("S", state.copies);
  const payload = { id, titleId: data.titleId, status: data.status, importedAt: data.importedAt };
  const idx = state.copies.findIndex((item) => item.id === data.id);
  if (idx >= 0) state.copies[idx] = payload; else state.copies.push(payload);
  syncTitleQuantity(payload.titleId);
  persist();
  render();
}
function saveLoan(event) {
  event.preventDefault();
  const data = formObject(event.target);
  const reader = state.readers.find((item) => item.id === data.readerId);
  const copy = state.copies.find((item) => item.id === data.copyId);
  if (!reader || reader.status !== "active") return alert("Độc giả không hợp lệ hoặc đang bị khóa.");
  if (!copy || copy.status !== "available") return alert("Bản sao sách hiện không sẵn sàng để mượn.");
  if (readerHasActiveLoan(reader.id)) return alert("Mỗi độc giả chỉ được mượn 1 cuốn sách tại 1 thời điểm.");
  const id = uid("PM", state.loans);
  state.loans.push({ id, copyId: copy.id, readerId: reader.id, staffId: currentUser().id, borrowedAt: data.borrowedAt, returnedAt: "", status: "borrowed", conditionOnReturn: "" });
  copy.status = "borrowed";
  persist();
  render();
}

function saveStaff(event) {
  event.preventDefault();
  if (currentUser()?.role !== "admin") return;
  const data = formObject(event.target);
  if (!data.id && state.staff.some((item) => item.username === data.username)) return alert("Tên đăng nhập đã tồn tại.");
  const id = data.id || data.staffId || uid("NV", state.staff);
  const payload = { id, name: data.name.trim(), role: data.role, username: data.username.trim(), password: data.password.trim(), phone: data.phone.trim(), active: data.active === "true" };
  const idx = state.staff.findIndex((item) => item.id === data.id);
  if (idx >= 0) state.staff[idx] = payload; else state.staff.push(payload);
  persist();
  render();
}

function returnLoan(loanId) {
  const loan = state.loans.find((item) => item.id === loanId);
  if (!loan) return;
  const condition = prompt("Tình trạng sách khi trả (returned/damaged)", "returned") || "returned";
  loan.status = "returned";
  loan.returnedAt = new Date().toISOString().slice(0, 10);
  loan.conditionOnReturn = condition;
  const copy = state.copies.find((item) => item.id === loan.copyId);
  if (copy) copy.status = condition === "damaged" ? "damaged" : "available";
  persist();
  render();
}

function syncTitleQuantity(titleId) {
  const title = state.titles.find((item) => item.id === titleId);
  if (title) title.quantity = state.copies.filter((item) => item.titleId === titleId).length;
}

function editReader(id) {
  const item = state.readers.find((entry) => entry.id === id);
  if (!item) return;
  const form = document.getElementById("reader-form");
  form.elements.id.value = item.id;
  form.elements.readerId.value = item.id;
  form.elements.name.value = item.name;
  form.elements.className.value = item.className;
  form.elements.birthDate.value = item.birthDate;
  form.elements.gender.value = item.gender;
  form.elements.status.value = item.status;
}

function editCategory(id) {
  const item = state.categories.find((entry) => entry.id === id);
  if (!item) return;
  const form = document.getElementById("category-form");
  form.elements.id.value = item.id;
  form.elements.categoryId.value = item.id;
  form.elements.name.value = item.name;
  form.elements.description.value = item.description;
}

function editTitle(id) {
  const item = state.titles.find((entry) => entry.id === id);
  if (!item) return;
  const form = document.getElementById("title-form");
  form.elements.id.value = item.id;
  form.elements.titleId.value = item.id;
  form.elements.name.value = item.name;
  form.elements.publisher.value = item.publisher;
  form.elements.pages.value = item.pages;
  form.elements.size.value = item.size;
  form.elements.author.value = item.author;
  form.elements.quantity.value = item.quantity;
  form.elements.categoryId.value = item.categoryId;
}

function editCopy(id) {
  const item = state.copies.find((entry) => entry.id === id);
  if (!item) return;
  const form = document.getElementById("copy-form");
  form.elements.id.value = item.id;
  form.elements.copyId.value = item.id;
  form.elements.titleId.value = item.titleId;
  form.elements.status.value = item.status;
  form.elements.importedAt.value = item.importedAt;
}

function editStaff(id) {
  const item = state.staff.find((entry) => entry.id === id);
  if (!item) return;
  const form = document.getElementById("staff-form");
  form.elements.id.value = item.id;
  form.elements.staffId.value = item.id;
  form.elements.name.value = item.name;
  form.elements.phone.value = item.phone;
  form.elements.role.value = item.role;
  form.elements.username.value = item.username;
  form.elements.password.value = item.password;
  form.elements.active.value = String(item.active);
}

function deleteReader(id) {
  if (readerHasActiveLoan(id)) return alert("Không thể xóa độc giả đang mượn sách.");
  state.readers = state.readers.filter((item) => item.id !== id);
  persist();
  render();
}

function deleteCategory(id) {
  if (state.titles.some((item) => item.categoryId === id)) return alert("Không thể xóa chuyên ngành đang có đầu sách.");
  state.categories = state.categories.filter((item) => item.id !== id);
  persist();
  render();
}

function deleteTitle(id) {
  if (state.copies.some((item) => item.titleId === id)) return alert("Hãy xóa các bản sao thuộc đầu sách trước.");
  state.titles = state.titles.filter((item) => item.id !== id);
  persist();
  render();
}

function deleteCopy(id) {
  const copy = state.copies.find((item) => item.id === id);
  if (!copy) return;
  if (state.loans.some((item) => item.copyId === id && item.status === "borrowed")) return alert("Không thể xóa bản sao đang được mượn.");
  state.copies = state.copies.filter((item) => item.id !== id);
  syncTitleQuantity(copy.titleId);
  persist();
  render();
}

function deleteStaff(id) {
  if (currentUser().id === id) return alert("Không thể xóa tài khoản đang đăng nhập.");
  state.staff = state.staff.filter((item) => item.id !== id);
  persist();
  render();
}

function printReader(id) {
  const item = state.readers.find((entry) => entry.id === id);
  if (!item) return;
  alert(`THẺ THƯ VIỆN\nMã: ${item.id}\nHọ tên: ${item.name}\nLớp: ${item.className}\nNgày sinh: ${item.birthDate}\nGiới tính: ${item.gender}`);
}

render();

