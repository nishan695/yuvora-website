
export function WhatsAppButton() {
  const phoneNumber = '9779768560097'; // Replace with your WhatsApp number

  const message = encodeURIComponent(
    "Hello YUVORA TECH! I'm interested in your services. I'd like to know more."
  );

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with YUVORA TECH on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      {/* Tooltip */}
      <span className="pointer-events-none rounded-lg bg-[var(--color-charcoal)] px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2">
        Chat with us
      </span>

      {/* WhatsApp Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A] hover:shadow-xl">

        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

        {/* WhatsApp Icon */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-8 w-8"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.84 3 3 8.82 3 15.97c0 2.28.6 4.5 1.73 6.45L3 29l6.76-1.76a13.1 13.1 0 0 0 6.25 1.58h.01C23.16 28.82 29 23 29 15.85 29 8.7 23.18 3 16.01 3Zm0 23.6h-.01a10.9 10.9 0 0 1-5.55-1.52l-.4-.24-4.01 1.05 1.07-3.9-.26-.4a10.7 10.7 0 0 1-1.64-5.72c0-5.96 4.85-10.8 10.81-10.8 2.89 0 5.6 1.12 7.64 3.16a10.7 10.7 0 0 1 3.16 7.63c0 5.96-4.85 10.8-10.81 10.8Zm5.93-8.09c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.58-1.58-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.57-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.53-.72-.54h-.62c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.67.76.24 1.45.21 2 .13.61-.09 1.9-.77 2.17-1.51.27-.74.27-1.37.19-1.5-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </span>
    </a>
  );
}
