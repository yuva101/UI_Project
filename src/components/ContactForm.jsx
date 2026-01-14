export default function ContactForm({ onSubmit }) {
  const handleSubmit = e => {
    e.preventDefault();

    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());
    onSubmit(data);
    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <input name="name" required placeholder="Your name*" className="input" />
      <input name="email" required placeholder="Email*" className="input" />
      <input name="phone" placeholder="Phone" className="input" />
      <input name="company" placeholder="Company" className="input" />
      <input name="location" placeholder="Location" className="input sm:col-span-2" />
      <textarea name="description" placeholder="Description" className="input sm:col-span-2 h-28"></textarea>
      <button className=" bg-black text-white py-3 rounded sm:col-span-2">Submit →</button>
    </form>
  );
}
