import Navbar from "../../components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto text-center py-10">
        <h2 className="text-3xl font-bold text-red-800">About PowerGym</h2>
        <p className="text-gray-600 mt-4">
          PowerGym is dedicated to empowering people through fitness. Our mission is to help
          individuals achieve their best selves through professional training, discipline,
          and motivation.
        </p>
        <img
          src="/coach.jpg"
          alt="Our Coach"
          className="w-full h-72 object-cover rounded-lg shadow-lg mt-6"
        />
      </div>
      <Footer />
    </div>
  );
};

export default About;
