import type { ComponentType } from 'react';
import type { PageMeta } from '../lib/seo';
import * as Home from '../pages/Home';
import * as Vision from '../pages/Vision';
import * as About from '../pages/About';
import * as Leadership from '../pages/Leadership';
import * as Approach from '../pages/Approach';
import * as Companies from '../pages/Companies';
import * as Services from '../pages/Services';
import * as Join from '../pages/Join';
import * as Contact from '../pages/Contact';
import * as Donate from '../pages/Donate';
import * as Faq from '../pages/Faq';
import * as Gemach from '../pages/Gemach';
import * as Bank from '../pages/Bank';
import * as Events from '../pages/Events';
import * as News from '../pages/News';
import * as Privacy from '../pages/Privacy';
import * as Terms from '../pages/Terms';
import * as NotFound from '../pages/NotFound';

export interface PageModule {
  default: ComponentType;
  meta: PageMeta;
}

/** Every public route. The prerender step writes one static HTML file per entry. */
export const pages: PageModule[] = [Home, Vision, About, Leadership, Approach, Companies, Services, Join, Contact, Donate, Faq, Gemach, Bank, Events, News, Privacy, Terms];

export const notFound: PageModule = NotFound;
