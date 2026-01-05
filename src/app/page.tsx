export default function Home() {
  return (
    <main className="bg-gradient-to-br from-amber-50 to-amber-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-amber-50/80 backdrop-blur-sm z-50 py-4 px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl font-bold text-gray-900">Fawzi Sayed</div>
          <div className="flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-gray-900 transition">Home</a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition">About</a>
            <a href="#work" className="text-gray-700 hover:text-gray-900 transition">Work</a>
            <div className="flex items-center gap-3 ml-4">
              <button className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 transition"></button>
              <button className="w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-700 transition"></button>
              <button className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-900 transition"></button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen pt-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 mb-4">Hello, I'm John,</p>
            <h1 className="text-6xl lg:text-7xl font-bold text-blue-900 leading-tight mb-4">
              Product<br />Designer
            </h1>
            <p className="text-gray-700 mb-8">based in Netherland.</p>
            <button className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-semibold px-8 py-3 rounded-lg transition">
              Resume
            </button>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-amber-100 border-8 border-amber-200 shadow-2xl flex justify-center items-center">
                <div className="w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute -top-2 -right-2 flex flex-col gap-1 text-amber-700 font-bold text-3xl">
                  <span>+</span>
                  <span>+</span>
                  <span>+</span>
                </div>

                <div className="absolute -bottom-4 -left-4 text-amber-700 font-bold text-4xl transform -rotate-12 tracking-wider">
                  ////
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-7xl font-bold text-amber-200 mb-12">about.</h2>

          <p className="text-gray-700 leading-relaxed mb-16 text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet vulputate tristique quam felis.
            id phasellus dui arci vulputate consequat nulla proin. id sit scelerisque neque, proin bibendum diam.
          </p>

          <div className="space-y-12">
            {[
              { year: "2014-2018" },
              { year: "2018-2020" },
              { year: "2020 - Present" }
            ].map((item, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0 w-3 h-3 bg-blue-900 rounded-full mt-2"></div>
                <div>
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{item.year}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet vulputate tristique quam felis.
                    id phasellus dui arci vulputate consequat nulla proin. id sit scelerisque neque, proin bibendum diam.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-7xl font-bold text-amber-200 mb-8">work.</h2>

          <p className="text-gray-700 leading-relaxed mb-16 text-lg max-w-3xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet vulputate tristique quam felis.
            id phasellus dui arci vulputate consequat nulla proin. id sit scelerisque neque, proin bibendum diam.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {[1, 2].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={
                      index === 0
                        ? "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600"
                        : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
                    }
                    alt="Project"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-600 mb-2">November 24, 2019</p>
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">Some Case Study</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sed aliquam sollicitudin rhoncus morbi.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-8 bg-amber-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-7xl font-bold text-amber-200 mb-16">contact.</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="h-80 rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600"
                alt="Contact"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <p className="text-gray-700 leading-relaxed text-lg mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet vulputate tristique quam felis.
              </p>

              <div className="space-y-3 text-blue-900 font-medium">
                <p>fawzisayed120@gmail.com</p>
                <p>instagram.com/fawziuiux</p>
                <p>behance.com/fawziuiux</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}