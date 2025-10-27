import Image from "next/image";
import { getImagePath } from "../../../lib/utils";

const Clientsay = () => {
  return (
    <div className="mx-auto max-w-2xl py-40 px-4s sm:px-6 lg:max-w-7xl lg:px-8">
      <div className="bg-image-what">
        <h3 className="text-navyblue text-center text-4xl lg:text-6xl font-semibold">
         The Visionaries
        </h3>
        <h3 className="text-xl font-normal text-darkgray text-center mt-4">
                    Every master piece , a canvas of intentional designers and builders. 
        </h3>

        <div className="lg:relative">
          <Image
            src={getImagePath("/assets/clientsay/team.png")}
            alt="avatar-image"
            width={1061}
            height={733}
            className="hidden lg:block"
          />

          <span className="lg:absolute lg:bottom-40 lg:left-80">
            <Image
              src={getImagePath("/assets/clientsay/johnson.png")}
              alt="user-image"
              width={158}
              height={158}
              className="mx-auto pt-10 lg:pb-10"
            />
            <div className="lg:inline-block bg-white rounded-2xl p-5 shadow-sm">
              <p className="text-base font-normal text-center text-darkgray">
                The more you learn, the more your earn  <br />{" "}
                
              </p>
              <h3 className="text-2xl font-medium text-center py-2">
                Johnson Olotu
              </h3>
              <h4 className="text-sm font-normal text-center">Tehnical Director</h4>
            </div>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Clientsay;
