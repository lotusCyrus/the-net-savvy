import Image from "next/image";
import { getImagePath } from "../../../lib/utils";

interface cardDataType {
  imgSrc: string;
  heading: string;
  percent: string;
  subheading: string;
}

const cardData: cardDataType[] = [
  {
    imgSrc: getImagePath("/assets/buyers/ourbuyers.svg"),
    percent: "5yrs +",
    heading: "Years of Activity",
    subheading: "Our journey is built on continuous learning, practical execution, and a commitment to excellence delivering real-world impact through every project and every trainee we mentor.",
  },
  {
    imgSrc: getImagePath("/assets/buyers/teammembers.svg"),
    percent: "300+",
    heading: "Trainees & Consultees",
    subheading: "We’ve trained and guided hundreds of learners and professionals across different industries — helping them acquire practical digital skills, launch careers, and build solutions that matter",
  },
  {
    imgSrc: getImagePath("/assets/buyers/love.svg"),
    percent: "80%",
    heading: "Happy Clients",
    subheading: "At The NetSavvy, quality isn’t optional, it’s guaranteed.We deliver every project and training with precision and measurable results.If it doesn’t meet your standard, we’ll make it right.",
  },
  {
    imgSrc: getImagePath("/assets/buyers/check.svg"),
    percent: "100%",
    heading: "Service Guarantee",
    subheading: "At The NetSavvy, quality isn’t optional, it’s guaranteed.We deliver every project and training with precision and measurable results.If it doesn’t meet your standard, we’ll make it right.",
  },
];

const Buyers = () => {
  return (
    <div className="mx-auto max-w-7xl py-16 px-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-x-5">
        {cardData.map((items, i) => (
          <div className="flex flex-col justify-center items-center" key={i}>
            <div className="flex justify-center border border-border  p-2 w-10 rounded-lg">
              <Image
                src={items.imgSrc}
                alt={items.imgSrc}
                width={30}
                height={30}
              />
            </div>
            <h2 className="text-4xl lg:text-6xl text-black font-semibold text-center mt-5">
              {items.percent}
            </h2>
            <h3 className="text-2xl text-black font-semibold text-center lg:mt-6">
              {items.heading}
            </h3>
            <p className="text-lg font-normal text-black text-center text-opacity-50 mt-2">
              {items.subheading}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Buyers;
