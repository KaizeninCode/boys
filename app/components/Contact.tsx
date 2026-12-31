import React from "react";
import { MdOutlineEmail } from "react-icons/md";

const Contact = () => {
  return (
    <section
      className="flex-1 bg-white opacity-70 lg:px-12 px-4 lg:py-4 flex items-center justify-start"
      id="contact"
    >
        <h1 className="lg:text-5xl text-xl font-marcellus  text-black w-fit lg:p-4 p-2 rounded-lg mr-auto">
          Contact Us
        </h1>
        <div className="text-black flex justify-between items-center md:gap-4 gap-2">
          <MdOutlineEmail/>
          <p className="md:text-2xl text-lg text-black">info@boyscbo.co.ke</p>
          {/* <h1 className="text-4xl font-bold">Email</h1> */}
        </div>
      <div className="space-y-4 flex flex-col items-center justify-center">
      </div>
    </section>
  );
};

export default Contact;
