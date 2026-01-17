// 사용자 커스텀 페이지 (좌측: 모바일 청첩장 미리보기, 우측: 커스텀 UI)
import Preview from './Preview';

export default function Custom() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <div style={{ flex: 1, border: '1px solid #eee', padding: 16 }}>
        <Preview />
      </div>
      <div style={{ flex: 1, border: '1px solid #eee', padding: 16 }}>
        <div>커스텀 UI (배경, 폰트 등 실시간 반영)</div>
      </div>
    </div>
  );
}
