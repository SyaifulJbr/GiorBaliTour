import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home({ params }: { params: { locale: string } }) {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-cyber-darker overflow-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 cyber-grid opacity-20 pointer-events-none" />

      {/* Header/Navigation */}
      <header className="relative z-10 border-b-2 border-neon-cyan bg-cyber-darker bg-opacity-80 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold neon-text tracking-widest">
            GIOR BALI TOUR
          </div>
          <div className="flex gap-8 items-center">
            <a href="#" className="hover:text-neon-cyan transition-colors text-sm md:text-base">
              {t("nav.home")}
            </a>
            <a href="#" className="hover:text-neon-pink transition-colors text-sm md:text-base">
              {t("nav.cars")}
            </a>
            <a href="#" className="hover:text-neon-purple transition-colors text-sm md:text-base">
              {t("nav.about")}
            </a>
            <button className="btn-neon hidden md:block text-sm">{t("nav.login")}</button>
            <LanguageSwitcher currentLocale={params.locale} />
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-5 pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  <span className="neon-text">{t("hero.title")}</span>
                  <br />
                  <span className="text-neon-pink">{t("hero.subtitle")}</span>
                </h1>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                  {t("hero.description")}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-cyan bg-opacity-20 border-2 border-neon-cyan flex items-center justify-center flex-shrink-0">
                    <span className="text-neon-cyan font-bold">✓</span>
                  </div>
                  <span className="text-white text-sm md:text-base">{t("hero.features.driver")}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-pink bg-opacity-20 border-2 border-neon-pink flex items-center justify-center flex-shrink-0">
                    <span className="text-neon-pink font-bold">✓</span>
                  </div>
                  <span className="text-white text-sm md:text-base">{t("hero.features.car")}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-purple bg-opacity-20 border-2 border-neon-purple flex items-center justify-center flex-shrink-0">
                    <span className="text-neon-purple font-bold">✓</span>
                  </div>
                  <span className="text-white text-sm md:text-base">{t("hero.features.price")}</span>
                </div>
              </div>

              <button className="btn-neon py-3 px-8 text-base md:text-lg w-full md:w-auto">
                {t("hero.cta")}
              </button>
            </div>

            {/* Right - Neon Illustration */}
            <div className="relative h-64 md:h-96">
              <div className="neon-box absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-5xl md:text-6xl">🚗</div>
                  <p className="text-neon-cyan text-lg md:text-xl font-bold">RENTAL CAR</p>
                  <div className="text-xs md:text-sm text-gray-300">
                    10 JAM PERJALANAN SERU
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-6 h-6 md:w-8 md:h-8 border-2 border-neon-pink rounded-full animate-pulse" />
              <div className="absolute bottom-8 left-8 w-8 h-8 md:w-12 md:h-12 border-2 border-neon-green rounded-lg animate-pulse" style={{ animationDelay: "0.5s" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-5 py-20 px-4 bg-cyber-gray bg-opacity-30 border-t-2 border-b-2 border-neon-cyan">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="neon-text">{t("features.title")}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="neon-box p-6 md:p-8 hover:shadow-neon-cyan transition-all duration-300">
              <div className="text-3xl md:text-4xl mb-4">⚡</div>
              <h3 className="text-lg md:text-xl font-bold text-neon-cyan mb-3">{t("features.fast")}</h3>
              <p className="text-sm md:text-base text-gray-300">
                {t("features.fastDesc")}
              </p>
            </div>

            {/* Card 2 */}
            <div className="neon-box-pink p-6 md:p-8 hover:shadow-neon-pink transition-all duration-300">
              <div className="text-3xl md:text-4xl mb-4">💰</div>
              <h3 className="text-lg md:text-xl font-bold text-neon-pink mb-3">{t("features.affordable")}</h3>
              <p className="text-sm md:text-base text-gray-300">
                {t("features.affordableDesc")}
              </p>
            </div>

            {/* Card 3 */}
            <div className="neon-box-purple p-6 md:p-8 hover:shadow-neon-cyan transition-all duration-300">
              <div className="text-3xl md:text-4xl mb-4">🛡️</div>
              <h3 className="text-lg md:text-xl font-bold text-neon-purple mb-3">{t("features.safe")}</h3>
              <p className="text-sm md:text-base text-gray-300">
                {t("features.safeDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-5 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="neon-box p-8 md:p-12 text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              <span className="neon-text">{t("cta.title")}</span>
            </h2>
            <p className="text-base md:text-lg text-gray-300">
              {t("cta.subtitle")}
            </p>
            <button className="btn-neon-pink py-3 px-8 text-base md:text-lg mx-auto">
              {t("cta.button")}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-5 border-t-2 border-neon-cyan bg-cyber-gray bg-opacity-40 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm md:text-base text-gray-400">
            {t("footer.copyright")}
          </p>
          <p className="text-neon-cyan mt-2 text-xs md:text-sm">
            {t("footer.powered")}
          </p>
        </div>
      </footer>
    </main>
  );
}
