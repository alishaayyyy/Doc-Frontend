import { useState } from 'react';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { 
      q: "How do I book an appointment?", 
      a: "Navigate to the 'Find Doctors' page, search for your preferred doctor, select an available date/time, and click 'Book Appointment'." 
    },
    { 
      q: "Can I cancel or reschedule my appointment?", 
      a: "Yes, you can cancel or reschedule via the 'My Appointments' section, provided the appointment hasn't started yet." 
    },
    { 
      q: "Is my personal and medical data secure?", 
      a: "Absolutely. We use industry-standard encryption protocols to ensure that all your personal and health-related data remains private and secure." 
    },
    { 
      q: "How can I contact a doctor directly?", 
      a: "Currently, our platform facilitates appointment bookings. Once booked, you can discuss further details with the doctor during the appointment." 
    },
    { 
      q: "Are the doctors verified on this platform?", 
      a: "Yes, we verify all doctor profiles and credentials before allowing them to accept appointments on our platform." 
    }
  ];

  return (
    <div className="p-8 text-white max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-blue-400">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((item, index) => (
          <div key={index} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-all duration-200">
            <button 
              className="w-full text-left p-4 font-semibold hover:bg-white/5 flex justify-between items-center"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {item.q}
              <span className="text-blue-400 font-bold text-xl">{openIndex === index ? '-' : '+'}</span>
            </button>
            {openIndex === index && (
              <div className="p-4 pt-0 text-gray-400 border-t border-white/5 animate-in slide-in-from-top-2">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;