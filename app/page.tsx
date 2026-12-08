import Image from "next/image";

export default function Home() {
  const businessLinks = [
    {
      title: "RevitaShampoo",
      url: "https://dslaboratories.com/?afmc=3l&utm_campaign=3l&utm_source=leaddyno&utm_medium=affiliate&utm_content=3l",
      description: "Get stronger and fuller hair",
      gradient: "from-red-600 to-red-700",
      icon: "🧼"
    },
    {
      title: "TRUWILD drink mix",
      url: "https://truwild.com/discount/CALIPOWER",
      description: "My Favourite Anti Inflamatory Turmeric drink mix",
      gradient: "from-purple-600 to-indigo-700",
      icon: "🥃"
    },
    {
      title: "Smart Luck Software",
      url: "https://www.smartluck.com?dr25",
      description: "Lottery Software for Ai",
      gradient: "from-blue-600 to-cyan-700",
      icon: "🍀"
    },
    {
      title: "SproutSpout",
      url: "https://sproutspout.com/discount/CALISPROUT",
      description: "Grow your own sprouts today",
      gradient: "from-green-600 to-emerald-700",
      icon: "🌱"
    },
    {
      title: "TeslaTees",
      url: "https://www.etsy.com/listing/4410310722/limited-edition-nikola-tesla-pop-art?ref=listings_manager_table",
      description: "Popular limited edition Tesla tees",
      gradient: "from-slate-600 to-slate-800",
      icon: "👕"
    },
    {
      title: "Katana Supply",
      url: "https://www.katanasupply.com",
      description: "Samurai gear and collectibles",
      gradient: "from-stone-700 to-red-900",
      icon: "⚔️"
    },
    {
      title: "FearNoSwamp™",
      url: "#",
      description: "Rebellious American Merch",
      gradient: "from-amber-600 to-orange-700",
      icon: "🇺🇸"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 dark:from-gray-900 dark:to-slate-800 py-12 px-4">

      <div className="max-w-lg mx-auto">
        {/* Profile Section */}
        <div className="text-center mb-12">
          <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-r from-slate-700 to-slate-900 rounded-full flex items-center justify-center shadow-xl">
            <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-3xl">
              🏪
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">
            StatusMerch®
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-sm mx-auto">
            Click on any product below to claim 30% off your purchase
          </p>
        </div>

        {/* Business Links Section */}
        <div className="space-y-4 mb-8">
          {businessLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-full"
            >
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 transition-all duration-200 hover:shadow-lg hover:scale-[1.01] group">
                <div className="flex items-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${link.gradient} rounded-xl flex items-center justify-center shadow-md mr-5 group-hover:shadow-lg transition-all duration-200`}>
                    <span className="text-2xl">{link.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800 dark:text-white mb-2 text-xl">
                      {link.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      {link.description}
                    </p>
                  </div>
                  <div className="ml-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>


        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2024 StatusMerch®. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
