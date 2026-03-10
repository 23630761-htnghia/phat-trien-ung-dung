# Phát triển ứng dụng

## Bài tập: Vibe Coding 1

## Thông tin cá nhân
- Họ và Tên: Hoàng Trọng Nghĩa
- MSSV: 23630761

### Cấu trúc
- `vibe-coding1/part1`: phiên bản MVP
- `vibe-coding1/part2`: phiên bản mở rộng

## Tech stack
- FastAPI
- SQLite
- HTML/CSS
- SQLAlchemy

## Chức năng Part 1
- Add student
- View student list
- Edit student
- Delete student

## Chức năng Part 2
- Add class
- Student belongs to a class
- Search by name
- Statistics
- Export CSV

## Cách chạy
### Part 1
```bash
cd vibe-coding1/part1
pip install -r requirements.txt
uvicorn main:app --reload
```

### Part 2
```bash
cd vibe-coding1/part2
pip install -r requirements.txt
uvicorn main:app --reload
```