import React from "react";
const About = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-16">
        {/* Left side - Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center order-1 md:order-1">
          <img
            src="/book.jpg"
            alt="About Us"
            className="rounded-2xl shadow-lg w-96 h-auto"
          />
        </div>

        {/* Right side - Text */}
        <div className="w-full md:w-1/2 mt-5 md:mt-20 px-6 order-2 md:order-2">
          <h1 className="text-4xl font-bold mb-6">
            About <span className="text-pink-500">Us</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            We are passionate about making learning accessible and enjoyable for
            everyone. Our platform brings together a wide variety of courses,
            books, and resources to help you grow your skills every day. Whether
            you are a student, professional, or lifelong learner, we’ve got
            something valuable for you.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            With expert guidance and an engaging community, we ensure that
            knowledge is shared, curiosity is encouraged, and growth never
            stops.
          </p>
          <button className="btn btn-secondary">Learn More</button>
        </div>
      </div>
    </>
  );
};

export default About;
