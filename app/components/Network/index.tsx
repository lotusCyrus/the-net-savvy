import Image from "next/image";
import { getImagePath } from "../../../lib/utils";

interface datatype {
  imgSrc: string;
  country: string;
  paragraph: string;
}

const Aboutdata: datatype[] = [
  {
    imgSrc: getImagePath("/assets/network/canada.svg"),
    country: "Canada",
    paragraph: " 'Well diverse in the subject and also has much patience. Excellent in delivery of information. I have understood much concept of coding that was not grasp in academic setting as university programs but with tutor I grasp the knowledge base to create my own project.'  ~ Melanin  ",
  },
  {
    imgSrc: getImagePath("/assets/network/ireland.svg"),
    country: "Ireland",
    paragraph: "'Well diverse in the subject and also has much patience. Excellent in delivery of information. I have understood much concept of coding that was not grasp in academic setting as university programs but with tutor I grasp the knowledge base to create my own project.'  ~ Melanin ",
  },
  {
    imgSrc: getImagePath("/assets/network/australia.svg"),
    country: "Australia",
    paragraph: "' Excellent! The instructor was very patient and he walked me through my tasks at a pace that was comfortable to me. Whenever there is an issue with the code, he troubleshot and explained to me clearly what the issue was. It helped with my understanding a lot!' ~ Anh",
  },
  {
    imgSrc: getImagePath("/assets/network/nigeria.svg"),
    country: "Nigeria",
    paragraph: "'Talking about practical knowledge, Johnson kills it every time. Consider yourself fortunate to be learning any tech related skill under him. He never write off his students and he is patient in the development process of his students individually'~Agboro ",
  },
];

const Network = () => {
  return (
    <div className="bg-babyblue" id="project">
      <div className="mx-auto max-w-2xl py-20 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <h3 className="text-4xl sm:text-6xl font-semibold text-center my-10 lh-81">
          Clients and Students  <br /> across the world.
        </h3>

        <Image
          src={getImagePath("/assets/network/map.png")}
          alt={"map-image"}
          width={1400}
          height={800}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-16 gap-y-4 lg:gap-x-8">
          {Aboutdata.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-xl">
              <div className="flex justify-start items-center gap-2">
                <Image
                  src={item.imgSrc}
                  alt={item.imgSrc}
                  width={55}
                  height={55}
                  className="mb-2"
                />
                <h4 className="text-xl font-medium text-midnightblue">
                  {item.country}
                </h4>
              </div>
              <hr />
              <h4 className="text-lg font-normal text-bluegrey my-2">
                {item.paragraph}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Network;
