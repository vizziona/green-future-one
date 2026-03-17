import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import momoLogo from "@/assets/momo.jpg";
import paypalLogo from "@/assets/paypal.png";
import visaLogo from "@/assets/Visa.jpg";
import mastercardLogo from "@/assets/mastercard.png";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DonateModal = ({ isOpen, onClose }: DonateModalProps) => {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("RWF");
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVC, setCardCVC] = useState("");
  const modalRef = useRef(null);

  const currencies = [
    { code: "RWF", name: "Rwandan Franc" },
    { code: "USD", name: "US Dollar" },
    { code: "EUR", name: "Euro" },
    { code: "GBP", name: "British Pound" },
    { code: "KES", name: "Kenyan Shilling" },
    { code: "UGX", name: "Ugandan Shilling" },
  ];

  const paymentMethods = [
    { id: "mtn", name: "MTN Mobile Money", logo: momoLogo, requiresPhone: true },
    { id: "paypal", name: "PayPal", logo: paypalLogo, requiresEmail: true },
    { id: "visa", name: "Visa", logo: visaLogo, requiresCard: true },
    { id: "mastercard", name: "Mastercard", logo: mastercardLogo, requiresCard: true },
  ];

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Donation submitted:", {
      amount,
      currency,
      selectedPayment,
      phoneNumber,
      cardNumber,
    });
    onClose();
  };

  const quickAmounts = [5000, 10000, 50000, 100000];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            className="bg-white shadow-2xl w-full max-w-md h-auto max-h-[95vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            style={{
              clipPath: "polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)",
              border: "3px solid #BEDC62",
            }}
          >
            {/* Form */}
            <form onSubmit={handleSubmit} className="px-5 pt-3 pb-5 space-y-4 relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Amount Input */}
              <div>
                <h2 className="text-xl font-bold text-[#BEDC62] mb-3 text-center">Donate</h2>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Donation Amount
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                    required
                    min="1000"
                  />
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="px-2 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm bg-white cursor-pointer"
                  >
                    {currencies.map((curr) => (
                      <option key={curr.code} value={curr.code}>
                        {curr.code}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Quick Amount Buttons */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {quickAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAmount(amt.toString())}
                      className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-[#BEDC62] hover:text-[#152F50] rounded-md transition-colors"
                    >
                      {amt.toLocaleString()} {currency}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Method Selection */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Select Payment Method
                </label>
                <div className="flex gap-1.5 justify-center">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-12 h-10 p-0.5 border-2 rounded-lg transition-all flex items-center justify-center ${
                        selectedPayment === method.id
                          ? "border-[#BEDC62] bg-green-50 shadow-md"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                      title={method.name}
                    >
                      <div className="w-full h-full p-1 flex items-center justify-center">
                        <img
                          src={method.logo}
                          alt={method.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Input Fields Based on Payment Method */}
              {selectedPayment === "mtn" && (
                <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      MTN Number
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+250 7XX XXX XXX"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                      required
                      pattern="[0-9]{9,10}"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Enter your MTN mobile money number
                    </p>
                  </div>
                </div>
              )}

              {selectedPayment === "paypal" && (
                <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      PayPal Email
                    </label>
                    <input
                      type="email"
                      value={paypalEmail}
                      onChange={(e) => setPaypalEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Enter your PayPal email address
                    </p>
                  </div>
                </div>
              )}

              {(selectedPayment === "visa" || selectedPayment === "mastercard") && (
                <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))
                      }
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                      required
                      maxLength={16}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, "");
                          if (val.length >= 2) {
                            val = val.slice(0, 2) + "/" + val.slice(2, 4);
                          }
                          setCardExpiry(val.slice(0, 5));
                        }}
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                        required
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        CVC
                      </label>
                      <input
                        type="text"
                        value={cardCVC}
                        onChange={(e) =>
                          setCardCVC(e.target.value.replace(/\D/g, "").slice(0, 3))
                        }
                        placeholder="123"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#152F50] focus:border-transparent text-gray-900 text-sm"
                        required
                        maxLength={3}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!amount || !selectedPayment}
                className="w-full bg-[#BEDC62] text-[#152F50] px-5 py-2.5 rounded-lg font-semibold hover:bg-[#a8c94f] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
              >
                Donate Now
                <svg className="w-5 h-5" fill="#152F50" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DonateModal;
