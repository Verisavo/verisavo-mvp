import HomeShell from "@/components/home/HomeShell";

export const metadata = {
  title: "Resources · Verisavo",
  description: "Research, case studies and guides on how teams use connected evidence to understand African markets.",
  alternates: { canonical: "/resources" },
  openGraph: { title: "Resources · Verisavo", description: "Research, case studies and guides on how teams use connected evidence to understand African markets.", url: "/resources", images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Verisavo, the intelligence layer for African markets" }] }
};

export default function Page() {
  return <HomeShell start="research" />;
}
