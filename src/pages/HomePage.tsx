import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="Spring Branch • Houston, TX"
        brand="Blalock Medical"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Trusted Medical Care in Houston"
          description="Blalock Medical provides patient-centered care and wellness services for Spring Branch residents."
          primaryButton={{
            text: "Explore Services",
            href: "#services"
          }}
          readoutValue={12}
          readoutUnit="Years"
          readoutCaption="Providing local care in Spring Branch since 2014"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Spring Branch Care"
          title="Clear, accessible care in Houston"
          items={[
            {
              label: "Routine exams",
              title: "Comprehensive Wellness Examinations",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-medical-arrangement_23-2148506701.jpg",
              imageAlt: "Flat lay medical arrangement",
              description: "Thorough physical health evaluations to track wellness and catch potential issues early."
            },
            {
              label: "General consultations",
              title: "Personalized Consultation Services",
              imageSrc: "https://img.b2bpic.net/free-photo/elderly-woman-waits-hospital-bed_482257-108925.jpg",
              imageAlt: "Elderly woman waits on hospital bed",
              description: "Direct medical advice and guidance tailored to your individual health requirements."
            },
            {
              label: "Preventative care",
              title: "Proactive Health Screening Options",
              imageSrc: "https://img.b2bpic.net/free-photo/vacutainers-test-tubes-tray-science-laboratory_482257-18208.jpg",
              imageAlt: "Vacutainers and test tubes on tray in science laboratory",
              description: "Essential health screenings and checkups designed to protect long-term community health."
            },
            {
              label: "Community health",
              title: "Dedicated Spring Branch Family Care",
              imageSrc: "https://img.b2bpic.net/free-photo/brown-concrete-building-clear-blue-sky_250224-217.jpg",
              imageAlt: "Brown concrete building and clear blue sky",
              description: "Quality, patient-centered care for families and individuals in the local Houston area."
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Practical Details"
          title="Before your visit"
          items={[
            {
              title: "What are your clinic hours?",
              description: "We are open Monday through Thursday 9 AM–8 PM, Friday 9 AM–2 PM, and Saturday 9 AM–12 PM. We are closed on Sundays."
            },
            {
              title: "Where is Blalock Medical located?",
              description: "Find us at 1304 Blalock Rd # C, Houston, TX 77055, inside the Blalock Shopping Center in Spring Branch."
            },
            {
              title: "How do I reach the front desk?",
              description: "Call us directly at +1 713-461-4171 to speak with our staff about primary care services or general visit inquiries."
            },
            {
              title: "What consultation options and care services are available?",
              description: "We offer general healthcare services including routine wellness checks starting from $65 and medical consultations starting from $85."
            },
            {
              title: "Is parking accessible at the clinic?",
              description: "Ample free parking is located directly outside our entrance in the Blalock Shopping Center for easy access."
            },
            {
              title: "What should I bring to my first appointment?",
              description: "Please bring a valid photo identification card, any current medication details, and your primary health insurance information if applicable."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Contact Blalock Medical Today"
          submitText="Send Message"
          successText="Thank you. Our team will get back to you promptly."
          readout="Houston, TX 77055"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Subject or Reason",
            message: "Message"
          }}
        />
      </div>
    </>
  );
}
