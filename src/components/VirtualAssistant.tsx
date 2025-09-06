import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface FAQ {
  question: string;
  answer: string;
  keywords: string[];
}

export default function VirtualAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "¡Hola! Soy el asistente virtual de CARMEXLU. ¿En qué puedo ayudarte hoy?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const faqs: FAQ[] = [
    {
      question: "¿Qué servicios ofrecen?",
      answer: "Ofrecemos fabricación de cajas secas, plataformas, redilas, campers, cajas refrigeradas y rampas hidráulicas. Todos nuestros productos son personalizados según las necesidades del cliente.",
      keywords: ["servicios", "productos", "fabricación", "qué hacen"]
    },
    {
      question: "¿Cuánto tiempo tarda la fabricación?",
      answer: "El tiempo de fabricación varía según el producto y las especificaciones. Generalmente entre 2-4 semanas. Te daremos un tiempo exacto al solicitar tu cotización.",
      keywords: ["tiempo", "fabricación", "entrega", "cuánto tarda"]
    },
    {
      question: "¿Ofrecen garantía?",
      answer: "Sí, todos nuestros productos incluyen garantía. La duración varía según el tipo de producto, desde 1 año hasta 3 años en componentes principales.",
      keywords: ["garantía", "warranty", "cobertura"]
    },
    {
      question: "¿Hacen envíos a toda la República?",
      answer: "Sí, realizamos envíos a toda la República Mexicana. Los costos de envío se calculan según la distancia y el tamaño del producto.",
      keywords: ["envíos", "entrega", "república", "méxico", "shipping"]
    },
    {
      question: "¿Cómo solicito una cotización?",
      answer: "Puedes solicitar una cotización llenando nuestro formulario en la página o contactándonos directamente por WhatsApp. Te responderemos en menos de 24 horas.",
      keywords: ["cotización", "precio", "presupuesto", "costo"]
    },
    {
      question: "¿Qué materiales utilizan?",
      answer: "Utilizamos materiales de primera calidad: acero estructural, aluminio, fibra de vidrio y componentes certificados. Todos con tratamientos anticorrosivos.",
      keywords: ["materiales", "calidad", "acero", "aluminio"]
    },
    {
      question: "¿Tienen instalación?",
      answer: "Sí, ofrecemos servicio de instalación profesional con técnicos certificados. También incluimos capacitación para el uso correcto del equipo.",
      keywords: ["instalación", "montaje", "técnicos", "servicio"]
    }
  ];

  const predefinedQuestions = [
    "¿Qué servicios ofrecen?",
    "¿Cuánto tiempo tarda la fabricación?",
    "¿Cómo solicito una cotización?",
    "¿Ofrecen garantía?"
  ];

  const findAnswer = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    for (const faq of faqs) {
      if (faq.keywords.some(keyword => input.includes(keyword.toLowerCase()))) {
        return faq.answer;
      }
    }
    
    return "Gracias por tu pregunta. Para obtener información más específica, te recomiendo contactarnos directamente por WhatsApp al 55-1092-3671 o solicitar una cotización personalizada.";
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: text,
      isBot: false,
      timestamp: new Date()
    };

    const botResponse: Message = {
      id: messages.length + 2,
      text: findAnswer(text),
      isBot: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setInputText('');
  };

  const handlePredefinedQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-MX', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Asistente CARMEXLU</h3>
                <p className="text-xs text-blue-100">En línea</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[80%] ${message.isBot ? 'order-2' : 'order-1'}`}>
                  <div
                    className={`p-3 rounded-2xl ${
                      message.isBot
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 px-2">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
                {message.isBot && (
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 order-1 flex-shrink-0">
                    <Bot className="w-4 h-4 text-blue-600" />
                  </div>
                )}
                {!message.isBot && (
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center ml-2 order-2 flex-shrink-0">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Predefined Questions */}
          {messages.length <= 2 && (
            <div className="p-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">Preguntas frecuentes:</p>
              <div className="space-y-2">
                {predefinedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handlePredefinedQuestion(question)}
                    className="w-full text-left text-sm bg-gray-50 hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
                placeholder="Escribe tu pregunta..."
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={() => handleSendMessage(inputText)}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}