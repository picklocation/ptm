// Staff pages (sign-in, sign-out and the portal) are never for search engines.
export const metadata = { robots: { index: false, follow: false } };
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
