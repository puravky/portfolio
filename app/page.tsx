import { Mail } from "lucide-react";
import { PortfolioTabs } from "@/components/portfolio-tabs";
import { FooterMessage } from "@/components/footer-message";
import { HeroImage } from "@/components/hero-image";
import { ThemeToggle } from "@/components/theme-toggle";
import { VisitorClock } from "@/components/visitor-clock";
import { siteConfig } from "@/site-config";

export default function HomePage() {
  return (
    <main className="crib-page">
      <header className="utility-header">
        <a className="crib-mark" href="#top"><span>welcome to my</span><strong>DIGITAL CRIB</strong></a>
        <div className="header-tools"><VisitorClock /><ThemeToggle /></div>
      </header>

      <HeroImage />

      <div className="content-stage">
        <PortfolioTabs homeFooter={
          <section className="contact-footer" id="contact" aria-labelledby="contact-title">
            <div className="footer-contact-row">
              <h2 id="contact-title">Let’s build something.</h2>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail size={15} aria-hidden="true" />
                {siteConfig.email}
              </a>
            </div>
            <FooterMessage />
          </section>
        } />
      </div>
    </main>
  );
}