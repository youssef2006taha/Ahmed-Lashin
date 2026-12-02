import { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Loader2
} from 'lucide-react';
import Container from '../../../components/common/Container';
import { useDispatch, useSelector } from 'react-redux';
import CustomInput from '../../../components/ui/CustomInput';

import { showToast } from '../../../features/toast/toastSlice';
import SectionHeading from '../../../components/common/SectionHeading';

const SERVICE_ID = 'service_3nkm9fp';
const TEMPLATE_ID = 'template_4zhfsf9';
const PUBLIC_KEY = 'W6HY1LXGYcIY4qrN5';

const initialFormData = {
  fullname: '',
  email: '',
  phone: '',
  message: '',
}
const initialErrors = {
  fullname: '',
  email: '',
  phone: '',
  message: '',
}

const portfolioRegex = {
  fullname: /^[\p{L}\s'-]{2,50}$/u,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phone: /^(\+?[0-9]{7,15})?$/,
  message: /^[\s\S]{10,1000}$/s,
};

export default function ContactDetailsSection({ data, commonData }) {
  const dispatch = useDispatch();
  const { currentLang } = useSelector((state) => state.lang)
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState(initialErrors);
  const [loading, setLoading] = useState(false);

  //* validation
  const validateContactForm = () => {
    const errors = {};

    // fullname
    if (!formData.fullname?.trim()) {
      errors.fullname = currentLang == 'ar' ? "الاسم مطلوب" : 'Name required';
    } else if (!portfolioRegex.fullname.test(formData.fullname.trim())) {
      errors.fullname = currentLang == 'ar' ? "الاسم غير صالح" : 'Invalid name';
    }

    // email
    if (!formData.email?.trim()) {
      errors.email = currentLang == 'ar' ? "الايميل مطلوب" : 'Email required';
    } else if (!portfolioRegex.email.test(formData.email.trim())) {
      errors.email =  currentLang == 'ar' ? "الايميل غير صالح" : 'Invalid email';
    }

    // phone
    if (formData.phone?.trim() && !portfolioRegex.phone.test(formData.phone.trim().replace(/\s+/g, ''))) {
      errors.phone = currentLang == 'ar' ? "الهاتف غير صالح" : 'Invalid phone';
    }

    // message
    if (!formData.message?.trim()) {
      errors.message = currentLang == 'ar' ? "الرسالة مطلوبة" : 'Message required';
    } else if (!portfolioRegex.message.test(formData.message.trim())) {
      errors.message =  currentLang == 'ar' ? "10-1000 حرف" : '10-1000 chars';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

  //* Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  //* Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(initialErrors);

    const er = validateContactForm();
    if (!er.isValid) {
      setErrors(er.errors);
      dispatch(
        showToast({
          message: 'Please complete all required fields correctly.',
          severity: 'warning',
        })
      );
      return;
    }
    setErrors(initialErrors);


    setLoading(true);

    const templateParams = {
      title: 'Portfolio Contact Form',
      time: new Date().toLocaleString(),
      name: formData.fullname,
      email: formData.email,
      phone: formData.phone || 'Not provided',
      message: formData.message,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      dispatch(
        showToast({
          message: 'Message sent successfully!',
          severity: 'success',
        })
      );
      setFormData(initialFormData);
    } catch (err) {
      console.error('EmailJS Error:', err);
      dispatch(
        showToast({
          message: 'Failed to send message. Please try again.',
          severity: 'error',
        })
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-section-y-padding">
    
      <Container className="grid gap-8 lg:grid-cols-2">
        {/* right */}
        <div className="grid auto-rows-[60px] gap-4">
          <SectionHeading
            className="row-span-2"
            headClass="!text-[33px] sm:!text-4xl md:!text-[40px] lg:!text-4xl xl:!text-[45px] !tracking-wide"
            data={{ eyebrow: data.eyebrow, title: data.title }}
          />

          {data.location && (
            <a
              href={data.locationLink || undefined}
              target={data.locationLink ? "_blank" : undefined}
              rel={data.locationLink ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 border border-text-light/10 bg-bg-surface/80 p-5 transition hover:border-primary/40"
              aria-label="View location on Google Maps"
            >
              <span className="text-primary flex-shrink-0" aria-hidden="true">
                <MapPin size={20} />
              </span>
              <span className="break-all text-sm text-text-muted">
                {data.location}
              </span>
            </a>
          )}

          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="flex items-center gap-4 border border-text-light/10 bg-bg-surface/80 p-5 transition hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="text-primary flex-shrink-0" aria-hidden="true">
                <Mail size={20} />
              </span>
              <span className="break-all text-sm text-text-muted">
                {data.email}
              </span>
            </a>
          )}

          <div className="flex gap-4">
            {data.phone && (
              <a
                href={`tel:${data.phone}`}
                className="flex flex-1 items-center gap-4 border border-text-light/10 bg-bg-surface/80 p-5 transition hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="text-primary flex-shrink-0" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <span className="break-all text-sm text-text-muted">
                  {data.phone}
                </span>
              </a>
            )}

            <a
              href="https://www.tiktok.com/@user1819493451460?_r=1&_t=ZS-9BmRJVSob3s"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Profile"
              className="text-primary hover:text-primary/80 flex justify-center items-center gap-4 border border-text-light/10 bg-bg-surface/80 h-full aspect-square transition hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <svg
                className="h-7 w-7 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.46v13.67a2.9 2.9 0 01-2.9 2.9 2.9 2.9 0 01-2.9-2.9 2.9 2.9 0 012.9-2.9c.3 0 .59.05.86.13V9.37a6.4 6.4 0 00-.86-.06A6.37 6.37 0 003.09 15.7a6.37 6.37 0 006.37 6.37 6.37 6.37 0 006.37-6.37V8.75a8.16 8.16 0 004.77 1.53V6.82a4.85 4.85 0 01-1.01-.13z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/share/1FaVoSehDc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Profile"
              className="text-primary hover:text-primary/80 flex justify-center items-center gap-4 border border-text-light/10 bg-bg-surface/80 h-full aspect-square transition hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <svg
                className="h-7 w-7 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.093 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.49 0-1.955.93-1.955 1.885v2.266h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>


        <form onSubmit={handleSubmit} className="grid grid-cols-2 auto-rows-[60px] gap-4">

          <CustomInput
            type="text"
            name="fullname"
            wrapperClassName="col-span-2"
            value={formData.fullname}
            onChange={handleChange}
            placeholder={data.form.namePlaceholder}
            error={errors.fullname}
          />

          <CustomInput
            type="email"
            name="email"
            wrapperClassName="col-span-1"
            value={formData.email}
            onChange={handleChange}
            placeholder={data.form.emailPlaceholder}
            error={errors.email}
          />

          <CustomInput
            type="text"
            inputMode="numeric"
            name="phone"
            wrapperClassName="col-span-1"
            value={formData.phone}
            onChange={handleChange}
            placeholder={data.form.phonePlaceholder}
            error={errors.phone}
          />

          <CustomInput 
            isTextArea
            rows="5"
            name="message"
            wrapperClassName="col-span-2 row-span-2"
            value={formData.message}
            onChange={handleChange}
            placeholder={data.form.messagePlaceholder}
            error={errors.message}
          />

          <button
            type="submit"
            disabled={loading}
            className={`
              h-full inline-flex items-center justify-center gap-2 px-6 self-start
              bg-linear-to-r from-primary to-ball-1 font-semibold text-primary-inverse text-sm sm:text-base
              shadow-2xl transition-all duration-500 group
              ${loading 
                ? 'opacity-70 cursor-not-allowed pointer-events-none' 
                : 'hover:shadow-primary/30 hover:scale-105 cursor-pointer'
              }
            `}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span className="relative overflow-hidden w-5 h-5 flex items-center justify-center">
                  <Send
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-6 group-hover:translate-x-6"
                  />
                  <Send
                    size={18}
                    className="absolute transition-transform duration-300 translate-y-6 -translate-x-6 group-hover:translate-y-0 group-hover:translate-x-0"
                  />
                </span>
                {data.form.submitBtn}
              </>
            )}
          </button>
        </form>
      </Container>
    </section>
  );
}