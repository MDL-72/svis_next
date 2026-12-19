import EditorialHeader from "@/components/editorial/header";
import EditorialFooter from "@/components/editorial/footer";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="site b full-site svis-editorial">
      <EditorialHeader />
      <main id="main-content">{children}</main>
      <EditorialFooter />
    </div>
  );
}
