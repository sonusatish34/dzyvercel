import { FaWhatsapp } from "react-icons/fa";

const WhatsAppFloatingButton = () => {
  const whatsappUrl =
    "https://api.whatsapp.com/send/?phone=919111911162&text=Hi+I+am+looking+for+farmhouse+booking&type=phone_number&app_absent=0";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed lg:bottom-6 lg:right-6 bottom-3 right-3 z-50 flex items-center justify-center p-3 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20ba5a] hover:scale-110 transition-all duration-300"
    >
      <FaWhatsapp className="w-7 h-7" />
    </a>
  );
};

export default WhatsAppFloatingButton;