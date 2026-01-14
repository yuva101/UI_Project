export default function ContactDetails() {
  return (
    // Add text-left and items-start here to force left alignment
    <div className="flex flex-col items-start text-left space-y-10 w-full">
      
      {/* Heading Section */}
      <div>
        <h1 className="font-semibold text-4xl text-gray-900 mb-4">GET IN TOUCH...!!!</h1>
        <p className="text-gray-500 max-w-sm">
          Drop us a message to get more updates about our enterprise technology solutions and services.
        </p>
      </div>

      {/* Address Section */}
      <div className="flex flex-col items-start">
        <h3 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-2">Address</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          Pepagora<br />
          2nd Floor, Pranesh Enclaves, Bearing Door No,<br />
          Puliakulam Rd, Pappanaickenpalayam<br />
          Coimbatore, India
        </p>
      </div>

      {/* Phone Section */}
      <div className="flex flex-col items-start">
        <h3 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-2">Phone</h3>
          <button>View Number🔒</button>
         <p className="text-gray-500 text-sm">+91 95003 ***** </p> 
      </div>
      {/* Buttons Section */}
      <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-100 w-full">
        <button className="border border-gray-300 px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-gray-50">
          📞 Call us
        </button>
        <button className="border border-gray-300 px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-gray-50">
          💬 Send Message
        </button>
        <button className="border border-gray-300 px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-gray-50">
          ✉️ Send Email
        </button>
      </div>
      
    </div>
  );
}