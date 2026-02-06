import Banner from "../components/Banner";
import { motion } from "framer-motion";
import { useEffect } from "react";

const scalevariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const flipVariants = {
  hidden: { opacity: 0, rotateY: -90 },
  visible: { opacity: 1, rotateY: 0 },
};

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main>
      <Banner />
      <section
        className="bg-primary-500 px-4 py-8 md:px-6 lg:px-5 lg:py-28"
        id="ourStory"
      >
        <div className="container mx-auto grid grid-cols-12 items-center">
          <motion.div
            className="col-span-12 pl-0 lg:col-span-8 lg:pl-24"
            variants={scalevariants}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-center text-xl font-semibold text-secondary-500 lg:mb-7 lg:text-left lg:text-3xl">
              About Abdalawy Services
            </h2>
            <p className="text-justify text-sm leading-relaxed text-white lg:text-base lg:leading-loose">
              Abdalawy has been a trusted name in travel and tourism services,
              proudly assisting hundreds of clients with reliable and
              professional solutions. Our commitment to timely service,
              transparency, and customer satisfaction has earned us long-term
              trust and strong relationships. We take pride in guiding our
              clients through every step of their journey and look forward to
              supporting their future plans.
              <div className="h-4"></div>
              We offer a comprehensive range of services, including travel and
              tourism solutions, immigration assistance, customized holiday
              packages, and document clearing services. Our expertise covers
              visa processing, travel arrangements, and end-to-end support for
              individuals and businesses. Our goal is to deliver seamless,
              efficient, and dependable services that meet the diverse needs of
              our clients.
            </p>
            <div className="text-center lg:text-left">
              <a
                href="#"
                target="_blank"
                className="mx-auto mt-7 inline-flex items-center justify-center rounded-full border-2 border-secondary-500 bg-transparent px-3 py-2 font-sans text-sm font-medium text-secondary-500 transition-all duration-300 ease-in hover:bg-secondary-500 hover:text-primary-500 lg:mx-0 lg:px-7 lg:py-4 lg:text-base"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="feather feather-download"
                  width="25"
                  height="25"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span className="ml-2">Download Brochure</span>
              </a>
            </div>
          </motion.div>
          <motion.div
            className="flext col-span-12 hidden justify-center lg:col-span-4 lg:flex"
            variants={flipVariants}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.5 }}
            style={{ perspective: "1000px" }}
            viewport={{ once: true }}
          >
            <img src="/images/logo_white.png" className="w-2/3" alt="" />
          </motion.div>
        </div>
      </section>
      <section className="bg-gray-100 px-4 py-8 md:px-6 md:py-0 lg:px-5 lg:py-0">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 py-0 md:grid-cols-12 md:py-10 lg:py-20">
            <div className="col-span-12 grid grid-cols-2 gap-3 md:col-span-6 lg:col-span-5">
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/travel_and _tourism/1.jpg"
                  alt="Flight & Ticketing Services"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Flight & Ticketing Services
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/travel_and _tourism/2.jpg"
                  alt="Visa & Documentation Assistance"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Visa & Documentation Assistance
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/travel_and _tourism/3.jpg"
                  alt="Hotel & Accommodation Booking"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Hotel & Accommodation Booking
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/travel_and _tourism/4.jpg"
                  alt="Holiday & Tour Packages"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Holiday & Tour Packages
                </p>
              </motion.div>
            </div>
            <div className="col-span-12 flex items-center md:col-span-6 lg:col-span-7">
              <motion.div
                className="mx-auto w-full pl-0 md:pl-10 lg:pl-28"
                variants={scalevariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="mt-7 text-center font-sans text-xl font-extrabold text-primary-500 md:text-left md:text-xl lg:mt-0 lg:text-4xl">
                  Travel and Tourism Services
                </h3>
                <p className="mt-3 text-justify font-sans text-sm leading-relaxed text-black lg:mt-5 lg:text-base lg:leading-loose">
                  We offer a comprehensive range of travel and tourism
                  solutions, designed to enhance your journey experience. From
                  visa assistance and flight bookings to hotel reservations and
                  holiday packages, we provide seamless, well-planned services.
                  Our offerings cater to individuals, families, and corporate
                  travelers, ensuring comfort, convenience, and reliability at
                  every step. Whether you are planning a leisure getaway or a
                  business trip, our team delivers customized travel solutions
                  that make every journey smooth, memorable, and stress-free.
                </p>
                <a
                  href="#"
                  className="mx-auto mt-5 table items-center justify-center rounded-full bg-primary-500 px-4 py-2 font-sans text-sm font-medium text-white transition duration-300 ease-in-out hover:scale-105 hover:bg-secondary-600 md:inline-flex lg:mt-7 lg:inline-flex lg:px-6 lg:py-3 lg:text-base"
                >
                  Know More
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-4 py-8 md:px-6 md:py-0 lg:px-5 lg:py-0">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 py-0 md:grid-cols-12 md:py-10 lg:py-20">
            <div className="col-span-12 flex items-center md:col-span-6 lg:col-span-7">
              <motion.div
                className="mx-auto w-full pr-0 md:pr-10 lg:pr-28"
                variants={scalevariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="text-center font-sans text-xl font-extrabold text-primary-500 md:text-left md:text-xl lg:text-4xl">
                  Immigration Solutions
                </h3>
                <p className="mt-3 text-justify font-sans text-sm leading-relaxed text-black lg:mt-7 lg:text-base lg:leading-loose">
                  We offer a comprehensive range of immigration solutions,
                  tailored to support your global relocation goals. From visa
                  consultations and documentation support to application
                  processing for work, visit, and residency permits, we ensure a
                  smooth and reliable process. Our services cater to
                  individuals, families, and professionals, providing clear
                  guidance and accurate submissions at every stage. Whether you
                  are planning to work, study, or settle abroad, our team
                  delivers trusted, personalized immigration solutions with
                  efficiency and confidence.
                </p>
                <a
                  href="#"
                  className="mx-auto mt-5 table items-center justify-center rounded-full bg-primary-500 px-4 py-2 font-sans text-sm font-medium text-white transition duration-300 ease-in-out hover:scale-105 hover:bg-secondary-600 md:inline-flex lg:mt-7 lg:inline-flex lg:px-6 lg:py-3 lg:text-base"
                >
                  Know More
                </a>
              </motion.div>
            </div>
            <div className="col-span-12 mt-7 grid grid-cols-2 gap-3 md:col-span-6 md:mt-0 lg:col-span-5 lg:mt-0">
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/immigration_services/1.jpg"
                  alt="Work & Employment Visas"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Work & Employment Visas
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/immigration_services/2.jpg"
                  alt="Visit & Tourist Visas"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Visit & Tourist Visas
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/immigration_services/3.jpg"
                  alt="Student & Education Visas"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Student & Education Visas
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/immigration_services/4.jpg"
                  alt="Residency & Settlement Services"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Residency & Settlement Services
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-100 px-4 py-8 md:px-6 md:py-0 lg:px-5 lg:py-0">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 py-0 md:grid-cols-12 md:py-10 lg:py-20">
            <div className="col-span-12 grid grid-cols-2 gap-3 md:col-span-6 lg:col-span-5">
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/holiday_packages/1.jpg"
                  alt="Family Holiday Packages"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-base font-medium text-primary-500">
                  Family Holiday Packages
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/holiday_packages/2.jpg"
                  alt="Honeymoon & Couple Packages"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Honeymoon & Couple Packages
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/holiday_packages/3.jpg"
                  alt="Group & Customized Tours"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Group & Customized Tours
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/holiday_packages/4.jpg"
                  alt="Adventure & Leisure Holidays"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Adventure & Leisure Holidays
                </p>
              </motion.div>
            </div>
            <div className="col-span-12 flex items-center md:col-span-6 lg:col-span-7">
              <motion.div
                className="mx-auto w-full pl-0 md:pl-10 lg:pl-28"
                variants={scalevariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="mt-7 text-center font-sans text-xl font-extrabold text-primary-500 md:text-left md:text-xl lg:mt-0 lg:text-4xl">
                  Holiday Packages
                </h3>
                <p className="mt-3 text-justify font-sans text-sm leading-relaxed text-black lg:mt-5 lg:text-base lg:leading-loose">
                  We offer a comprehensive range of holiday packages,
                  thoughtfully designed to create memorable travel experiences.
                  From relaxing beach getaways and family vacations to honeymoon
                  trips and group tours, we provide well-planned, high-quality
                  travel options. Our packages cater to couples, families, and
                  solo travelers, ensuring comfort, convenience, and value
                  throughout the journey. Whether you are seeking a peaceful
                  retreat or an adventure-filled escape, our team delivers
                  customized holiday solutions tailored to every travel style.
                </p>
                <a
                  href="#"
                  className="mx-auto mt-5 table items-center justify-center rounded-full bg-primary-500 px-4 py-2 font-sans text-sm font-medium text-white transition duration-300 ease-in-out hover:scale-105 hover:bg-secondary-600 md:inline-flex lg:mt-7 lg:inline-flex lg:px-6 lg:py-3 lg:text-base"
                >
                  Know More
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-4 py-8 md:px-6 md:py-0 lg:px-5 lg:py-0">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 py-0 md:grid-cols-12 md:py-10 lg:py-20">
            <div className="col-span-12 flex items-center md:col-span-6 lg:col-span-7">
              <motion.div
                className="mx-auto w-full pr-0 md:pr-10 lg:pr-28"
                variants={scalevariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="text-center font-sans text-xl font-extrabold text-primary-500 md:text-left md:text-xl lg:text-4xl">
                  Document Clearing Services
                </h3>
                <p className="mt-3 text-justify font-sans text-sm leading-relaxed text-black lg:mt-7 lg:text-base lg:leading-loose">
                  We offer a comprehensive range of document clearing services,
                  designed to simplify your business and personal requirements.
                  From visa processing and license applications to approvals,
                  renewals, and government documentation, we ensure accurate and
                  timely handling. Our services cater to individuals, startups,
                  and established companies, providing smooth coordination with
                  relevant authorities. Whether you need support for new
                  registrations or ongoing compliance, our team delivers
                  reliable, efficient, and hassle-free document clearing
                  solutions.
                </p>
                <a
                  href="#"
                  className="mx-auto mt-5 table items-center justify-center rounded-full bg-primary-500 px-4 py-2 font-sans text-sm font-medium text-white transition duration-300 ease-in-out hover:scale-105 hover:bg-secondary-600 md:inline-flex lg:mt-7 lg:inline-flex lg:px-6 lg:py-3 lg:text-base"
                >
                  Know More
                </a>
              </motion.div>
            </div>
            <div className="col-span-12 mt-7 grid grid-cols-2 gap-3 md:col-span-6 md:mt-0 lg:col-span-5 lg:mt-0">
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/document_clearing/1.jpg"
                  alt="Visa Processing & Immigration Services"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Visa Processing & Immigration Services
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-start"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/document_clearing/2.jpg"
                  alt="Trade License & Company Registration"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Trade License & Company Registration
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/document_clearing/3.jpg"
                  alt="PRO & Government Liaison Services"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  PRO & Government Liaison Services
                </p>
              </motion.div>
              <motion.div
                className="relative flex justify-end"
                variants={flipVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5 }}
                style={{ perspective: "1000px" }}
                viewport={{ once: true }}
              >
                <img
                  className="w-full transform rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                  src="/images/document_clearing/4.jpg"
                  alt="Document Attestation & Approvals"
                />
                <p className="absolute bottom-0 left-0 w-full rounded-b-md bg-white bg-opacity-80 p-2 text-center text-sm font-medium text-primary-500 md:text-base">
                  Document Attestation & Approvals
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
