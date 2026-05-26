import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Madjid"; 

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-r from-indigo-500 to-purple-600">
      
      {/* Card */}
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-6 w-80 text-center transform transition duration-500 hover:scale-105 hover:shadow-purple-500/50">
        
        <div className="overflow-hidden rounded-xl">
          <Image />
        </div>

        <div className="mt-4 space-y-2">
          <Name />
          <Price />
          <Description />
        </div>

      </div>

      {/* Greeting */}
      <h3 className="mt-6 text-xl font-semibold text-white animate-pulse">
        Hello, {firstName ? firstName : "there!"}
      </h3>

      {/* Profile Image */}
      {firstName && (
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="mt-4 rounded-full border-4 border-white shadow-lg animate-bounce"
        />
      )}
    </div>
  );
}

export default App;