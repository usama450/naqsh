export default function Contact() {
  return (
    <main className="grain bg-[#0F0F10] text-white min-h-screen px-8 md:px-14 py-24">
      <h1 className="text-4xl tracking-wide uppercase mb-8">Contact</h1>

      <p className="text-neutral-400 max-w-xl leading-relaxed mb-10">
        For order questions, collaborations, or wholesale inquiries — reach out.
      </p>

      <div className="border border-white/10 p-6 max-w-xl">
        <p className="text-sm text-neutral-400 mb-2">Email</p>
        <p className="tracking-wide">support@naqshwear.com</p>

        <div className="h-px bg-white/10 my-6" />

        <p className="text-sm text-neutral-400 mb-2">Instagram</p>
        <p className="tracking-wide">@naqsh</p>
      </div>

      <p className="text-xs text-neutral-500 mt-8">
        Ships from Canada • Worldwide delivery available
      </p>
    </main>
  );
}
