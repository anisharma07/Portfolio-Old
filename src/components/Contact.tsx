import Heading from "./UI/Heading";
import ContactForm from "./UI/ContactForm";
import ContactInfo from "./UI/ContactInfo";
const Contact = () => {
  return (
    <div
      id="contact"
      className="w-full min-h-screen bg-bg2 p-4 lg:p-10 relative"
    >
      <Heading heading="Contact" />
      <div className="w-full h-[35px]"></div>
      <div className="flex flex-col xl:flex-row w-full gap-8">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;
