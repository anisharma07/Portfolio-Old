import { useState } from "react";
import { sendContactForm } from "../../../lib/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const submitForm = async () => {
    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.subject === "" ||
      formData.message === ""
    ) {
      alert("Please fill in all fields");
      return;
    }
    if (!isValidEmail(formData.email)) {
      alert("Please enter a valid email address");
      return; // Stop the function if the email is invalid
    }
    setIsLoading(true);
    try {
      await sendContactForm(formData);
      toast.success("Message sent!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Failed to send message!", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    setIsLoading(false);
  };
  return (
    <div className="flex flex-col gap-5 w-full max-w-[600px] mx-auto xl:w-1/2 bg-bg2 border border-background p-6 rounded-lg shadow-md mb-12 lg:mb-0 text-text-light">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text">
          Name:
        </label>
        <input
          type="text"
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
          }}
          value={formData.name}
          id="name"
          name="name"
          className="mt-1 block w-full rounded-sm p-2 h-[40px] xl:h-[50px] bg-background shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-xs sm:text-sm"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
          }}
          className="mt-1 block w-full rounded-sm p-2 h-[40px] xl:h-[50px] bg-background shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-xs sm:text-sm"
        />
      </div>
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-text"
        >
          Subject:
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={(e) => {
            setFormData({ ...formData, subject: e.target.value });
          }}
          className="mt-1 block w-full rounded-sm p-2 h-[40px] xl:h-[50px] bg-background shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-xs sm:text-sm"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-text"
        >
          Message:
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
          }}
          className="mt-1 h-[120px] xl:h-[200px] block w-full rounded-sm p- bg-background shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-xs sm:text-sm p-2"
        />
      </div>
      <button
        type="submit"
        onClick={submitForm}
        className="w-[100px] ml-auto inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-sm text-white bg-primary hover:bg-[#e68830] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        <p className={` ${isLoading ? "hidden" : "block"}`}>Submit</p>
        <div className={`loader ${isLoading ? "block" : "hidden"}`}></div>
      </button>
    </div>
  );
};

export default ContactForm;
