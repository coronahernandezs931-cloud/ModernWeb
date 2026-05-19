import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Bot, Globe, Code2, Database, LineChart, 
  MessageSquare, ArrowRight, CheckCircle, Star, Menu, X, Workflow
} from 'lucide-react';

const skills = [
  { name: 'AI & Bots', icon: Bot, color: 'from-pink-500 to-purple-600', skills: ['LangChain', 'RAG', 'OpenAI', 'Claude'] },
  { name: 'Web Dev', icon: Globe, color: 'from-cyan-500 to-blue-600', skills: ['Next.js', 'React', 'TypeScript', 'Tailwind'] },
  { name: 'Automation', icon: Workflow, color: 'from-green-500 to-emerald-600', skills: ['n8n', 'Zapier', 'Webhooks', 'APIs'] },
  { name: 'Data', icon: Database, color: 'from-orange-500 to-red-600', skills: ['PostgreSQL', 'MongoDB', 'Analytics', 'ML'] },
];

const services = [
  { title: 'AI Agents', description: 'Autonomous agents powered by GPT-4 & Claude', icon: Bot },
  { title: 'Web Apps', description: 'Modern, fast, beautiful web applications', icon: Globe },
  { title: 'Automation', description: 'Streamline your business with n8n', icon: Workflow },
  { title: 'Dashboard', description: 'Real-time analytics & data visualization', icon: LineChart },
];

const pricing = [
  { name: 'Starter', price: '$499', features: ['Landing page', 'Basic AI bot', '1 automation', '1 month support'], popular: false },
  { name: 'Professional', price: '$1,499', features: ['Web app', 'Advanced AI', '5 automations', 'Priority support', 'Analytics'], popular: true },
  { name: 'Enterprise', price: '$4,999', features: ['Full platform', 'Custom AI', 'Unlimited', '24/7 support', 'Custom integrations'], popular: false },
];

const testimonials = [
  { name: 'Carlos M.', role: 'CEO, TechStart', text: '我们的AI代理改变了我们的客户服务。Increíble!', rating: 5 },
  { name: 'Ana L.', role: 'Director, Marketing', text: '自动化让我们节省了20小时/周。 результат惊人的!', rating: 5 },
  { name: 'Roberto K.', role: 'Founder, Startup', text: 'La mejor inversión que hicimos. Nuestro sitio web es impresiónjante.', rating: 5 },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold cursor-pointer"
        >
          <span className="gradient-text">MODERN</span>
          <span className="text-white">WEB</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {['Servicios', 'Precios', 'Testimonios', 'Contacto'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ color: '#6366f1' }}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-2 rounded-full text-sm font-semibold"
          >
            Empezar
          </motion.button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass mt-2 mx-4 p-6 rounded-2xl"
          >
            {['Servicios', 'Precios', 'Testimonios', 'Contacto'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-3 text-gray-300"
                onClick={() => setMobileMenu(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-dark to-dark" />
      
      <motion.div style={{ y: y1 }} className="absolute top-20 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl" />
      <motion.div style={{ y: y2 }} className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span className="text-sm">La próxima generación de desarrollo web</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="text-white">Creamos </span>
            <span className="gradient-text">experiencias</span>
            <br />
            <span className="text-white">que impresionan</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Combina el poder de la IA con diseño de clase mundial. 
            Webs que no solo funcionan, <span className="text-pink-400">asombran</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 rounded-full font-semibold flex items-center gap-2"
            >
              Ver proyectos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass px-8 py-4 rounded-full font-semibold"
            >
              Hablar con IA
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 flex items-center justify-center gap-8 text-gray-500"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm">Next.js Expert</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm">AI Integration</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-sm">Premium Design</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 relative"
        >
          <div className="glass rounded-3xl p-1 glow">
            <div className="glass rounded-3xl overflow-hidden bg-dark-card">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-dark-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-sm text-gray-500">modernweb.app</span>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {skills.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className="glass p-4 rounded-2xl text-center"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center mx-auto mb-3`}>
                        <skill.icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="font-semibold">{skill.name}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Servicios</span> que(transforman)
          </h2>
          <p className="text-gray-400 text-lg">Todo lo que necesitas para destacar en digital</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="precios" className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-purple-900/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Inversión que <span className="gradient-text">retorna</span>
          </h2>
          <p className="text-gray-400 text-lg">Planes diseñados para tu crecimiento</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricing.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass p-8 rounded-3xl relative ${plan.popular ? 'ring-2 ring-pink-500 scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-1 rounded-full text-xs font-semibold">
                  Más popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold gradient-text mb-6">{plan.price}</div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-xl font-semibold ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600' 
                    : 'glass'
                }`}
              >
                Empezar
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonios" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Lo que dicen <span className="gradient-text">clientes</span>
          </h2>
          <p className="text-gray-400 text-lg">Resultados que hablan por sí solos</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-gray-300 mb-6">"{testimonial.text}"</p>
              <div>
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-16 border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="text-2xl font-bold mb-2">
              <span className="gradient-text">MODERN</span>
              <span className="text-white">WEB</span>
            </div>
            <p className="text-gray-500">Creando el futuro del desarrollo web</p>
          </div>
          <div className="flex gap-6">
            {[Bot, Globe, Code2, MessageSquare].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-10 h-10 glass rounded-full flex items-center justify-center cursor-pointer"
              >
                <Icon className="w-5 h-5" />
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center text-gray-500 text-sm">
          © 2026 ModernWeb. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="bg-dark min-h-screen">
      <div className="noise" />
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;