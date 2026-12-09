export default function EnvironmentBanner() {
  return (
    <aside
      role="status"
      aria-live="polite"
      className="inkbay-environment-banner sticky top-0 z-50 border-b border-[#8f6e3c] bg-[#f3e8d2] px-3 pb-2 text-center text-sm text-[#3d3021]"
    >
      <strong className="mr-1">BẢN DEMO CÔNG KHAI</strong>
      <span>Các thao tác chỉ mô phỏng; chưa xác thực danh tính hoặc giao dịch Pi.</span>
    </aside>
  );
}
