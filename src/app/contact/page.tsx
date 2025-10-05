import Navbar from "../../components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div>
      <Navbar />
      <div className="max-w-2xl mx-auto py-10 text-center">
        <h2 className="text-3xl font-bold text-red-800">Contact Us</h2>
        <p className="text-gray-600 mt-2">
          Have questions? Let’s connect and start your fitness journey today.
        </p>

        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-md"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-md"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 border rounded-md"
          ></textarea>
          <button
            type="submit"
            className="bg-red-800 text-white px-6 py-2 rounded-md hover:bg-red-900"
          >
            Send Message
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
