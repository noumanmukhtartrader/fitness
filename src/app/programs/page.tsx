import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const Programs = () => {
  return (
    <div>
      <Navbar />
      <div className="p-10 text-center">
        <h2 className="text-3xl font-bold text-red-800">Training Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 border rounded-lg shadow bg-white">
            <img
              src="/personal.jpg"
              alt="Personal Training"
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="font-bold text-xl">Personal Training</h3>
            <p className="text-gray-600 mt-2">
              Get personalized workout plans designed by certified trainers.
            </p>
          </div>

          <div className="p-6 border rounded-lg shadow bg-white">
            <img
              src="/nutrition.jpg"
              alt="Nutrition Plans"
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="font-bold text-xl">Nutrition Guidance</h3>
            <p className="text-gray-600 mt-2">
              Healthy eating plans to complement your fitness journey.
            </p>
          </div>

          <div className="p-6 border rounded-lg shadow bg-white">
            <img
              src="/group.jpg"
              alt="Group Fitness"
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="font-bold text-xl">Group Fitness</h3>
            <p className="text-gray-600 mt-2">
              Fun and energetic group classes to stay motivated.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Programs;
