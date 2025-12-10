import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, MapPin, ChevronDown } from 'lucide-react';

type BookingData = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  location: string;
  package: string;
  message: string;
};

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    location: '',
    package: 'portrait',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    // FormSubmit will handle the submission
    // We'll keep the loading state for better UX
    setIsSubmitting(true);
    // The form will be submitted to FormSubmit
    // We'll let the form submit naturally to allow FormSubmit to handle it
    // The success/error handling will be done through FormSubmit's UI
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  if (!isOpen) return null;
  
  // Handle window object for server-side rendering
  const nextUrl = typeof window !== 'undefined' ? window.location.origin + '/thank-you' : '';

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        {/* Modal container */}
        <div className="inline-block align-bottom bg-[#0a0a0a] rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full border border-white/10">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {/* Progress indicator */}
          <div className="h-1 bg-white/5">
            <div 
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <div className="px-8 py-10 sm:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-serif font-medium text-white mb-2">
                {step === 1 && 'Select a Package'}
                {step === 2 && 'Your Details'}
                {step === 3 && 'Booking Confirmed!'}
              </h2>
              <p className="text-gray-400 text-sm">
                {step === 1 && 'Choose the perfect photography package for your needs'}
                {step === 2 && 'Fill in your details to complete the booking'}
                {step === 3 && 'Your session has been successfully booked!'}
              </p>
            </div>

            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {[
                  {
                    id: 'portrait',
                    title: 'Portrait Session',
                    price: '$299',
                    duration: '1-2 hours',
                    includes: ['20+ edited photos', '1 location', 'Online gallery', 'Print release'],
                    popular: true
                  },
                  {
                    id: 'couple',
                    title: 'Couple/Family',
                    price: '$499',
                    duration: '2-3 hours',
                    includes: ['40+ edited photos', '1-2 locations', 'Online gallery', 'Print release'],
                    popular: false
                  },
                  {
                    id: 'wedding',
                    title: 'Wedding',
                    price: '$2,999',
                    duration: 'Full day',
                    includes: ['All day coverage', '500+ edited photos', 'Online gallery', 'Print release', 'Engagement session'],
                    popular: false
                  },
                  {
                    id: 'event',
                    title: 'Event',
                    price: 'Custom',
                    duration: 'Custom',
                    includes: ['Custom hours', 'Fully edited gallery', 'Online gallery', 'Print release'],
                    popular: false
                  }
                ].map((pkg) => (
                  <div 
                    key={pkg.id}
                    onClick={() => {
                      setFormData(prev => ({ ...prev, package: pkg.id }));
                      nextStep();
                    }}
                    className={`relative p-6 rounded-xl border transition-all cursor-pointer hover:border-accent/50 hover:bg-white/5 ${
                      formData.package === pkg.id ? 'border-accent/50 bg-white/5' : 'border-white/10'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-black text-xs font-bold px-3 py-1 rounded-full">
                        POPULAR
                      </div>
                    )}
                    <h3 className="text-xl font-medium text-white mb-2">{pkg.title}</h3>
                    <div className="text-3xl font-serif text-accent mb-4">{pkg.price}</div>
                    <div className="text-sm text-gray-400 mb-4">{pkg.duration}</div>
                    <ul className="space-y-2 text-sm text-gray-300">
                      {pkg.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center">
                          <svg className="w-4 h-4 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {step === 2 && (
              <form 
                action="https://formsubmit.co/brianisaji40@gmail.com" 
                method="POST" 
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                {/* FormSubmit Configuration */}
                <input type="hidden" name="_subject" value="New Booking Request" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value={nextUrl} />
                <input type="hidden" name="_captcha" value="false" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                        placeholder="+1 (___) ___-____"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <select
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-10 py-3 bg-[#111] border border-white/10 rounded-lg text-white appearance-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                      >
                        <option value="">Select location</option>
                        <option value="nairobi">Nairobi</option>
                        <option value="mombasa">Mombasa</option>
                        <option value="nakuru">Nakuru</option>
                        <option value="kisumu">Kisumu</option>
                        <option value="eldoret">Eldoret</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>
                  
                  {/* Hidden field for package type */}
                  <input type="hidden" name="package" value={formData.package} />

                  <div className="relative">
                    <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">Preferred Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-1">Preferred Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-10 py-3 bg-[#111] border border-white/10 rounded-lg text-white appearance-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                      >
                        <option value="">Select time</option>
                        <option value="09:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Additional Notes</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-[#111] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                    placeholder="Tell us about your vision, special requests, or any questions you might have..."
                  ></textarea>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-accent hover:bg-accent/90 text-black font-medium rounded-full transition-all hover:shadow-lg hover:shadow-accent/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      'Book Now'
                    )}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-medium text-white mb-2">Booking Confirmed!</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Thank you for your booking! We've sent a confirmation to <span className="text-white">{formData.email}</span>. 
                  We'll be in touch within 24 hours to finalize the details.
                </p>
                <div className="bg-[#111] rounded-xl p-6 max-w-md mx-auto mb-8 text-left">
                  <h4 className="font-medium text-white mb-4">Booking Summary</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Package:</span>
                      <span className="text-white">
                        {formData.package === 'portrait' && 'Portrait Session'}
                        {formData.package === 'couple' && 'Couple/Family'}
                        {formData.package === 'wedding' && 'Wedding'}
                        {formData.package === 'event' && 'Event'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Date:</span>
                      <span className="text-white">
                        {formData.date ? new Date(formData.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        }) : 'Not specified'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Time:</span>
                      <span className="text-white">{formData.time || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Location:</span>
                      <span className="text-white capitalize">{formData.location || 'Not specified'}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="px-8 py-3 bg-accent hover:bg-accent/90 text-black font-medium rounded-full transition-all hover:shadow-lg hover:shadow-accent/20"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
