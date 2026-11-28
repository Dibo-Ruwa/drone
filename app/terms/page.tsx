import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing Diboruwa's delivery and logistics services, including drone-enabled delivery, and related websites, forms, and communications.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      summary="These terms apply to Diboruwa’s delivery and logistics services, including drone-enabled deliveries, and to our related website, forms, and communications."
    >
      <h2>1. About these terms</h2>
      <p>
        These Terms of Service are between you and Diboruwa Home Services
        (“Diboruwa,” “we,” or “us”). They apply to our delivery and logistics
        services, including drone-enabled delivery, and to the Diboruwa
        website, forms, applications, and related communications. They apply
        to customers, senders, recipients, business customers, partners, and
        website users. If you act for an organization, you confirm that you
        have authority to bind it to these terms.
      </p>

      <h2>2. Delivery services and availability</h2>
      <p>
        Diboruwa provides and coordinates delivery and logistics services,
        including drone-enabled deliveries where used. A delivery may be
        carried out by Diboruwa or an authorized operating partner using the
        delivery method selected for the service.
      </p>
      <p>
        Service availability depends on the delivery location, route,
        operating capacity, weather, equipment, safety requirements, and
        applicable laws and approvals. A service may not be available in every
        area or at every time. An inquiry, quote request, or early-access
        submission is not an accepted order or a guarantee of service.
      </p>

      <h2>3. Requests, orders, fees, and delivery details</h2>
      <p>
        A delivery request becomes an accepted order only when Diboruwa
        confirms it. The confirmation, quote, or agreement for an order may
        specify the sender, recipient, accepted items, pickup and delivery
        locations, delivery method, timing, price, payment, cancellation
        terms, and other details. Those order-specific details supplement
        these Terms and govern the particular order if they conflict with
        these general Terms.
      </p>
      <p>
        Delivery times and route estimates are estimates unless we expressly
        confirm a guaranteed time in writing. Fees, payment deadlines,
        cancellations, and refunds are as stated in the accepted order or
        agreement and remain subject to mandatory legal rights.
      </p>

      <h2>4. Sender, customer, and recipient responsibilities</h2>
      <p>
        You must provide accurate contact, pickup, delivery, and item
        information, keep it current, and promptly tell us about changes. A
        sender or customer must have the right to tender the item and arrange
        access to pickup and delivery locations. You are responsible for
        ensuring the item is lawful to transport, correctly described, and
        safely packaged as required for the service.
      </p>
      <p>
        Do not request transport of an unlawful, prohibited, dangerous, or
        restricted item. Unless we expressly agree otherwise in writing,
        Diboruwa provides the delivery service and is not the seller of goods
        supplied by a merchant or other sender. The seller or sender remains
        responsible for the goods and their description.
      </p>
      <p>Recipients must provide any delivery information reasonably required and:</p>
      <ul>
        <li>be available at the confirmed delivery location or follow the delivery instructions;</li>
        <li>ensure the location is accessible and safe for the selected delivery method; and</li>
        <li>follow any safety directions provided by Diboruwa or its operating partner.</li>
      </ul>

      <h2>5. Drone operations and safety</h2>
      <p>
        Drone deliveries are conducted only where permitted and subject to
        applicable aviation rules, airspace restrictions, operating approvals,
        weather, and safety requirements. A planned delivery may be delayed,
        rerouted, declined, or cancelled when conditions make it unsafe,
        unlawful, or impracticable.
      </p>
      <p>
        Never approach, touch, obstruct, or interfere with a drone, delivery
        device, or other operational equipment. Keep people, pets, and
        property clear of the designated delivery area and follow the
        instructions provided for that delivery. If equipment is damaged or
        an incident occurs, keep clear and contact Diboruwa; contact emergency
        services when immediate assistance is needed.
      </p>

      <h2>6. Website use and third-party services</h2>
      <p>
        You must use our website and services lawfully and provide information
        that is accurate to the best of your knowledge. You must not
        impersonate another person, submit malicious code or spam, attempt
        unauthorized access, disrupt a service, interfere with operational
        equipment, or use the services to transport prohibited items.
      </p>
      <p>
        The website and its text, design, branding, and other materials are
        owned by or used with permission by Diboruwa Home Services. The
        website may link to third-party platforms, merchants, or service
        providers. Those parties control their own products and services and
        are responsible for their terms, privacy practices, and content.
      </p>

      <h2>7. Privacy, service limitations, and liability</h2>
      <p>
        Our handling of personal information is described in the{" "}
        <a href="/privacy">Privacy Policy</a>. Delivery and logistics services
        are subject to operating conditions, safety requirements, and
        applicable law. We do not guarantee uninterrupted website access or
        that every route, delivery method, or requested time will be available.
      </p>
      <p>
        To the extent permitted by applicable law, Diboruwa Home Services is
        not responsible for indirect or consequential loss, or loss of profit,
        revenue, opportunity, or data, arising from use of a website or
        service. Nothing in these Terms excludes or limits liability or
        statutory rights that cannot lawfully be excluded or limited,
        including liability for death or personal injury caused by
        negligence, fraud, or wilful misconduct.
      </p>

      <h2>8. Changes and governing law</h2>
      <p>
        We may update these terms by posting a revised version on this page.
        The “Last updated” date shows when the current version was prepared.
        We will provide any notice required by law for material changes.
      </p>
      <p>
        These terms are governed by the laws of Nigeria. Subject to any
        mandatory rights under applicable law, disputes about these Terms or
        a Diboruwa service are subject to the jurisdiction of the competent
        courts in Nigeria.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about these Terms can be sent to{" "}
        <a href="mailto:info@diboruwa.com">info@diboruwa.com</a>, or by post
        to Diboruwa Home Services, Office 4, SUG Secretariat, BUK New Campus,
        Bayero University Kano, Kano State, Nigeria.
      </p>
    </LegalPage>
  );
}
