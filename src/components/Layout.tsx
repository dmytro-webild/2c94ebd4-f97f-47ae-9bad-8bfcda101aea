import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="health" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Blalock Medical"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Patient Info",
              href: "#faq"
            },
            {
              name: "Clinic Hours",
              href: "#contact"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Call Clinic",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="health" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Blalock Medical"
          offices={[
            "1304 Blalock Rd # C, Houston, TX 77055",
            "Blalock Shopping Center"
          ]}
          columns={[
            {
              title: "Clinic",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Hours",
              links: [
                {
                  text: "Mon-Thu: 9 AM–8 PM",
                  href: "#contact"
                },
                {
                  text: "Fri: 9 AM–2 PM",
                  href: "#contact"
                },
                {
                  text: "Sat: 9 AM–12 PM",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact Us",
              links: [
                {
                  text: "+1 713-461-4171",
                  href: "tel:+17134614171"
                },
                {
                  text: "info@blalockmedical.com",
                  href: "mailto:info@blalockmedical.com"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Blalock Medical. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/low-angle-view-skyscraper_1252-1150.jpg"
          imageAlt="Blalock Medical clinic exterior in Spring Branch Houston"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}
