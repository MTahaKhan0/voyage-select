import { useState, useEffect } from "react";
import { X, Gift } from "lucide-react";

export default function LeadCaptureModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("vs-modal-dismissed");
    if (dismissed) return;

    const timer = setTimeout(() => setOpen(true), 12000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem("vs-modal-dismissed", "1");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    sessionStorage.setItem("vs-modal-dismissed", "1");
    setTimeout(() => setOpen(false), 2500);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/60" onClick={handleClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-slide-up">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close popup"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-5 mx-auto">
              <Gift className="w-7 h-7 text-gold" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-navy text-center mb-2">
              Your Journey Begins with 10% Off
            </h2>
            <p className="text-center text-gray-500 text-sm mb-6">
              Subscribe to receive exclusive travel deals, insider tips, and a
              <strong className="text-navy"> 10% discount</strong> on your first booking.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 bg-gold text-navy font-semibold rounded-lg hover:bg-gold-light transition-colors text-sm"
              >
                Claim My 10% Discount
              </button>
            </form>
            <p className="text-xs text-gray-400 text-center mt-3">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="text-xl font-serif font-bold text-navy mb-2">
              Welcome Aboard!
            </h3>
            <p className="text-gray-500 text-sm">
              Check your inbox for your exclusive 10% discount code.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
