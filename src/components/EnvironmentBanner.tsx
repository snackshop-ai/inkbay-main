export default function EnvironmentBanner() {
  return (
    <aside
      role="status"
      aria-live="polite"
      className="inkbay-environment-banner sticky top-0 z-50 border-b border-[#8f6e3c] bg-[#f3e8d2] px-3 pb-2 text-center text-sm text-[#3d3021]"
    >
      <strong className="mr-1">BẢN XEM THỬ GIAO DIỆN</strong>
      <span>
        Pi Login dùng để thử nhận diện trong Sandbox; backend chưa xác minh danh tính. Số dư, quyền
        đọc, vai trò và giao dịch vẫn là dữ liệu mô phỏng, không có giá trị thực.
      </span>
    </aside>
  );
}
