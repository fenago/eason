import { Link } from 'react-router';
import { Hero } from '../components/ui';
import { NetlifyForm } from '../components/forms/NetlifyForm';
import { Checkbox, TextArea, TextField } from '../components/forms/Field';
import { Picture } from '../components/Media';
import { joinImage } from '../content/media';
import { joinBackground, joinConsent, joinFields, joinForm, joinHero, joinPrivacy } from '../content/join';
import type { PageMeta } from '../lib/seo';
import '../styles/pages/join.css';

export const meta: PageMeta = {
  path: '/join',
  title: 'Join the Village | Liberté Globale',
  description:
    'Join the Liberté Globale Virtual Village, a network of entrepreneurs, investors and partners for minority business capital and community development finance.',
};

export default function JoinPage() {
  return (
    <div className="pg-join hero-split">
      <Hero eyebrow={joinHero.eyebrow} title={joinHero.title} lede={joinHero.lede} center={false}>
        <Picture image={joinImage} sizes="(min-width: 1180px) 540px, (min-width: 1000px) 45vw, calc(100vw - 48px)" className="media-frame pg-join__photo" />
      </Hero>
      <div className="pg-join__form hero-split__form">
        <NetlifyForm
          name="join-village"
          label={joinForm.label}
          submitLabel={joinForm.submitLabel}
          successTitle={joinForm.successTitle}
          successMessage={joinForm.successMessage}
          className="pg-join__panel hero-split__panel"
        >
          {joinFields.map((f) => (
            <TextField key={f.name} {...f} />
          ))}
          <TextArea {...joinBackground} />
          <Checkbox {...joinConsent} />
        </NetlifyForm>
        <p className="small pg-join__privacy hero-split__privacy">
          {joinPrivacy.before}
          <Link to="/privacy">{joinPrivacy.linkLabel}</Link>
          {joinPrivacy.after}
        </p>
      </div>
    </div>
  );
}
