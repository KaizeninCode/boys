import React from "react";

const Testimonials = () => {
  const images = [
    {
      classname: "bg-gallery-1",
      description: "CSR 1",
    },
    {
      classname: "bg-gallery-2",
      description: "CSR 2",
    },
    {
      classname: "bg-gallery-3",
      description: "CSR 3",
    },
    {
      classname: "bg-gallery-4",
      description: "CSR 4",
    },
  ];

  return (
    <section
      id="testimonials"
      className="flex-1 min-h-screen opacity-70 lg:px-12 px-6 lg:py-4"
    >
      <h1 className="lg:text-5xl text-xl mx-auto my-8 font-marcellus lg:mb-8 mb-4 bg-white text-black w-fit lg:p-4 p-2 rounded-lg">
        Gallery
      </h1>

      <div className="flex max-md:flex-col gap-8 ">
        {images.map((images, i) => (
          <div
            className={`rounded-xl w-full aspect-square ${images.classname} bg-cover bg-center hover:scale-105 duration-700 ease-in-out transition-all`}
            key={i}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
