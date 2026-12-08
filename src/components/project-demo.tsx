import type { ProjectId } from "@/lib/site";
import { AnalyticsDemo } from "./demos/analytics-demo";
import { BookingDemo } from "./demos/booking-demo";
import { ProductConfigurator } from "./demos/product-configurator";
import { PropertyViewer } from "./demos/property-viewer";

export function ProjectDemo({ id }: { id: ProjectId }) {
  switch (id) {
    case "configurator":
      return <ProductConfigurator />;
    case "analytics":
      return <AnalyticsDemo />;
    case "booking":
      return <BookingDemo />;
    case "property":
      return <PropertyViewer />;
  }
}
