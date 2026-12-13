import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Upload, X } from 'lucide-react';
import { BRAND, FLOORING_SYSTEM_OPTIONS } from '../data/brandData';
import { BorderlessCTA } from './UI';

interface EstimateFormProps {
  defaultFlooring?: string;
}

export const EstimateForm: React.FC<EstimateFormProps> = ({ defaultFlooring }) => {
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [flooringType, setFlooringType] = useState(
    defaultFlooring && FLOORING_SYSTEM_OPTIONS.includes(defaultFlooring)
      ? defaultFlooring
      : 'Epoxy Garage Floor'
  );
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial' | 'Industrial'>('Residential');
  const [floorArea, setFloorArea] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // honeypot
  const [photos, setPhotos] = useState<File[]>([]);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverResult, setServerResult] = useState<{
    ok: boolean;
    message: string;
    referenceId?: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.token) setCsrfToken(data.token);
      })
      .catch(() => {
        // Handled cleanly on submit attempt
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter((f) =>
      ['image/jpeg', 'image/png', 'image/webp'].includes(f.type) && f.size <= 5 * 1024 * 1024
    );
    if (valid.length < selected.length) {
      setFieldErrors((prev) => ({
        ...prev,
        photos: 'Only JPG, PNG, or WEBP photographs under 5 MB each are accepted.',
      }));
    } else {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.photos;
        return next;
      });
    }
    setPhotos((prev) => [...prev, ...valid].slice(0, 4));
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateClient = (): boolean => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (phone.replace(/\D/g, '').length < 10) errs.phone = 'Enter a valid 10-digit telephone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errs.email = 'Enter a valid email address.';
    if (projectLocation.trim().length < 2) errs.projectLocation = 'Enter your city or neighborhood.';
    if (floorArea.trim().length < 1) errs.floorArea = 'Provide approximate sq. ft. or garage bay count.';
    if (projectDescription.trim().length < 10) {
      errs.projectDescription = 'Please share a brief description of your floor and concrete condition.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerResult(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      let token = csrfToken;
      if (!token) {
        const tokenRes = await fetch('/api/csrf-token');
        const tokenData = await tokenRes.json();
        token = tokenData.token || '';
        setCsrfToken(token);
      }

      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('projectLocation', projectLocation.trim());
      formData.append('flooringType', flooringType);
      formData.append('propertyType', propertyType);
      formData.append('floorArea', floorArea.trim());
      formData.append('projectDescription', projectDescription.trim());
      formData.append('company_website', companyWebsite);
      photos.forEach((file) => formData.append('photos', file));

      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: {
          'X-CSRF-Token': token,
        },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerResult({
          ok: false,
          message: data.error || 'Unable to submit your estimate request. Please try calling us directly.',
        });
      } else {
        setServerResult({
          ok: true,
          referenceId: data.referenceId,
          message: data.message,
        });
        setFullName('');
        setPhone('');
        setEmail('');
        setProjectLocation('');
        setFloorArea('');
        setProjectDescription('');
        setPhotos([]);
        setFieldErrors({});
        // Refresh single-use/time-scoped token
        fetch('/api/csrf-token')
          .then((r) => r.json())
          .then((d) => d?.token && setCsrfToken(d.token))
          .catch(() => {});
      }
    } catch {
      setServerResult({
        ok: false,
        message: `Network error while contacting the server. Please call ${BRAND.phones[0].display} or email ${BRAND.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full bg-transparent border-b border-[#123B64]/25 focus:border-[#167BC5] py-3 text-base text-[#161B21] placeholder:text-[#7F8D99] focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot anti-spam field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#123B64]">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputBase}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#123B64]">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(346) 555-0192"
            className={inputBase}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#123B64]">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputBase}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectLocation"
            className="block text-xs font-bold uppercase tracking-wider text-[#123B64]"
          >
            Project Location (City / Area) *
          </label>
          <input
            id="projectLocation"
            type="text"
            required
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
            placeholder="e.g. Houston, Tomball, The Woodlands"
            className={inputBase}
          />
          {fieldErrors.projectLocation && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.projectLocation}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="flooringType"
            className="block text-xs font-bold uppercase tracking-wider text-[#123B64]"
          >
            Flooring Type *
          </label>
          <select
            id="flooringType"
            value={flooringType}
            onChange={(e) => setFlooringType(e.target.value)}
            className={`${inputBase} cursor-pointer`}
          >
            {FLOORING_SYSTEM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.flooringType && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.flooringType}</p>
          )}
        </div>

        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-[#123B64] mb-2">
            Property Type *
          </span>
          <div className="flex items-center gap-6 py-2.5 border-b border-[#123B64]/25">
            {(['Residential', 'Commercial', 'Industrial'] as const).map((type) => (
              <label key={type} className="inline-flex items-center gap-2 cursor-pointer text-sm font-semibold">
                <input
                  type="radio"
                  name="propertyType"
                  value={type}
                  checked={propertyType === type}
                  onChange={() => setPropertyType(type)}
                  className="accent-[#167BC5] w-4 h-4"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="floorArea" className="block text-xs font-bold uppercase tracking-wider text-[#123B64]">
            Approximate Floor Area *
          </label>
          <input
            id="floorArea"
            type="text"
            required
            value={floorArea}
            onChange={(e) => setFloorArea(e.target.value)}
            placeholder="e.g. 2-car garage (~480 sq ft) or 3,500 sq ft warehouse"
            className={inputBase}
          />
          {fieldErrors.floorArea && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.floorArea}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="projectDescription"
            className="block text-xs font-bold uppercase tracking-wider text-[#123B64]"
          >
            Project Description &amp; Surface Condition *
          </label>
          <textarea
            id="projectDescription"
            rows={4}
            required
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Tell us about cracks, existing coatings, desired finish, and preferred timeline..."
            className={`${inputBase} resize-y`}
          />
          {fieldErrors.projectDescription && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.projectDescription}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#123B64] mb-3">
            Optional Project Photographs (Up to 4 JPG / PNG / WEBP files, max 5 MB each)
          </label>
          <div className="flex flex-wrap items-center gap-5 py-3 border-b border-[#123B64]/20">
            <label className="inline-flex items-center gap-2.5 text-sm font-bold text-[#167BC5] hover:text-[#123B64] cursor-pointer">
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Attach Floor Photographs</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>
            <span className="text-xs text-[#7F8D99]">
              {photos.length === 0
                ? 'No files selected'
                : `${photos.length} photograph${photos.length > 1 ? 's' : ''} ready`}
            </span>
          </div>
          {fieldErrors.photos && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.photos}</p>
          )}
          {photos.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-4 text-xs text-[#161B21]">
              {photos.map((file, idx) => (
                <li key={`${file.name}-${idx}`} className="inline-flex items-center gap-2 font-medium">
                  <span className="truncate max-w-[180px]">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="text-[#7F8D99] hover:text-red-700 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {serverResult && (
        <div
          role="status"
          className={`flex items-start gap-3 py-4 border-t border-b ${
            serverResult.ok
              ? 'border-[#167BC5]/40 text-[#123B64]'
              : 'border-red-600/40 text-red-800'
          }`}
        >
          {serverResult.ok ? (
            <CheckCircle2 className="w-5 h-5 text-[#167BC5] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="text-sm leading-relaxed">
            <p className="font-semibold">{serverResult.message}</p>
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
        <BorderlessCTA
          type="submit"
          label={submitting ? 'SENDING ESTIMATE REQUEST...' : 'GET YOUR FREE FLOORING ESTIMATE'}
          tone="blue"
          size="lg"
          disabled={submitting}
        />
        <p className="text-xs text-[#7F8D99]">
          Direct enquiries go to{' '}
          <a href={`mailto:${BRAND.email}`} className="text-[#167BC5] font-semibold underline underline-offset-2">
            {BRAND.email}
          </a>
        </p>
      </div>
    </form>
  );
};
