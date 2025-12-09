import { Asterisk } from "lucide-react";
import I1 from "/src/images/1844.png";
import I2 from "/src/images/1845.png";
import I3 from "/src/images/1846.png";
import I4 from "/src/images/1847.png";
import I5 from "/src/images/1848.png";
import I6 from "/src/images/1849.png";

const supporters = [
  {
    icon: I1,
    title: "Corporate CSR Programs",
    body: "Collaborate on scale-up projects and capacity-building programs that strengthen incubators and accelerators enabling first-generation founders.",
  },
  {
    icon: I2,
    title: "Philanthropists and Individual Donors",
    body: "Collaborate on scale-up projects and capacity-building programs that strengthen incubators and accelerators enabling first-generation founders.",
  },
  {
    icon: I3,
    title: "Foundations and Grant-Making Bodies",
    body: "Collaborate on scale-up projects and capacity-building programs that strengthen incubators and accelerators enabling first-generation founders.",
  },
  {
    icon: I4,
    title: "Government and Institutional Agencies",
    body: "Join hands to implement programs aligned with national startup policies, rural development, and social inclusion mandates.",
  },
  {
    icon: I5,
    title: "Impact Investors and Social Enterprises",
    body: "Support sustainable, scalable solutions that create economic opportunity while delivering social good.",
  },
  {
    icon: I6,
    title: "Tech Companies and Service Providers",
    body: "Contribute technology, training, or pro-bono services that enhance our enabler platforms and founder support systems.",
  },
];

export default function SupportSection() {
  return (
    <section className="relative min-h-screen w-full md:w-[1520px] mx-0 md:mx-auto overflow-hidden py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl sm:px-6 lg:px-4">
        {/* Headline */}
        <div className="mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-3xl md:text-4xl font-semibold text-gray-900">
              Who Can Support
            </p>
            <h2 className="mt-1 text-2xl text-center md:text-left font-semibold text-green-600 md:text-3xl">
              Our Mission?
            </h2>
          </div>
          <div className="flex flex-col items-center md:items-end mt-4 md:mt-0">
            <div className="flex">
              <Asterisk className="h-6 w-6 text-green-600 mb-2" />
              <img
                src="/src/images/flake.svg"
                alt="flake"
                className="h-6 w-4 ml-2"
              />
            </div>
            <p className="text-lg md:text-xl text-center md:text-right text-gray-900 z-10 max-w-xs">
              Join us in strengthening India's innovation pipeline.
            </p>
          </div>
        </div>
        <div className="relative px-2 sm:px-0">
          <div className="pointer-events-none absolute inset-x-10 -top-6 z-0 h-64 rounded-full bg-green-200 blur-3xl" />
          {/* Cards */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pb-8 md:pb-12">
            {supporters.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl bg-white/80 p-4 sm:p-6 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-green-100 h-full"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-left justify-left rounded-xl text-green-600">
                  <img src={item.icon} alt={item.title} className="h-11 w-11" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-700">
                  {item.body}
                </p>
              </div>
            ))}
            {/* Left side decorative elements */}
            {/* Left side decorative elements - Hidden on mobile, visible on lg screens */}
            <img
              src="/src/images/rect1.svg"
              alt="Rectangle 1"
              className="hidden lg:block relative -ml-19 -mt-50"
            />
            <img
              src="/src/images/rect2.svg"
              alt="Rectangle 2"
              className="hidden lg:block -ml-92 -mt-6"
            />
            <img
              src="/src/images/triangle.svg"
              alt="Triangle 1"
              className="hidden lg:block relative -ml-215 -mt-22 z-100"
            />
            
            {/* Right side decorative elements - Hidden on mobile, visible on lg screens */}
            <img
              src="/src/images/rect1.svg"
              alt="Rectangle 1 Right"
              className="hidden lg:block absolute -right-7 bottom-55 -mr-12 -mb-12 z-10 transform scale-x-[-1]"
            />
            <img
              src="/src/images/rect2.svg"
              alt="Rectangle 2 Right"
              className="hidden lg:block absolute right-28 bottom-18 -mr-24 -mb-6 z-10 transform scale-x-[-1]"
            />
            <img
              src="/src/images/triangle.svg"
              alt="Triangle 1 Right"
              className="hidden lg:block absolute right-12 bottom-31 -mr-36 -mb-16 z-10 transform scale-x-[-1]"
            />
          </div>
        </div>
        <div className="absolute bottom-20 left-0 z-0 flex items-end gap-6"></div>
      </div>
    </section>
  );
}
