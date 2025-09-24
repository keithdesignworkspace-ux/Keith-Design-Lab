import React, { useEffect, useRef } from 'react';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ isOpen, onClose }) => {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 0);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // A real app would handle form submission logic here (e.g., API call)
    console.log("Form submitted");
    onClose(); // Close form on submission for this demo
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-slide-in"
      style={{ animationDuration: '0.3s' }}
      aria-modal="true"
      role="dialog"
    >
      <div
        ref={formRef}
        className="relative w-full max-w-md m-4 p-8 rounded-2xl border border-white/10 text-white"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close contact form"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-3xl font-bold mb-6 tracking-tighter">Start a Conversation</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 outline-none transition-all"
              placeholder="e.g., Jane Appleseed"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 outline-none transition-all"
              placeholder="jane.appleseed@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">How can I help?</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 outline-none transition-all resize-none"
              placeholder="Hello, I'd like to discuss a project..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full relative z-10 group px-8 py-3 rounded-full text-white font-medium tracking-tight text-sm transition-all duration-300
                       bg-gradient-to-b from-gray-800/50 to-black/50
                       border border-white/10
                       shadow-[inset_0_1px_0_rgba(255,255,255,0.1),_0_2px_4px_rgba(0,0,0,0.5)]
                       hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),_0_4px_8px_rgba(0,0,0,0.6)]
                       hover:from-gray-700/50 hover:to-black/50
                       active:scale-95 backdrop-blur-sm"
          >
             <span className="transition-transform duration-300 group-hover:translate-x-1">
               Send Inquiry →
             </span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;