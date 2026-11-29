import React from "react";
import MinorBanner from "../shared/components/banner/MinorBanner";
import banner from "../shared/img/close-up-hands-holding-tickets.jpg";
import HeadingHtml from "../shared/components/htmlText/HeadingHtml";
import ParaHtml from "../shared/components/htmlText/ParaHtml";
import OrderHtml from "../shared/components/htmlText/OrderHtml";

const Policy = () => {
  return (
    <>
      <MinorBanner banner={banner} title="Privacy &amp; Website Policy" />
      <div className="container my-5">
        <div className="html-text-box">
          <HeadingHtml heading="1. Privacy Policy Overview" />
          <ParaHtml
            paras={[
              "At <strong>Ivaas Outsourcing</strong>, we respect your privacy and are committed to protecting the personal information you share with us when exploring our website or requesting immigration and visa consultation services.",
              "This policy explains what information we collect, how we use and safeguard it, and your rights when interacting with our services.",
            ]}
          />
        </div>

        <div className="html-text-box">
          <HeadingHtml heading="2. Information We Collect" />
          <ParaHtml
            paras={[
              "When you contact us by phone, WhatsApp, or email for a visa or immigration assessment, we may collect:",
            ]}
          />
          <OrderHtml
            isOrder={false}
            orderList={[
              "Your name, phone number, email address, and preferred destination country.",
              "Academic, employment, travel history, and eligibility details voluntarily provided for visa assessment.",
              "Supporting documentation required to evaluate or prepare your visa application.",
            ]}
          />
        </div>

        <div className="html-text-box">
          <HeadingHtml heading="3. How We Use Your Information" />
          <OrderHtml
            isOrder={false}
            orderList={[
              "To evaluate your <strong>eligibility</strong> for PR, study, tourist, dependent, or business visas.",
              "To communicate <strong>consultation updates</strong>, checklists, and application guidance.",
              "To maintain <strong>accurate documentation records</strong> and improve our client support.",
              "We <strong>never sell, rent, or trade</strong> your personal information to third parties.",
            ]}
          />
        </div>

        <div className="html-text-box">
          <HeadingHtml heading="4. Data Security &amp; Third-Party Links" />
          <ParaHtml
            paras={[
              "We take reasonable <strong>administrative and technical measures</strong> to protect your documents and contact details against unauthorized access or disclosure.",
              "Our website includes links to external platforms such as <strong>WhatsApp and Instagram</strong> for convenient communication. Once you leave our website, their respective privacy policies apply.",
            ]}
          />
        </div>

        <div className="html-text-box">
          <HeadingHtml heading="5. Consultation Disclaimer" />
          <ParaHtml
            paras={[
              "Ivaas Outsourcing provides <strong>professional immigration guidance</strong>, documentation assistance, and application filing support. <strong>Final visa decisions, processing times, and approvals</strong> remain solely at the discretion of the respective government immigration authorities and embassies.",
            ]}
          />
        </div>

        <div className="html-text-box">
          <HeadingHtml heading="6. Contact Us Regarding This Policy" />
          <ParaHtml
            paras={[
              "If you have any questions about this Privacy &amp; Website Policy or wish to update or remove your information, please reach us at:",
            ]}
          />
          <OrderHtml
            isOrder={false}
            orderList={[
              "<strong>Phone / WhatsApp:</strong> +91-9769601410",
              "<strong>Email:</strong> info@ivaasoutsourcing.com",
              "<strong>Offices:</strong> Delhi, India &amp; Toronto, Canada",
            ]}
          />
        </div>
      </div>
    </>
  );
};

export default Policy;
