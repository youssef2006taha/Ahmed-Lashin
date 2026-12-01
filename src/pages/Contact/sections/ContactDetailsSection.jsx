import { Mail, Phone, Send } from 'lucide-react';
import Container from '../../../components/common/Container';
import SocialIcon from '../../../components/common/SocialIcon';
import CustomInput from '../../../components/ui/CustomInput';

export default function ContactDetailsSection({ data, commonData }) {
  const contactMethods = [
    {
      label: data.emailLabel,
      value: data.email,
      href: `mailto:${data.email}`,
      icon: Mail,
    },
    {
      label: data.phoneLabel,
      value: data.phone,
      href: `tel:${data.phoneHref}`,
      icon: Phone,
    },
    {
      label: data.whatsappLabel,
      value: data.phone,
      href: data.whatsappHref,
      icon: Phone,
      external: true,
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-2xl font-medium sm:text-3xl">
              {data.detailsTitle}
            </h2>
            <p className="mt-3 max-w-lg leading-7 text-text-muted">
              {data.detailsText}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {contactMethods.map(({ label, value, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="flex min-w-0 items-center gap-4 border border-text-light/15 bg-bg-surface p-4 transition-colors hover:border-primary/50"
              >
                <span className="shrink-0 text-primary">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-text-muted">{label}</span>
                  <span className="mt-1 block break-all text-sm">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-medium">{data.socialTitle}</h3>
            <div className="mt-3 flex gap-3">
              {data.socials.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid size-11 place-items-center border border-text-light/20 text-text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  <SocialIcon name={social.icon} size={19} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-text-light/15 bg-bg-surface p-5 sm:p-8">
          <h2 className="mb-6 text-xl font-medium">{data.form.title}</h2>
          <form
            className="grid grid-cols-2 gap-x-4 gap-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="col-span-2 grid gap-2 text-sm text-text-muted">
              {data.form.nameLabel}
              <CustomInput
                type="text"
                name="fullname"
                autoComplete="name"
                placeholder={data.form.namePlaceholder}
                wrapperClassName="min-h-12"
                required
              />
            </label>

            <label className="col-span-2 grid gap-2 text-sm text-text-muted sm:col-span-1">
              {data.form.emailLabel}
              <CustomInput
                type="email"
                name="email"
                autoComplete="email"
                placeholder={data.form.emailPlaceholder}
                wrapperClassName="min-h-12"
                required
              />
            </label>

            <label className="col-span-2 grid gap-2 text-sm text-text-muted sm:col-span-1">
              {data.form.phoneLabel}
              <CustomInput
                type="tel"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                placeholder={data.form.phonePlaceholder}
                wrapperClassName="min-h-12"
              />
            </label>

            <label className="col-span-2 grid gap-2 text-sm text-text-muted">
              {data.form.messageLabel}
              <CustomInput
                isTextArea
                rows={5}
                name="message"
                placeholder={data.form.messagePlaceholder}
                wrapperClassName="min-h-32"
                required
              />
            </label>

            <button
              type="button"
              disabled
              className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-6 text-sm font-medium text-primary-inverse opacity-70"
            >
              <Send size={16} aria-hidden="true" />
              {data.form.submitBtn}
            </button>
          </form>
          <p className="mt-4 text-xs leading-6 text-text-muted">
            {commonData.formNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
