import Slider from "react-animated-slider";
import { motion } from "framer-motion";

const flipVariants = {
  hidden: { opacity: 0, rotateY: -90 },
  visible: { opacity: 1, rotateY: 0 },
};

const slides = [
  {
    title: (
      <>
        Explore the World
        <br />
        <span className="text-secondary-500">Inside and Out!</span>
      </>
    ),
    description:
      "Elevate your travel experience with seamless tourism solutions that inspire, connect, and create unforgettable journeys.",
    button: "Contact Us",
    image: "/images/banners/tourism.webp",
    service: "Travel and Tourism Services",
  },
  {
    title: (
      <>
        Build Your Future
        <br />
        <span className="text-secondary-500">Beyond Borders!</span>
      </>
    ),
    description:
      "Elevate your global journey with trusted immigration solutions that guide, support, and open new opportunities worldwide.",
    button: "Contact Us",
    image: "/images/banners/emmigration.webp",
    service: "Emmigration Services",
  },
  {
    title: (
      <>
        Enjoy Every Escape
        <br />
        <span className="text-secondary-500">Near and Far!</span>
      </>
    ),
    description:
      "Upgrade your holiday moments with thoughtfully planned travel services that relax, inspire, and leave lasting memories.",
    button: "Contact Us",
    image: "/images/banners/holidays.webp",
    service: "Holiday Packages",
  },
  {
    title: (
      <>
        Simplify Every Process
        <br />
        <span className="text-secondary-500">Start to Finish!</span>
      </>
    ),
    description:
      "Streamline your approvals with reliable document clearing services that save time, reduce effort, and ensure compliance.",
    button: "Contact Us",
    image: "/images/banners/document_clearing.webp",
    service: "Document Clearing Services",
  },
];
{
  /* <Slider autoplay={2000} touchDisabled={true}></Slider> */
}
const Banner = () => {
  return (
    <Slider touchDisabled={true}>
      {slides.map((item, index) => (
        <div
          key={index}
          className="sliderContent"
          style={{
            background: `url('${item.image}') no-repeat center center`,
          }}
        >
          <div className="inner container mx-auto !p-0">
            <h1 className="ease max-w-full translate-y-[-20px] transform text-left text-3xl font-extrabold !leading-[1.5] text-white opacity-0 transition-all duration-300 md:max-w-[840px] md:text-4xl md:!leading-snug lg:text-7xl lg:!leading-[1.2]">
              {item.title}
            </h1>
            <p className="ease my-[20px] mb-[30px] max-w-[760px] translate-y-[20px] transform text-left text-base leading-[1.5] text-white opacity-0 transition-all duration-300 md:text-lg lg:text-xl">
              {item.description}
            </p>
            <button
              onClick={() =>
                window.open(
                  "//api.whatsapp.com/send?phone=971557167147&text=Hello, I’d like to learn more about the services you offer.",
                  "_blank",
                )
              }
              className="ease flex translate-y-[20px] transform items-center space-x-2 rounded-full bg-secondary-500 px-5 py-3 text-base font-medium text-white opacity-0 transition-all duration-300 md:px-5 md:py-2 md:text-base lg:px-8 lg:py-4 lg:text-lg"
            >
              <img
                src="/images/icons/whatsapp-white.svg"
                alt="WhatsApp Icon"
                className="mr-2 h-7 w-7"
              />
              {item.button}
            </button>
            <motion.span
              className="absolute -bottom-28 right-0 rounded-md bg-white bg-opacity-50 px-4 py-2 text-sm font-semibold text-black lg:text-xl"
              variants={flipVariants}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5 }}
              style={{ perspective: "1000px" }}
            >
              {item.service}
            </motion.span>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default Banner;
