import LikeCounter from '@/components/LikeCounter';

export default function ConunterPage() {
    return (
    <div style={{ padding: '20px' }}>
      <h1>카운터 전용 페이지입니다</h1>
      <p>여기는 Next.js의 서버 컴포넌트가 그려주는 영역이에요.</p>
      <hr />
      
      {/* 우리가 만든 React 컴포넌트(클라이언트 컴포넌트) 호출 */}
      <LikeCounter title="Next.js에서 쓰는 좋아요" initCount={10} />
    </div>        
    )
}