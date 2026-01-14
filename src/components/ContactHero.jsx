export default function ContactHero() {
  return (
    // Changed bg-gradient to solid black and added explicit padding/alignment
    <div className="bg-black text-white py-16 px-10 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col items-start">
        {/* Changed text and opacity to match design breadcrumb style */}
        <p className="text-sm text-gray-400 mb-2">Contact us</p>
        <h1 className="text-5xl font-medium tracking-tight hover">Let's Build Something Together...</h1>
      </div>
    </div>
  );
}