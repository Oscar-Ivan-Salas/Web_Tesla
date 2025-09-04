import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Zap, Calculator, Clock, CheckCircle, Phone, Mail, MapPin, Star, TrendingUp, Users, Wrench } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  quote?: QuoteData;
  isTyping?: boolean;
}

interface QuoteData {
  service: string;
  basePrice: number;
  finalPrice: number;
  factors: string[];
  validUntil: Date;
  municipalFee?: number;
  serviceFee?: number;
}

interface MonthlyData {
  clients: number;
  satisfaction: number;
  services: {
    itse: number;
    pozo: number;
    mant: number;
    inc: number;
  };
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '👋 ¡Hola! Soy TeslaBot, tu asistente eléctrico inteligente especializado en servicios para Huancayo.',
      sender: 'bot',
      timestamp: new Date()
    },
    {
      id: '2',
      text: '¿Sobre qué servicio te gustaría recibir información y precios referenciales?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(7); // Agosto (índice 7)
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago"];
  const fullMonthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto"];
  
  const monthlyData: MonthlyData[] = [
    { clients: 5, satisfaction: 92, services: { itse: 2, pozo: 3, mant: 10, inc: 1 } },
    { clients: 6, satisfaction: 93, services: { itse: 3, pozo: 4, mant: 11, inc: 2 } },
    { clients: 8, satisfaction: 94, services: { itse: 4, pozo: 5, mant: 14, inc: 2 } },
    { clients: 7, satisfaction: 95, services: { itse: 5, pozo: 5, mant: 15, inc: 3 } },
    { clients: 8, satisfaction: 95, services: { itse: 6, pozo: 3, mant: 15, inc: 4 } },
    { clients: 10, satisfaction: 96, services: { itse: 7, pozo: 6, mant: 18, inc: 5 } },
    { clients: 12, satisfaction: 97, services: { itse: 8, pozo: 7, mant: 20, inc: 7 } },
    { clients: 15, satisfaction: 98, services: { itse: 9, pozo: 8, mant: 22, inc: 8 } },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateQuote = (message: string): QuoteData | null => {
    const text = message.toLowerCase();
    
    if (text.includes('itse') || text.includes('certificado')) {
      return {
        service: 'Certificado ITSE',
        basePrice: 300,
        finalPrice: 518,
        municipalFee: 218,
        serviceFee: 300,
        factors: ['Pago municipalidad S/218', 'Gestión y trámites S/300', 'Evaluación técnica completa', 'Seguimiento hasta obtención'],
        validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      };
    }
    
    if (text.includes('pozo') || text.includes('tierra')) {
      return {
        service: 'Pozo a Tierra',
        basePrice: 1500,
        finalPrice: 2000,
        factors: ['Materiales de calidad premium', 'Instalación profesional certificada', 'Medición de resistividad', 'Certificado de conformidad'],
        validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
      };
    }
    
    if (text.includes('mantenimiento') || text.includes('preventivo')) {
      return {
        service: 'Mantenimiento Eléctrico',
        basePrice: 800,
        finalPrice: 1200,
        factors: ['Plan mensual personalizado', 'Revisión completa de instalaciones', 'Informe técnico detallado', 'Atención de emergencias'],
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      };
    }
    
    if (text.includes('incendio') || text.includes('alarma')) {
      return {
        service: 'Sistema Contra Incendios',
        basePrice: 2500,
        finalPrice: 3500,
        factors: ['Detectores de humo inteligentes', 'Alarmas sonoras y visuales', 'Panel de control central', 'Instalación y configuración'],
        validUntil: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000)
      };
    }
    
    return null;
  };

  const generateBotResponse = (userMessage: string): string => {
    const text = userMessage.toLowerCase();
    
    if (text.includes('hola') || text.includes('buenos')) {
      return '¡Hola! Bienvenido a Tesla Electricidad y Automatización S.A.C. Soy tu asistente especializado con más de 10 años de experiencia. Puedo ayudarte con información detallada y generar cotizaciones precisas al instante. ¿Qué servicio necesitas?';
    }
    
    if (text.includes('precio') || text.includes('costo') || text.includes('cotizar')) {
      return 'Perfecto, puedo generar una cotización inmediata y detallada. Solo menciona el servicio que necesitas: ITSE, Pozo a Tierra, Mantenimiento Eléctrico, o Sistema Contra Incendios. Nuestros precios son competitivos y transparentes.';
    }
    
    if (text.includes('itse')) {
      return 'El Certificado ITSE es fundamental para la operación legal de tu negocio en Huancayo. Incluye toda la gestión del trámite municipal, evaluación técnica completa y nuestra asesoría especializada. Tiempo estimado: 5-10 días hábiles.';
    }
    
    if (text.includes('pozo') || text.includes('tierra')) {
      return 'Nuestros pozos a tierra garantizan la seguridad eléctrica total de tus instalaciones. Utilizamos materiales de primera calidad, realizamos mediciones certificadas y cumplimos con todas las normativas vigentes. El precio varía según el tipo de terreno.';
    }
    
    if (text.includes('mantenimiento')) {
      return 'El mantenimiento preventivo evita fallas costosas y garantiza la continuidad operativa de tu negocio. Incluye revisiones programadas, limpieza de contactos, medición de aislamientos e informes técnicos detallados.';
    }
    
    if (text.includes('incendio')) {
      return 'Los sistemas contra incendios son obligatorios para muchos negocios y salvan vidas. Diseñamos e instalamos sistemas completos con detectores inteligentes, alarmas de última generación y panel de control centralizado.';
    }
    
    if (text.includes('gracias')) {
      return '¡De nada! Estoy aquí para ayudarte 24/7 con cualquier consulta técnica. Si necesitas más información o quieres agendar una visita técnica gratuita, solo dímelo. También puedes contactarnos directamente por WhatsApp.';
    }
    
    if (text.includes('whatsapp') || text.includes('contacto')) {
      return 'Puedes contactarnos directamente por WhatsApp al +51 906 315 961. También estamos ubicados en Jr. los Narcisos Mz H lote 4, Urb. San Carlos, Huancayo. ¡Estamos listos para atenderte!';
    }
    
    return 'Entiendo tu consulta. Somos especialistas en servicios eléctricos para Huancayo: ITSE, Pozos a Tierra, Mantenimiento Eléctrico y Sistemas Contra Incendios. ¿Sobre cuál te gustaría saber más? Puedo generar una cotización detallada al instante.';
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate realistic AI processing time
    await new Promise(resolve => setTimeout(resolve, 1800));

    const quote = generateQuote(inputText);
    const botResponse = generateBotResponse(inputText);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponse,
      sender: 'bot',
      timestamp: new Date(),
      quote
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleServiceSelect = (service: string) => {
    const serviceMessages = {
      itse: 'Quisiera cotizar un Certificado ITSE',
      pozo: 'Necesito información sobre Pozos de Tierra',
      mantenimiento: 'Me interesa el Mantenimiento Eléctrico',
      incendios: 'Quiero saber más de Sistemas Contra Incendios'
    };
    
    setInputText(serviceMessages[service as keyof typeof serviceMessages]);
  };

  const openWhatsApp = () => {
    const message = "Hola, vengo de su página web y necesito una cotización.";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=51906315961&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const QuoteCard = ({ quote }: { quote: QuoteData }) => (
    <div className="mt-4 p-5 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 rounded-2xl shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
          <Calculator className="w-5 h-5 text-white" />
        </div>
        <h4 className="font-bold text-blue-900 text-lg">Cotización Instantánea</h4>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-white rounded-lg">
          <span className="font-semibold text-gray-700">{quote.service}</span>
          <span className="text-3xl font-bold text-blue-600">S/ {quote.finalPrice.toLocaleString()}</span>
        </div>
        
        {quote.municipalFee && quote.serviceFee && (
          <div className="text-sm text-gray-600 bg-white p-3 rounded-lg">
            <p className="font-medium mb-2">Desglose de costos:</p>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Pago municipalidad:</span>
                <span className="font-semibold">S/ {quote.municipalFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Nuestro servicio:</span>
                <span className="font-semibold">S/ {quote.serviceFee.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="text-sm text-gray-600 bg-white p-3 rounded-lg">
          <p className="font-medium mb-2">Incluye:</p>
          <ul className="space-y-1">
            {quote.factors.map((factor, index) => (
              <li key={index} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-2 rounded-lg">
          <Clock className="w-4 h-4" />
          <span>Válido hasta: {quote.validUntil.toLocaleDateString('es-PE')}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button 
            onClick={openWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            WhatsApp
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200">
            Aceptar Cotización
          </button>
        </div>
      </div>
    </div>
  );

  const currentData = monthlyData[selectedMonth];
  const totalServices = Object.values(currentData.services).reduce((a, b) => a + b, 0);
  const maxServices = Math.max(...monthlyData.flatMap(month => Object.values(month.services)));

  const ServiceCard = ({ title, icon, images, description }: { title: string; icon: string; images: string[]; description: string }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-blue-200">
      <div className="grid grid-cols-2 grid-rows-2 gap-2 mb-6 h-48">
        <div 
          className="row-span-2 rounded-xl bg-cover bg-center border-2 border-blue-600 hover:scale-105 transition-transform duration-300"
          style={{ backgroundImage: `url(${images[0]})` }}
        />
        <div 
          className="rounded-xl bg-cover bg-center border-2 border-blue-600 hover:scale-105 transition-transform duration-300"
          style={{ backgroundImage: `url(${images[1]})` }}
        />
        <div 
          className="rounded-xl bg-cover bg-center border-2 border-blue-600 hover:scale-105 transition-transform duration-300"
          style={{ backgroundImage: `url(${images[2]})` }}
        />
      </div>
      <h3 className="text-xl font-semibold text-blue-900 mb-3 flex items-center gap-2">
        <span className="text-2xl">{icon}</span>
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400/10 rounded-full blur-xl animate-bounce"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-400/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-white/5 rounded-full blur-lg animate-ping"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Expertos en Seguridad Eléctrica y Certificación ITSE
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Garantizamos la operatividad y legalidad de tu negocio en Huancayo
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            Cotizar ahora ⚡
          </button>
        </div>
      </section>

      {/* Dynamic Dashboard */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Nuestro Crecimiento Exitoso en 2025</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Simulación de nuestro rendimiento operativo. Cada mes superamos nuestras metas gracias a la confianza de clientes como tú.
            </p>
          </div>

          {/* Month Selector */}
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {months.map((month, index) => (
              <button
                key={month}
                onClick={() => setSelectedMonth(index)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedMonth === index
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-blue-600 hover:bg-blue-50 shadow-md'
                }`}
              >
                {month}
              </button>
            ))}
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Chart */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">
                Servicios Realizados ({fullMonthNames[selectedMonth]})
              </h3>
              <div className="h-80 flex items-end justify-around border-l-2 border-b-2 border-gray-300 p-4">
                {Object.entries(currentData.services).map(([key, value]) => {
                  const colors = {
                    itse: 'from-blue-500 to-blue-700',
                    pozo: 'from-green-500 to-green-700',
                    mant: 'from-yellow-500 to-yellow-700',
                    inc: 'from-red-500 to-red-700'
                  };
                  const labels = {
                    itse: 'ITSE',
                    pozo: 'Pozos',
                    mant: 'Mantenim.',
                    inc: 'Incendios'
                  };
                  
                  return (
                    <div key={key} className="flex flex-col items-center">
                      <div className="relative group">
                        <div
                          className={`w-12 bg-gradient-to-t ${colors[key as keyof typeof colors]} rounded-t-lg transition-all duration-700 hover:scale-105`}
                          style={{ height: `${(value / maxServices) * 100}%`, minHeight: '20px' }}
                        />
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {value} servicios
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-gray-600 mt-2">
                        {labels[key as keyof typeof labels]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* KPIs */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">
                Métricas Clave ({fullMonthNames[selectedMonth]})
              </h3>
              <div className="space-y-6">
                <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-blue-900">{currentData.clients}</div>
                  <div className="text-sm text-gray-600">Nuevos Clientes</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <Wrench className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-green-900">{totalServices}</div>
                  <div className="text-sm text-gray-600">Servicios Totales</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                  <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <div className="text-3xl font-bold text-yellow-900">{currentData.satisfaction}%</div>
                  <div className="text-sm text-gray-600">Satisfacción</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-16">Nuestros Servicios Especializados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Certificado ITSE"
              icon="📋"
              images={[
                'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=300&h=400&fit=crop',
                'https://images.unsplash.com/photo-1554494541-34d7d1a25883?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=200&h=200&fit=crop'
              ]}
              description="Gestión completa para la Inspección Técnica de Seguridad en Edificaciones, indispensable para tu licencia de funcionamiento."
            />
            <ServiceCard
              title="Pozo de Tierra"
              icon="⚡"
              images={[
                'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=400&fit=crop',
                'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1601131498642-7208d13b4697?w=200&h=200&fit=crop'
              ]}
              description="Instalación y mantenimiento de sistemas de puesta a tierra para proteger tus equipos y personal contra fallas eléctricas."
            />
            <ServiceCard
              title="Mantenimiento Eléctrico"
              icon="🔧"
              images={[
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=400&fit=crop',
                'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1579483324903-bdf25585c54c?w=200&h=200&fit=crop'
              ]}
              description="Planes de mantenimiento preventivo y correctivo para instalaciones comerciales e industriales."
            />
            <ServiceCard
              title="Sistema Contra Incendios"
              icon="🧯"
              images={[
                'https://images.unsplash.com/photo-1561053913-5a7e6be95754?w=300&h=400&fit=crop',
                'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=200&h=200&fit=crop'
              ]}
              description="Diseño e instalación de sistemas de detección y alarma de incendios, cumpliendo con normativas de seguridad."
            />
            <ServiceCard
              title="Diseño de Tableros"
              icon="📊"
              images={[
                'https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=400&fit=crop',
                'https://images.unsplash.com/photo-1614757329973-9a3d49c69316?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1596043534923-a2c6b0394862?w=200&h=200&fit=crop'
              ]}
              description="Fabricación de tableros eléctricos de control y distribución personalizados para tu operación."
            />
            <ServiceCard
              title="Venta de Suministros"
              icon="🛒"
              images={[
                'https://images.unsplash.com/photo-1580920469275-fc7f52f43168?w=300&h=400&fit=crop',
                'https://images.unsplash.com/photo-1617045483163-3e3a9a7a6e6e?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1621905252472-e8ace315ad65?w=200&h=200&fit=crop'
              ]}
              description="Amplio stock de materiales eléctricos de alta calidad: cables, interruptores y componentes de las mejores marcas."
            />
          </div>
        </div>
      </section>

      {/* Advanced Chatbot Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">🤖 TeslaBot - Asistente Inteligente 24/7</h2>
            <p className="text-xl text-blue-100">El chatbot más avanzado del sector eléctrico en Perú</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">TeslaBot Pro</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-100">En línea - Respuesta inmediata</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages Container */}
            <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'user' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-blue-600 text-white'
                    }`}>
                      {message.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                    </div>
                    
                    <div className={`rounded-2xl px-5 py-4 ${
                      message.sender === 'user'
                        ? 'bg-green-500 text-white rounded-br-md'
                        : 'bg-white text-gray-800 rounded-bl-md shadow-lg border border-gray-100'
                    }`}>
                      <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: message.text }}></p>
                      {message.quote && <QuoteCard quote={message.quote} />}
                      <p className={`text-xs mt-3 ${
                        message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString('es-PE')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-bl-md px-5 py-4 shadow-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-gray-200">
              <div className="flex gap-3 mb-4">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu mensaje aquí..."
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  disabled={isTyping}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isTyping}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all duration-200 transform hover:scale-105"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              
              {/* Quick Service Buttons */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                {[
                  { key: 'itse', label: '📋 ITSE', text: 'Necesito certificado ITSE' },
                  { key: 'pozo', label: '⚡ Pozo Tierra', text: 'Cotizar pozo a tierra' },
                  { key: 'mantenimiento', label: '🔧 Mantenimiento', text: 'Mantenimiento preventivo' },
                  { key: 'incendios', label: '🧯 Contra Incendios', text: 'Sistema contra incendios' }
                ].map((service) => (
                  <button
                    key={service.key}
                    onClick={() => setInputText(service.text)}
                    className="px-3 py-2 text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-200 font-semibold"
                  >
                    {service.label}
                  </button>
                ))}
              </div>
              
              <div className="text-center mt-4">
                <button
                  onClick={openWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-full transition-all duration-200 flex items-center gap-2 mx-auto"
                >
                  <Phone className="w-4 h-4" />
                  💬 Continuar en WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-12">Solicita tu Cotización</h2>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
            <form className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-2">Nombre Completo</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-0 bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Correo Electrónico</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border-0 bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Teléfono / WhatsApp</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border-0 bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Servicio de Interés</label>
                <select className="w-full px-4 py-3 rounded-xl border-0 bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400">
                  <option value="itse">Certificado ITSE</option>
                  <option value="pozo_tierra">Pozo de Tierra</option>
                  <option value="mantenimiento">Mantenimiento Eléctrico</option>
                  <option value="incendios">Sistema Contra Incendios</option>
                  <option value="tableros">Diseño de Tableros</option>
                  <option value="suministros">Venta de Suministros</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Mensaje</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-0 bg-white/90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Enviar Cotización
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-red-500 font-bold text-xl mb-4">Sobre Nosotros</h3>
              <p className="text-gray-300 leading-relaxed">
                TESLA ELECTRICIDAD Y AUTOMATIZACIÓN S.A.C. es una empresa líder en Huancayo, 
                dedicada a ofrecer soluciones eléctricas seguras, eficientes y con la más alta calidad.
              </p>
            </div>
            <div>
              <h3 className="text-red-500 font-bold text-xl mb-4">Nuestros Servicios</h3>
              <div className="space-y-2 text-gray-300">
                <p>• Certificado ITSE</p>
                <p>• Pozos de Tierra</p>
                <p>• Mantenimiento Eléctrico</p>
                <p>• Sistemas Contra Incendios</p>
              </div>
            </div>
            <div>
              <h3 className="text-red-500 font-bold text-xl mb-4">Contacto</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <span>Jr. los Narcisos Mz H lote 4. Urb. San Carlos, Huancayo, Perú</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-red-500" />
                  <a href="https://api.whatsapp.com/send?phone=51906315961" className="hover:text-white transition-colors">
                    +51 906 315 961
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-red-500" />
                  <a href="mailto:contacto@tesla-electricidad.pe" className="hover:text-white transition-colors">
                    contacto@tesla-electricidad.pe
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TESLA ELECTRICIDAD Y AUTOMATIZACIÓN S.A.C. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110 z-50 flex items-center justify-center"
      >
        <Phone className="w-8 h-8" />
      </button>

      {/* Features Section */}
      <div className="fixed bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-gray-200 z-40">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-gray-700">IA Activa</span>
        </div>
      </div>
    </div>
  );
}

export default App;