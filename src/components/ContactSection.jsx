import { Asterisk, MessageSquareMore, Headset, MapPin } from "lucide-react";


const supporters = [
  {
    icon: MessageSquareMore,
    title: "Message Us",
    body: "Email us for fast, reliable support.\nwe’re here to help you quickly.",
    endpoint: "hello@responsus.in",
  },
  {
    icon: Headset,
    title: "Call Us",
    body: "Nothing better than talking to another human being. ",
    endpoint: "+91 87546 55182",
  },
  {
    icon: MapPin,
    title: "Address",
    body: "Want to pop in? We'd love you to visit our Foundation .",
    endpoint: "Coimbatore, Tamil Nadu, India",
  },
];

export default function ContactSection() {
  return (
    <section className="relative sm:min-h-screen w-full md:w-[1520px] mx-0 md:mx-auto overflow-hidden py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl sm:px-6 lg:px-4">
        {/* Headline */}
        <div className="mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-3xl md:text-4xl font-semibold text-gray-900">Get in touch</p>
            <h2 className="mt-1 text-2xl text-center md:text-left font-semibold text-gray-900 md:text-3xl z-10">
              with us today!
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
            <p className="text-base md:text-lg text-center md:text-right text-gray-900 z-10 max-w-xs">
              Our team of experts are here to help. Whatever the time of day and
              no matter how small the question we're here.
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
                <h3 className="mb-2 text-base font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-line">
                  {item.body}
                </p>
                <div className="flex items-center mt-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-100 text-gray-800 mr-3 flex-shrink-0">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm sm:text-base break-words">{item.endpoint}</span>
                </div>
              </div>
            ))}
            
            {/* Decorative elements - Hidden on mobile, visible on lg screens */}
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
