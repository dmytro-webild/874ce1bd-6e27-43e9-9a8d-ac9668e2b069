"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroOverlay from "@/components/sections/hero/HeroOverlay";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import FeatureCardEight from "@/components/sections/feature/FeatureCardEight";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { ShieldCheck, Wrench, DollarSign, Smartphone } from "lucide-react";

export default function TechTronexPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="aurora"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingInline
            brandName="Tech Tronex"
            navItems={[
              { name: "Services", id: "services" },
              { name: "About", id: "about" },
              { name: "Testimonials", id: "testimonials" },
              { name: "Contact", id: "contact" },
            ]}
            button={{ text: "Book Repair", href: "#contact" }}
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroOverlay
            title="Fast. Reliable. Tech Repairs Done Right."
            description="Premium phone, laptop, and electronics repair service in Northampton. Trusted by hundreds of customers for quick turnarounds, affordable pricing, and honest, professional service."
            buttons={[
              { text: "Book a Repair", href: "#contact" },
              { text: "View Services", href: "#services" },
            ]}
            buttonAnimation="slide-up"
            imageSrc="http://img.b2bpic.net/free-photo/close-up-researcher-working-with-lamp_23-2148925544.jpg"
            imageAlt="Professional tech repair services"
            showDimOverlay={true}
          />
        </div>

        <div id="about" data-section="about">
          <MetricSplitMediaAbout
            tag="About Us"
            title="Northampton’s Trusted Tech Specialists"
            description="From iPhone screen fixes to laptop diagnostics and gaming console hardware repair, Tech Tronex has built a reputation for speed, precision, and genuine customer care. Our team ensures your devices are back in your hands as quickly as possible."
            metrics={[
              { value: "15-30min", title: "Avg. Screen Repair" },
              { value: "6 Months", title: "Warranty Coverage" },
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/close-focus-angled-esd-tweezers-with-long-hair-removed-from-broken-cooler-electronic-device-service-center_346278-1805.jpg"
            imageAlt="Technician repairing a device"
            mediaAnimation="slide-up"
            metricsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>

        <div id="services" data-section="services">
          <FeatureCardOne
            title="Expert Tech Repair Services"
            description="Your local destination for high-quality electronics repair in Northampton."
            buttons={[{ text: "Get a Quote", href: "#contact" }]}
            features={[
              { title: "Phone Screen Repairs", description: "Fast, high-quality display replacements with premium components.", imageSrc: "http://img.b2bpic.net/free-photo/master-holds-new-screen-replacement-disassembled-smartphone-his-laboratory-close-up_346278-1200.jpg" },
              { title: "Battery Replacements", description: "Give your device new life with long-lasting battery upgrades.", imageSrc: "http://img.b2bpic.net/free-photo/professional-is-working-his-lab-repair-clean-smartphone-toolkit-box-with-specific-instruments-near_346278-1193.jpg" },
              { title: "Laptop & MacBook Repairs", description: "Hardware, software, and performance troubleshooting for all models.", imageSrc: "http://img.b2bpic.net/free-photo/young-male-technician-working-computer-ram_23-2147922333.jpg" },
              { title: "Virus Removal", description: "Complete software cleanup and malware protection for peace of mind.", imageSrc: "http://img.b2bpic.net/free-photo/digital-warning-sign-with-glitch-effect_84443-86140.jpg" },
              { title: "Gaming Consoles", description: "Professional repair for hardware issues and connectivity problems.", imageSrc: "http://img.b2bpic.net/free-photo/close-view-master-uses-pincher-tool-remove-sim-card-slot-from-smart-phone-while-disassembling-it_346278-1186.jpg" },
              { title: "Refurbished Phones", description: "High-quality pre-owned devices at unbeatable local prices.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-mobile-phone-with-earphones_53876-14903.jpg" },
            ]}
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
          />
        </div>

        <FeatureBorderGlow
          title="Why Choose Tech Tronex"
          description="We put your device back in action with care."
          features={[
            { icon: ShieldCheck, title: "Reliability & Trust", description: "Transparent service with 6-month warranty on most repairs." },
            { icon: Wrench, title: "Expert Technicians", description: "Certified pros who treat every device like it's their own." },
            { icon: DollarSign, title: "Fair Pricing", description: "Top-tier service without the high-end markups." },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />

        <FeatureCardEight
          title="How We Fix Your Gear"
          description="Simple steps for a seamless repair experience."
          features={[
            { title: "Drop off your device", description: "Bring your damaged tech to our Northampton shop for a free diagnosis.", imageSrc: "http://img.b2bpic.net/free-photo/man-cafe-paying-contactless-using-his-digital-watch-wrist-holding-it-close-pos_1258-245372.jpg" },
            { title: "Quick Assessment", description: "We inspect the hardware and provide a clear, honest quote.", imageSrc: "http://img.b2bpic.net/free-photo/male-dentist-grabbing-dental-explorer-dental-procedure_651396-3094.jpg" },
            { title: "Same-day repair", description: "Most repairs completed in 30 minutes with professional precision.", imageSrc: "http://img.b2bpic.net/free-photo/animated-screwdriver-with-white-background_23-2149911043.jpg" },
            { title: "Quality Guaranteed", description: "Every repair is tested and backed by our 6-month performance guarantee.", imageSrc: "http://img.b2bpic.net/free-photo/indoor-portrait-beautiful-positive-young-european-female-sitting-armchair-with-her-new-smart-phone_343059-3817.jpg" },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardThirteen
            title="What Our Customers Say"
            description="Real results from our happy Northampton community."
            testimonials={[
              { id: "1", name: "James Fallon", handle: "iPhone User", testimonial: "Quick repair within 30 mins for an iPhone charging issue and very good price. Really great service and with 6 month warranty.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/glad-millennial-girl-with-curly-hair-makes-selfie-herself-via-modern-smartphone-carries-paper-shopping-bags-enjoys-good-day-dressed-fashioable-clothes-rejoices-big-sales_273609-56034.jpg" },
              { id: "2", name: "Ali Idris Michael", handle: "Phone Owner", testimonial: "Had a lovely experience at Tech Tronex. They helped me sort out a virus on my phone. Best phone shop in town.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/cheerful-african-man-laughing-holding-tablet_176420-12568.jpg" },
              { id: "3", name: "Kevin Muntean", handle: "Battery Replacement", testimonial: "They replaced my battery very quickly and gave me a discount. Best service received from Tech Tronex.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/modern-man-using-table-couch_23-2147986088.jpg" },
            ]}
            showRating={true}
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqSplitText
            sideTitle="Frequently Asked Questions"
            sideDescription="Everything you need to know about our repair process."
            buttons={[{ text: "Contact Us", href: "#contact" }]}
            faqsAnimation="slide-up"
            useInvertedBackground={false}
            faqs={[
              { id: "1", title: "How long do repairs usually take?", content: "Most screen and battery repairs are completed in 15-30 minutes while you wait." },
              { id: "2", title: "Do you offer a warranty?", content: "Yes, we provide a 6-month warranty on most repairs to ensure your complete satisfaction." },
              { id: "3", title: "Do I need an appointment?", content: "Walk-ins are always welcome! However, you can call us to book a specific time if you're in a rush." },
              { id: "4", title: "Are your parts original?", content: "We source high-quality components that match or exceed original specifications." },
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Get In Touch"
            tagIcon={Smartphone}
            title="Ready for a Fast Repair?"
            description="Don't let a broken device slow you down. Visit Tech Tronex in Northampton or contact us for a quick quote."
            buttons={[
              { text: "Get a Free Quote", href: "#contact" },
              { text: "Call Us Now", href: "tel:01604000000" },
            ]}
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterMedia
            logoText="Tech Tronex"
            imageSrc="http://img.b2bpic.net/free-photo/seller-man-mobile-phone-professional-consultant-tech-store-shop-hold-new-smartphone-hand_627829-4965.jpg"
            columns={[
              { title: "Services", items: [{ label: "Phone Repair", href: "#" }, { label: "Laptop Repair", href: "#" }, { label: "Gaming Consoles", href: "#" }] },
              { title: "Company", items: [{ label: "About", href: "#about" }, { label: "Testimonials", href: "#testimonials" }, { label: "FAQ", href: "#faq" }] },
              { title: "Connect", items: [{ label: "Northampton, UK", href: "#" }, { label: "info@techtronex.co.uk", href: "mailto:info@techtronex.co.uk" }] },
            ]}
            copyrightText="© 2025 | Tech Tronex Northampton"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}