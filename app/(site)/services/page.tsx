import ServicesView from "@/components/ServicesView";
import { getServices } from "@/sanity/lib/queries";

export const revalidate = 60;

export default async function ServicesPage() {
  const services = await getServices();
  return <ServicesView services={services} />;
}