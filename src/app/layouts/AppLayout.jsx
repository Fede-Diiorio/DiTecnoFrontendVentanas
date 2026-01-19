import { AppRoutes } from "@/app/routes";
import { ScrollToTop, Header, Footer } from "@/components";

export const AppLayout = () => {
  return (
    <main>
      <ScrollToTop />
      <Header />
      <AppRoutes />
      <Footer />
    </main>
  );
};
