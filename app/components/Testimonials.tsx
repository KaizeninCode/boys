import React from "react";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="flex-1 min-h-screen opacity-70 lg:px-12 px-6 lg:py-4"
    >
      <h1 className="lg:text-5xl text-xl mx-auto my-8 font-marcellus lg:mb-8 mb-4 bg-white text-black w-fit lg:p-4 p-2 rounded-lg">
        Testimonials
      </h1>

      

      {/* ROW 1 */}
      <div className="flex-1 flex max-md:flex-col gap-4 my-4">
        <div className="border-white flex max-md:flex-col gap-4 rounded-xl md:w-1/2">
          <div className="border border-white rounded-xl md:w-1/2 p-8 flex flex-col justify-center items-end gap-8">
            <p className="text-xl">
              I am in my final year of study pursuing a Bachelors Degree in Computer Science through support in my education and career guidance from BOYS. Many thanks for holding the ladder for me.
            </p>
            <em className="italic text-sm">
              Zac - Maseno University
            </em>
          </div>
          <div className="border border-white rounded-xl md:w-1/2 aspect-square p-8 flex flex-col justify-center items-end gap-8">
            <p className="text-xl">
              When all hope seemed lost and I was almost resigned to becoming a school dropout, BOYS came through for me at the eleventh hour. Today, I am comfortably settled in Senior School, with renewed hope for my future.
            </p>
            <em className="italic text-sm">
              Israel - Kakamega School
            </em>
          </div>
        </div>
        <div className="border-white border rounded-xl md:w-1/2 p-8 flex flex-col justify-center items-end gap-8">
          <p className="text-xl">
            I am sincerely grateful to BOYS for giving me this opportunity and making it possible for me to continue with my education. I pray that the organisation continues to grow and reaches many more boys who, like me, may be on the verge of giving up because of circumstances beyond their control. Thank you, BOYS, for restoring my hope and giving me a reason to believe in a brighter future.
          </p>
          <em className="italic text-sm">
            Allan - Graduate, Maseno University
          </em>
        </div>
        
      </div>

      {/* ROW 2 */}
      <div className="flex-1 flex max-md:flex-col gap-4 my-4">
        <div className="border-white border rounded-xl md:w-1/2 p-8 flex flex-col justify-center items-end gap-8">
          <p className="text-xl">
            They say it is darkest before dawn. When it was all dark with hopes
            gone, BOYS brought light at the end of the tunnel after my Kenya
            Junior Secondary Education Assessment (KJSEA) in Odhuro Primary and
            now I am a Grade 9 student at Nyagondo Senior School. I remain
            forever indebted.
          </p>
          <em className="italic text-sm">
            Esdor - Nyagondo Senior School, Gem
          </em>
        </div>
        <div className="border-white flex max-md:flex-col gap-4 rounded-xl md:w-1/2">
          <div className="border border-white rounded-xl md:w-1/2 p-8 flex flex-col justify-center items-end gap-8">
            <p className="text-xl">
              Through BOYS I am now a Motor Bike rider able to sustain myself
              and household after the organization paid my fees while pursuing
              the driving course.
            </p>
            <em className="italic text-sm">
              Mark - Motor Bike Rider, Nyamonye
            </em>
          </div>
          <div className="border border-white rounded-xl md:w-1/2 p-8 flex flex-col justify-center items-end gap-8">
            <p className="text-xl">
              Through career mentorship, guidance and networks from BOYS, I managed to establish my career as a Software Engineer. It is my prayer that the organization grows to greater heights to provide support to many other young men.
            </p>
            <em className="italic text-sm">
              Philip - Software Engineer
            </em>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
