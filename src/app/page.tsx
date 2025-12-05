"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlayBottomSplit from '@/components/sections/hero/HeroOverlayBottomSplit';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import ProductCardSeven from '@/components/sections/product/ProductCardSeven';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import ContactMedia from '@/components/sections/contact/ContactMedia';
import FooterSplit from '@/components/sections/footer/FooterSplit';
import { Instagram, Twitter, Music, Headphones, Mail, Phone, MapPin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="large"
      sizing="largeSizeExtraLargeSpacing"
      background="plain"
      cardStyle="spotlight"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="minimal"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="1USE"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Artists", id: "artists" },
            { name: "Tracks", id: "tracks" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlayBottomSplit
          title="Raw Beats. Pure Energy. Hip Hop & Trap Culture."
          description="Experience the cutting edge of hip hop and trap music. Discover emerging artists pushing boundaries and redefining the sound."
          buttons={[
            { text: "Discover Artists", href: "artists" },
            { text: "Listen Now", href: "tracks" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950031728-7lssus8m.jpg"
          imageAlt="Hip hop artist performing on stage"
          showDimOverlay={true}
          ariaLabel="1USE hip hop and trap music landing hero section"
        />
      </div>

      <div id="artists" data-section="artists">
        <TeamCardTwo
          title="Featured Artists"
          description="Meet the talented hip hop and trap artists breaking through the industry"
          tag="Our Collective"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          gridVariant="uniform-all-items-equal"
          useInvertedBackground="noInvert"
          members={[
            {
              id: "1",
              name: "MC Flow",
              role: "Hip Hop Artist",
              description: "Delivering hard-hitting bars with conscious lyricism and street credibility.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950032582-132b4hc5.jpg",
              imageAlt: "MC Flow hip hop artist",
              socialLinks: [
                { icon: Instagram, url: "https://instagram.com" },
                { icon: Twitter, url: "https://twitter.com" }
              ]
            },
            {
              id: "2",
              name: "Queen Beats",
              role: "Trap Vocalist",
              description: "Commanding the trap scene with distinctive hooks and powerful vocals.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950033260-19n430op.jpg",
              imageAlt: "Queen Beats trap artist",
              socialLinks: [
                { icon: Instagram, url: "https://instagram.com" },
                { icon: Music, url: "https://spotify.com" }
              ]
            },
            {
              id: "3",
              name: "DJ Thunder",
              role: "Producer & DJ",
              description: "Creating innovative trap beats and experimental hip hop production.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950034077-gjdjg2rl.jpg",
              imageAlt: "DJ Thunder producer",
              socialLinks: [
                { icon: Instagram, url: "https://instagram.com" },
                { icon: Headphones, url: "https://soundcloud.com" }
              ]
            },
            {
              id: "4",
              name: "Trap King",
              role: "Trap Producer",
              description: "Engineering the future of trap music with cutting-edge sound design.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950034935-wdu0omjd.jpg",
              imageAlt: "Trap King music producer",
              socialLinks: [
                { icon: Instagram, url: "https://instagram.com" },
                { icon: Music, url: "https://youtube.com" }
              ]
            }
          ]}
        />
      </div>

      <div id="tracks" data-section="tracks">
        <ProductCardSeven
          title="Latest Tracks"
          description="Explore our hottest hip hop and trap releases"
          tag="New Music"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          gridVariant="uniform-all-items-equal"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "1",
              name: "Rise Up",
              price: "MC Flow",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950035540-10wmevnk.jpg",
              imageAlt: "Rise Up track cover"
            },
            {
              id: "2",
              name: "Electric Flow",
              price: "Queen Beats",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950035540-10wmevnk.jpg",
              imageAlt: "Electric Flow track cover"
            },
            {
              id: "3",
              name: "Thunder Strike",
              price: "DJ Thunder",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950035540-10wmevnk.jpg",
              imageAlt: "Thunder Strike track cover"
            },
            {
              id: "4",
              name: "Trap Dynasty",
              price: "Trap King",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950035540-10wmevnk.jpg",
              imageAlt: "Trap Dynasty track cover"
            },
            {
              id: "5",
              name: "Beat Drop",
              price: "DJ Thunder",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950035540-10wmevnk.jpg",
              imageAlt: "Beat Drop track cover"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "1USE is the hub for " },
            { type: "text", content: "authentic hip hop and trap music" },
            { type: "text", content: " in the modern era" }
          ]}
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Learn More", href: "contact" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          cardTitle="Trusted by thousands of hip hop and trap music fans worldwide"
          cardTag="Fan Community"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Alex Johnson",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950036245-zl7jphea.jpg"
            },
            {
              id: "2",
              name: "Maria Garcia",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950036994-v5kcfpr0.jpg"
            },
            {
              id: "3",
              name: "Tyler Chen",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950037527-al9uncu9.jpg"
            },
            {
              id: "4",
              name: "Jordan Smith",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950038175-gvbjohtq.jpg"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764950038890-u27skkd3.jpg"
          imageAlt="Professional recording studio setup"
          buttons={[
            { text: "Book Now", href: "https://example.com" },
            { text: "Get in Touch", href: "https://example.com" }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSplit
          logoText="1USE"
          title="Experience the raw energy of hip hop and trap culture"
          columns={[
            {
              title: "Platform",
              items: [
                { label: "Artists", href: "artists" },
                { label: "Tracks", href: "tracks" },
                { label: "About", href: "about" }
              ]
            },
            {
              title: "Community",
              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "YouTube", href: "https://youtube.com" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Contact", href: "/contact" }
              ]
            }
          ]}
          contactItems={[
            { icon: Mail, text: "contact@1use.com" },
            { icon: Phone, text: "(555) 123-4567" },
            { icon: MapPin, text: "Hip Hop City, Urban Culture Hub" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}