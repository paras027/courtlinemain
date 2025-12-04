import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-[#FFFAEB] py-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8 lg:p-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-black mb-8 text-center">
            Terms and Conditions
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-sm text-gray-500 mb-8">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">1. Acceptance of Terms</h2>
              <p className="mb-4">
                By accessing and using Courtline Club's facilities, services, and website, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">2. Facility Usage</h2>
              <h3 className="text-lg font-medium text-black mb-2">2.1 Court Booking</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Court bookings must be made in advance through our website or at the facility</li>
                <li>Bookings are subject to availability and confirmation</li>
                <li>Players must arrive on time; late arrivals may result in reduced playing time</li>
                <li>Courts must be vacated promptly at the end of the booked session</li>
              </ul>

              <h3 className="text-lg font-medium text-black mb-2">2.2 Cancellation Policy</h3>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Cancellations must be made at least 24 hours in advance for a full refund</li>
                <li>Cancellations within 24 hours are subject to a 50% cancellation fee</li>
                <li>No-shows will be charged the full booking amount</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">3. Membership</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Membership fees are non-refundable and non-transferable</li>
                <li>Members must present valid membership cards when using facilities</li>
                <li>Membership privileges may be suspended for violation of club rules</li>
                <li>Annual memberships automatically renew unless cancelled 30 days prior to expiration</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">4. Code of Conduct</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Appropriate tennis attire and non-marking shoes are required on courts</li>
                <li>Respectful behavior towards staff, members, and guests is mandatory</li>
                <li>Smoking, alcohol consumption, and inappropriate language are prohibited</li>
                <li>Children under 16 must be supervised by an adult at all times</li>
                <li>Mobile phones should be on silent mode in playing areas</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">5. Safety and Liability</h2>
              <h3 className="text-lg font-medium text-black mb-2">5.1 Assumption of Risk</h3>
              <p className="mb-4">
                Tennis is a physical activity that involves inherent risks. By using our facilities, you acknowledge and assume all risks associated with tennis and related activities.
              </p>

              <h3 className="text-lg font-medium text-black mb-2">5.2 Limitation of Liability</h3>
              <p className="mb-4">
                Courtline Club shall not be liable for any injuries, accidents, or damages occurring on the premises. Users participate at their own risk and are responsible for their own safety and that of their guests.
              </p>

              <h3 className="text-lg font-medium text-black mb-2">5.3 Insurance</h3>
              <p className="mb-4">
                We strongly recommend that all users maintain adequate personal insurance coverage for sports-related activities.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">6. Events and Programs</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Event registrations are subject to availability and payment</li>
                <li>Event schedules may change due to weather or other circumstances</li>
                <li>Refunds for cancelled events will be processed within 7-10 business days</li>
                <li>Participants must meet skill level requirements for competitive events</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">7. Privacy Policy</h2>
              <p className="mb-4">
                We collect and use personal information in accordance with our Privacy Policy. By using our services, you consent to the collection and use of your information as described in our Privacy Policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">8. Payment Terms</h2>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>All fees must be paid in advance unless otherwise arranged</li>
                <li>We accept cash, credit cards, and digital payments</li>
                <li>Returned checks will incur a processing fee</li>
                <li>Outstanding balances may result in suspension of privileges</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">9. Intellectual Property</h2>
              <p className="mb-4">
                All content on our website, including logos, text, images, and designs, are the property of Courtline Club and are protected by copyright and trademark laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">10. Modifications</h2>
              <p className="mb-4">
                Courtline Club reserves the right to modify these Terms and Conditions at any time. Changes will be posted on our website and take effect immediately upon posting.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">11. Termination</h2>
              <p className="mb-4">
                We reserve the right to terminate or suspend access to our facilities and services for violation of these terms or inappropriate conduct.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-black mb-4">12. Contact Information</h2>
              <p className="mb-2">
                For questions about these Terms and Conditions, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p><strong>Courtline Club</strong></p>
                <p>Next to Tata Tower, Gill Avenue, Kansal</p>
                <p>SAS Nagar, Punjab</p>
                <p>Phone: +91 98765XXXXX</p>
                <p>Email: letsplay@courtline.club</p>
              </div>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-500 text-center">
                By using Courtline Club's facilities and services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;