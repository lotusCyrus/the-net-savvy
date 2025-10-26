import Image from "next/image";
import Link from "next/link";
import { getImagePath } from "../../../lib/utils";

interface datatype {
  imgSrc: string;
  country: string;
  paragraph: string;
}

const Aboutdata: datatype[] = [
  {
    imgSrc: getImagePath("/assets/provide/saas.svg"),
    country: "Software as a Service",
    paragraph: "Smart, reliable software solutions designed to simplify operations and drive business growth.",
  },
  {
    imgSrc: getImagePath("/assets/provide/code.svg"),
    country: "Custom Solutions",
    paragraph: "Tailored digital solutions built to meet your unique business or project needs from concept to completion.",
  },
  {
    imgSrc: getImagePath("/assets/provide/screen.svg"),
    country: "Virtual & Onsite Training",
    paragraph: "Practical tech training for kids and adults building real skills for the digital world.",
  },
  {
    imgSrc: getImagePath("/assets/provide/customer-service.svg"),
    country: "Technical Support",
    paragraph: "Expert help for professionals and students from project guidance to hands-on task support.",
  },
];

const Provide = () => {
  return (
    <div id="services">
      <div className="mx-auto max-w-7xl px-4 my-10 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* COLUMN-1 */}
          <div className="col-span-6 flex justify-center">
            <div className="flex flex-col align-middle justify-center p-10">
              <p className="text-4xl lg:text-6xl pt-4 font-semibold lh-81 mt-5 text-center lg:text-start">
                We provide these service.
              </p>
              <h4 className="text-lg pt-4 font-normal lh-33 text-center lg:text-start text-bluegray">
               Software as a Service (SaaS): Reliable digital solutions built to simplify and scale your business.
Virtual & Onsite Training: Hands-on tech training for kids and adults, designed to build real-world skills in programming, web development, and data analysis.
Technical Support: Expert guidance for working professionals and tertiary students from project assistance to task execution and troubleshooting
              </h4>
              <Link
                href={"/"}
                className="mt-4 text-xl font-medium text-blue flex gap-2 mx-auto lg:mx-0 space-links"
              >
                Learn more{" "}
                <Image
                  src={getImagePath("/assets/provide/arrow.svg")}
                  alt={"arrow"}
                  width={20}
                  height={20}
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1"></div>

          {/* COLUMN-2 */}
          <div className="col-span-6 lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-10 lg:gap-x-40 px-10 py-12 bg-bluebg rounded-3xl">
              {Aboutdata.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl lg:-ml-32 p-6 shadow-xl"
                >
                  <Image
                    src={item.imgSrc}
                    alt={item.imgSrc}
                    width={64}
                    height={64}
                    className="mb-5"
                  />
                  <h4 className="text-2xl font-semibold">{item.country}</h4>
                  <h4 className="text-lg font-normal text-bluegray my-2">
                    {item.paragraph}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Provide;
