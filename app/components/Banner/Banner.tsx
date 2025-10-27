import Image from "next/image";
import { getImagePath } from "../../../lib/utils";

const Banner = () => {
  return (
    <main>
      <div className="px-6 lg:px-8">
        <div className="mx-auto max-w-7xl pt-16 sm:pt-20 pb-20 banner-image">
          <div className="text-center">
            <h1 className="text-4xl font-semibold text-navyblue sm:text-5xl  lg:text-7xl md:4px lh-96">
              BUILD.LEARN <br />  INNOVATE.
            </h1>
            <p className="mt-8 text-xl leading-8 text-bluegray">
             At The Net Savvy, we empower fresh tech enthusiasts , busy professionals, and tertiary students
              through advanced tech training, consulation, data analytical services, and software solutions
              <br /> 
            </p>
          </div>

          <div className="text-center mt-5">
            <button
              type="button"
              className="text-15px text-white font-medium bg-[#6C31FF] py-5 px-9 mt-2 leafbutton"
            >
              Explore Services
            </button>
            <button
              type="button"
              className="text-15px ml-4 mt-2 text-[#6C31FF] transition duration-150 ease-in-out hover:text-white hover:bg-[#6C31FF] font-medium py-5 px-16 border border-lightgrey leafbutton"
            >
              Tech Training
            </button>
          </div>

          <Image
            src={getImagePath("/assets/banner/softwares.png")}
            alt="banner-image"
            width={1200}
            height={598}
          />
        </div>
      </div>
    </main>
  );
};

export default Banner;
