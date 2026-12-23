import PackagesDetails from "./PackagesDetails";

export default async function PackageDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PackagesDetails id={id} />;
}