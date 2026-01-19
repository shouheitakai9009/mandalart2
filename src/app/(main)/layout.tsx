/**
 * メインアプリ用レイアウト（ログイン済みユーザー向け）
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* TODO: Header コンポーネントを追加 */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
