import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CVBuilder from "@/components/cv-builder/CVBuilder";

const Index = () => {
  const [showBuilder, setShowBuilder] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {showBuilder ? (
        <motion.div
          key="builder"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <CVBuilder onBack={() => setShowBuilder(false)} />
        </motion.div>
      ) : (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Header onGetStarted={() => setShowBuilder(true)} />
          <main>
            <Hero onGetStarted={() => setShowBuilder(true)} />
            <Features />

            {/* CTA Section */}
            <section className="section-padding bg-primary text-primary-foreground">
              <div className="container text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="max-w-2xl mx-auto"
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                    Pronto para criar seu currículo?
                  </h2>
                  <p className="text-lg text-primary-foreground/70 mb-8">
                    Junte-se a milhares de profissionais que já criaram seus currículos com o ProCV.
                  </p>
                  <motion.button
                    onClick={() => setShowBuilder(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-gradient px-8 py-4 rounded-xl text-lg font-semibold"
                  >
                    Começar Agora, é Grátis
                  </motion.button>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-background border-t border-border">
              <div className="container text-center text-muted-foreground">
                <p className="text-sm">
                  © {new Date().getFullYear()} QueuCV | Desenvolvido por{" "}
                  <a
                    href="https://mardoqueudickson.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-blue-500 transition"
                  >
                    Mardoqueu Dickson
                  </a>
                  , com amor para ajudar você a conquistar sua vaga.
                </p>

              </div>
            </footer>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Index;
