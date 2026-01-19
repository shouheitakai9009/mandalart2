/**
 * 認証関連ページ用レイアウト（未ログインユーザー向け）
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50">
      {children}
    </div>
  );
}
