import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Camera,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Package,
  Check,
  Star
} from 'lucide-react';

export const BookShootPage: React.FC = () => {
  const { createBooking, setClientTab, userName, userEmail, formatCurrency, photographers } = useApp();
  const [step, setStep] = useState(1);

  // Form State
  const [shootType, setShootType] = useState<'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other'>('Wedding');
  const [date, setDate] = useState('2026-08-15');
  const [startTime, setStartTime] = useState('10:00 AM');
  const [endTime, setEndTime] = useState('08:00 PM');
  const [location, setLocation] = useState('Marina Bay Sands, Singapore');
  const [notes, setNotes] = useState('Looking for full-day coverage with pre-wedding portrait session and drone highlights.');
  const [photographer, setPhotographer] = useState('Alex Morgan');
  const [photographerId, setPhotographerId] = useState('ph-1');
  const [packageType, setPackageType] = useState<'Basic' | 'Standard' | 'Premium'>('Premium');

  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  const getPackagePrice = () => {
    if (packageType === 'Premium') return 3800;
    if (packageType === 'Standard') return 1800;
    return 850;
  };

  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'PayPal' | 'PayNow' | 'ApplePay' | 'UPI'>('Card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');
  const [paynowId, setPaynowId] = useState('');
  const [upiId, setUpiId] = useState('');
  const [paymentError, setPaymentError] = useState('');

  const handleFinalSubmit = () => {
    setStep(7); // Payment step!
  };

  const handlePaymentMethodChange = (method: 'Card' | 'PayPal' | 'PayNow' | 'ApplePay' | 'UPI') => {
    setPaymentMethod(method);
    setPaymentError('');
  };

  const handlePayment = () => {
    setPaymentError('');
    if (paymentMethod === 'Card') {
      if (!cardNumber.trim() || !expiryDate.trim() || !cvc.trim()) {
        setPaymentError('Please fill in all card details.');
        return;
      }
    } else if (paymentMethod === 'PayPal') {
      if (!paypalEmail.trim()) {
        setPaymentError('Please enter your PayPal email.');
        return;
      }
    } else if (paymentMethod === 'PayNow') {
      if (!paynowId.trim()) {
        setPaymentError('Please enter your PayNow ID / Mobile Number.');
        return;
      }
    } else if (paymentMethod === 'UPI') {
      if (!upiId.trim()) {
        setPaymentError('Please enter your UPI ID.');
        return;
      }
    }

    setIsProcessingPayment(true);
    setTimeout(() => {
      const newB = createBooking({
        clientName: userName || 'Sarah Tan',
        clientEmail: userEmail || 'client@shootflow.com',
        shootType,
        date,
        startTime,
        endTime,
        location,
        packageType,
        notes,
        amountSGD: getPackagePrice(),
        photographerName: photographer,
        photographerId: photographerId
      });
      setCreatedBookingId(newB.id);
      setIsProcessingPayment(false);
      setStep(8); // Confirmation step!
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      
      {/* Title & Progress Bar */}
      {step < 8 && (
        <div className="space-y-4 text-center relative">
          <button 
            onClick={() => setClientTab('dashboard')} 
            className="absolute left-0 top-0 sm:top-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-700 transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Cancel
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#118C76] text-xs font-bold mt-10 sm:mt-0">
            <Sparkles className="w-3.5 h-3.5" />
            Shoot Booking Wizard
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Book a Photography Shoot</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Complete the 6 quick steps below to submit your shoot request.</p>

          {/* Stepper indicator */}
          <div className="flex items-center justify-between max-w-lg mx-auto pt-4 px-2">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step === s
                    ? 'bg-[#16B296] text-white ring-4 ring-emerald-100'
                    : step > s
                    ? 'bg-[#118C76] text-white'
                    : 'bg-slate-200 text-slate-500'
                }`}>
                  {step > s ? '✓' : s}
                </div>
                {s < 6 && (
                  <div className={`w-6 sm:w-10 h-1 mx-1 rounded ${step > s ? 'bg-[#16B296]' : 'bg-slate-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 1: Select Shoot Type */}
      {step === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 1: Select Shoot Type</h2>
            <p className="text-xs text-slate-500 mt-1">What kind of photography session are you looking for?</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { type: 'Wedding', desc: 'Full day or half day wedding coverage & portraits.' },
              { type: 'Corporate', desc: 'Executive headshots, C-suite & office branding.' },
              { type: 'Event', desc: 'Galas, product launches, private celebrations.' },
              { type: 'Product', desc: 'E-commerce lookbooks, flatlays, studio lighting.' },
              { type: 'Portrait', desc: 'Personal branding, family, maternity, maternity.' }
            ].map(item => (
              <div
                key={item.type}
                onClick={() => setShootType(item.type as any)}
                className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                  shootType === item.type
                    ? 'border-[#16B296] bg-emerald-50/50 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-slate-900 text-base">{item.type}</h3>
                  {shootType === item.type && (
                    <div className="w-5 h-5 rounded-full bg-[#16B296] text-white flex items-center justify-center text-xs font-bold">
                      ✓
                    </div>
                  )}
                </div>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] flex items-center gap-2"
            >
              Continue to Date & Time
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Select Date & Time */}
      {step === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 2: Date & Schedule</h2>
            <p className="text-xs text-slate-500 mt-1">Select your preferred date and timing.</p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Preferred Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Start Time</label>
                <input
                  type="text"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder="10:00 AM"
                  className="w-full p-3 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">End Time</label>
                <input
                  type="text"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder="08:00 PM"
                  className="w-full p-3 border border-slate-200 rounded-xl font-medium"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setStep(1)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700">
              Back
            </button>
            <button onClick={() => setStep(3)} className="px-6 py-3 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] flex items-center gap-2">
              Continue to Location
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Location & Custom Notes */}
      {step === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 3: Location & Details</h2>
            <p className="text-xs text-slate-500 mt-1">Where will the shoot take place and do you have special requests?</p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Shoot Location / Venue</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Marina Bay Sands, Singapore"
                className="w-full p-3 border border-slate-200 rounded-xl font-medium"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Special Instructions or Notes for Photographer</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="Mention desired photo styles, specific poses, or drone requirements..."
                className="w-full p-3 border border-slate-200 rounded-xl font-medium"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setStep(2)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700">
              Back
            </button>
            <button onClick={() => setStep(4)} className="px-6 py-3 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] flex items-center gap-2">
              Continue to Photographer
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Choose Photographer */}
      {step === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 4: Select Photographer</h2>
            <p className="text-xs text-slate-500 mt-1">Choose the photographer you'd like to work with.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {photographers.map(photog => (
              <div
                key={photog.id || photog.name}
                onClick={() => {
                  setPhotographer(photog.name);
                  setPhotographerId(photog.id);
                }}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
                  photographerId === photog.id || photographer === photog.name
                    ? 'border-[#16B296] bg-emerald-50/50 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                {photog.avatarUrl ? (
                  <img src={photog.avatarUrl} alt={photog.name} className="w-12 h-12 rounded-full object-cover shadow-sm ring-1 ring-slate-200 shrink-0" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Camera className="w-5 h-5 text-slate-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-slate-900 text-sm truncate">{photog.name}</h3>
                  </div>
                  {photog.rating && (
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-[10px] font-bold text-slate-700">{photog.rating}</span>
                      <span className="text-[9px] text-slate-400">({photog.reviewCount} reviews)</span>
                    </div>
                  )}
                  {photog.bio && photog.bio.trim() !== '' && (
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      {photog.bio}
                    </p>
                  )}
                </div>
                {(photographerId === photog.id || photographer === photog.name) && (
                  <div className="w-5 h-5 rounded-full bg-[#16B296] text-white flex items-center justify-center text-xs font-bold shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setStep(3)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700">
              Back
            </button>
            <button onClick={() => setStep(5)} className="px-6 py-3 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] flex items-center gap-2">
              Continue to Package Selection
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Choose Package */}
      {step === 5 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 5: Select Photography Package</h2>
            <p className="text-xs text-slate-500 mt-1">Choose the service package that fits your needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { type: 'Basic', price: formatCurrency(850), features: ['3 Hours Coverage', '30 Retouched Photos', 'Online Gallery'] },
              { type: 'Standard', price: formatCurrency(1800), features: ['6 Hours Coverage', '80 Retouched Photos', 'Online Gallery + Print Layout'] },
              { type: 'Premium', price: formatCurrency(3800), features: ['Full Day Coverage', '150+ Retouched Photos', '4K Teaser Video Reel', 'Hardbound Album'] }
            ].map(pkg => (
              <div
                key={pkg.type}
                onClick={() => setPackageType(pkg.type as any)}
                className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  packageType === pkg.type
                    ? 'border-[#16B296] bg-emerald-50/50 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-[#118C76] uppercase tracking-wider block">{pkg.type}</span>
                  <div className="text-2xl font-extrabold text-slate-900 mt-1">{pkg.price}</div>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-600">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-1.5 font-medium">
                      <Check className="w-3.5 h-3.5 text-[#16B296]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setStep(4)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700">
              Back
            </button>
            <button onClick={() => setStep(6)} className="px-6 py-3 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] flex items-center gap-2">
              Review Booking Summary
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 6: Review Booking Summary */}
      {step === 6 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 6: Review & Submit Booking</h2>
            <p className="text-xs text-slate-500 mt-1">Please verify all shoot details before sending request to photographer.</p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-3 text-xs">
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500 font-semibold">Photographer:</span>
              <span className="font-extrabold text-slate-900">{photographer}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500 font-semibold">Shoot Type:</span>
              <span className="font-extrabold text-slate-900">{shootType} Photography</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500 font-semibold">Date & Time:</span>
              <span className="font-extrabold text-slate-900">{date} ({startTime} - {endTime})</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500 font-semibold">Location:</span>
              <span className="font-extrabold text-slate-900">{location}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-2">
              <span className="text-slate-500 font-semibold">Selected Package:</span>
              <span className="font-extrabold text-[#118C76]">{packageType} Package ({formatCurrency(getPackagePrice())})</span>
            </div>
            <div>
              <span className="text-slate-500 font-semibold block mb-1">Notes:</span>
              <p className="italic text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200">{notes || 'None'}</p>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setStep(5)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700">
              Back
            </button>
            <button
              onClick={handleFinalSubmit}
              className="px-6 py-3.5 rounded-xl bg-[#16B296] text-white font-extrabold text-xs hover:bg-[#118C76] shadow-md flex items-center gap-2"
            >
              Submit Booking Request Now
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 7: Payment Screen */}
      {step === 7 && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl space-y-6 max-w-lg mx-auto">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900">Secure Payment</h2>
            <p className="text-xs text-slate-500 font-medium">Please enter your payment details to confirm the booking request.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-700">Total Amount:</span>
            <span className="text-xl font-extrabold text-[#118C76]">{formatCurrency(getPackagePrice())}</span>
          </div>
          <div className="space-y-4">
            {/* Payment Method Selector */}
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => handlePaymentMethodChange('Card')}
                className={`flex-1 min-w-[80px] p-2 sm:p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'Card' ? 'bg-[#118C76] text-white border-[#118C76]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#118C76]'}`}
              >
                Card
              </button>
              <button 
                onClick={() => handlePaymentMethodChange('ApplePay')}
                className={`flex-1 min-w-[80px] p-2 sm:p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1 ${paymentMethod === 'ApplePay' ? 'bg-[#118C76] text-white border-[#118C76]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#118C76]'}`}
              >
                Apple Pay
              </button>
              <button 
                onClick={() => handlePaymentMethodChange('PayPal')}
                className={`flex-1 min-w-[80px] p-2 sm:p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'PayPal' ? 'bg-[#118C76] text-white border-[#118C76]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#118C76]'}`}
              >
                PayPal
              </button>
              <button 
                onClick={() => handlePaymentMethodChange('UPI')}
                className={`flex-1 min-w-[80px] p-2 sm:p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'UPI' ? 'bg-[#118C76] text-white border-[#118C76]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#118C76]'}`}
              >
                UPI / QR
              </button>
              <button 
                onClick={() => handlePaymentMethodChange('PayNow')}
                className={`flex-1 min-w-[80px] p-2 sm:p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'PayNow' ? 'bg-[#118C76] text-white border-[#118C76]' : 'bg-white text-slate-600 border-slate-200 hover:border-[#118C76]'}`}
              >
                PayNow
              </button>
            </div>

            {/* Form Fields based on method */}
            {paymentMethod === 'Card' && (
              <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Card Number</label>
                  <input type="text" value={cardNumber} onChange={e => setCardNumber(e.target.value)} placeholder="**** **** **** ****" className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#16B296] focus:border-transparent outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date</label>
                    <input type="text" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} placeholder="MM/YY" className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#16B296] focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">CVC</label>
                    <input type="text" value={cvc} onChange={e => setCvc(e.target.value)} placeholder="***" className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#16B296] focus:border-transparent outline-none" />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'ApplePay' && (
              <div className="space-y-4 animate-in fade-in zoom-in duration-300 text-center py-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-12 h-12 mx-auto bg-black rounded-full flex items-center justify-center mb-2">
                  <span className="text-white font-extrabold text-lg"></span>
                </div>
                <p className="text-sm font-bold text-slate-800">Apple Pay Ready</p>
                <p className="text-xs text-slate-500">Click Pay below to authenticate with Face ID / Touch ID.</p>
              </div>
            )}

            {paymentMethod === 'PayPal' && (
              <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">PayPal Email</label>
                  <input type="email" value={paypalEmail} onChange={e => setPaypalEmail(e.target.value)} placeholder="example@paypal.com" className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#16B296] focus:border-transparent outline-none" />
                </div>
              </div>
            )}

            {paymentMethod === 'UPI' && (
              <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">UPI ID</label>
                  <input type="text" value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#16B296] focus:border-transparent outline-none" />
                </div>
                <div className="text-center py-3">
                  <span className="text-xs text-slate-500 font-bold">OR</span>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <div className="w-32 h-32 mx-auto bg-white border border-slate-200 p-2 rounded-lg shadow-sm flex items-center justify-center">
                    <div className="w-full h-full border-4 border-dashed border-slate-300 rounded flex items-center justify-center text-slate-400 font-bold text-xs">QR Code</div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-3">Scan this QR code with any UPI app</p>
                </div>
              </div>
            )}

            {paymentMethod === 'PayNow' && (
              <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">PayNow Mobile Number / UEN</label>
                  <input type="text" value={paynowId} onChange={e => setPaynowId(e.target.value)} placeholder="+65 9123 4567" className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#16B296] focus:border-transparent outline-none" />
                </div>
              </div>
            )}

            {/* Error Message */}
            {/* Error Message */}
            {paymentError && (
              <div className="text-xs font-bold text-rose-500 bg-rose-50 p-3 rounded-xl border border-rose-100 animate-in fade-in zoom-in duration-300">
                {paymentError}
              </div>
            )}
          </div>
          <div className="pt-4 flex items-center justify-between">
            <button onClick={() => setStep(6)} disabled={isProcessingPayment} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700 hover:bg-slate-200 transition-colors disabled:opacity-50">
              Back
            </button>
            <button
              onClick={handlePayment}
              disabled={isProcessingPayment}
              className="px-6 py-3.5 rounded-xl bg-[#16B296] text-white font-extrabold text-xs hover:bg-[#118C76] shadow-md flex items-center gap-2 transition-all disabled:opacity-70"
            >
              {isProcessingPayment ? 'Processing...' : `Pay ${formatCurrency(getPackagePrice())}`}
              {!isProcessingPayment && <CheckCircle2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {/* Step 8: Confirmation Screen */}
      {step === 8 && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl text-center space-y-6 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#16B296] flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900">Booking Request Submitted!</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your request for <strong>{shootType} Photography</strong> on <strong>{date}</strong> has been sent to <strong>{photographer}</strong>. You will be notified as soon as the photographer confirms.
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => setClientTab('my-bookings')}
              className="w-full py-3.5 px-6 rounded-2xl bg-slate-900 text-white font-bold text-xs hover:bg-[#16B296] shadow-md transition-all flex items-center justify-center gap-2"
            >
              View My Bookings Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
