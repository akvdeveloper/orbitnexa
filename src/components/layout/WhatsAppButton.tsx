import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "+918789315794"; // Replace with actual number
  const message = encodeURIComponent("Hi OrbitNexa, I'm interested in your services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp text-white shadow-lg hover:bg-whatsapp-hover hover:scale-110 transition-all duration-300 animate-pulse-glow"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};

export default WhatsAppButton;
