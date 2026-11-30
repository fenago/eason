# Type patterns (reference)

```ts
// src/content/types.ts
export interface Service { id: string; num: string; title: string; body: string; }
export interface Company { id: string; name: string; role: string; body: string; href?: string; verified: boolean; }
export interface Person { id: string; name: string; title: string; bio: string; image?: { src: string; alt: string }; verified: boolean; }
export interface FaqItem { q: string; a: string; topic: 'general' | 'donations' | 'gemach' | 'bank' | 'membership'; }

// src/lib/form-schema.ts
export type FieldType = 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox';
export interface FieldDef<N extends string = string> {
  name: N; label: string; type: FieldType; required: boolean;
  autoComplete?: string; maxLength?: number; options?: readonly string[];
}
export const contactFields = [
  { name: 'name', label: 'Full name', type: 'text', required: true, autoComplete: 'name', maxLength: 120 },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', maxLength: 254 },
  { name: 'service', label: 'How can we help?', type: 'select', required: true, options: ['…'] },
  { name: 'message', label: 'Message', type: 'textarea', required: false, maxLength: 2000 },
] as const satisfies readonly FieldDef[];

export type Payload<F extends readonly FieldDef[]> = { [K in F[number] as K['name']]: string };
export type ContactPayload = Payload<typeof contactFields>;

// Exhaustiveness helper
export function assertNever(x: never): never { throw new Error(`Unexpected: ${String(x)}`); }
```
