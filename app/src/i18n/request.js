// // // src/i18n/request.ts
// // import { getRequestConfig } from 'next-intl/server';
// // import { routing } from './routing';

// // export default getRequestConfig(async ({ requestLocale }) => {
// //   // Await the promise to get the resolved locale
// //   const resolvedLocale = await requestLocale;

// //   // Validate the resolved locale
// //   const locale = routing.locales.includes(resolvedLocale)
// //     ? resolvedLocale
// //     : routing.defaultLocale;

// //   // Dynamically import the messages for the resolved locale
// //   const messages = await import(`../messages/${locale}.json`);

// //   return {
// //     locale: locale as 'en' | 'sw', // Explicitly cast to the union type
// //     messages: messages.default,
// //   };
// // });


// // src/i18n/request.ts
// import { getRequestConfig } from 'next-intl/server';
// import { routing } from './routing';

// export default getRequestConfig(async ({ requestLocale }) => {
//   // Await the promise to get the resolved locale
//   const resolvedLocale = await requestLocale;

//   // Validate the resolved locale
//   const locale = routing.locales.includes(resolvedLocale as string)
//     ? (resolvedLocale as 'en' | 'sw')
//     : routing.defaultLocale;

//   // Dynamically import the messages for the resolved locale
//   const messages = await import(`../messages/${locale}.json`);

//   return {
//     locale,
//     messages: messages.default,
//   };
// });
// src/i18n/request.ts

// src/i18n/request.ts
// import { getRequestConfig } from 'next-intl/server';
// import { routing } from './routing';

// export default getRequestConfig(async ({ requestLocale }) => {
//   // Await the promise to get the resolved locale
//   const resolvedLocale = await requestLocale;

//   // Validate the resolved locale
//   const locale = routing.locales.includes(resolvedLocale as string)
//     ? (resolvedLocale as 'en' | 'sw')
//     : routing.defaultLocale;

//   // Dynamically import the messages for the resolved locale
//   const messages = await import(`../messages/${locale}.json`);

//   return {
//     locale,
//     messages: messages.default,
//   };
// });

// // src/i18n/request.ts
// import { getRequestConfig } from 'next-intl/server';
// import { routing } from './routing';

// // Helper type guard
// function isLocale(locale: unknown): locale is 'en' | 'sw' {
//   return locale === 'en' || locale === 'sw';
// }


// export default getRequestConfig(async ({ requestLocale }) => {
//   const resolvedLocale = await requestLocale;

//   // Use the type guard to ensure it matches the union
//   const locale: 'en' | 'sw' = isLocale(resolvedLocale)
//     ? resolvedLocale
//     : routing.defaultLocale; // must be 'en' | 'sw'

//   const messages = await import(`../messages/${locale}.json`);

//   return {
//     locale,
//     messages: messages.default,
//   };
// });


import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

function isLocale(locale) {
  return locale === 'en' || locale === 'sw';
}

export default getRequestConfig(async ({ requestLocale }) => {
  const resolvedLocale = await requestLocale;
  const locale = isLocale(resolvedLocale) ? resolvedLocale : routing.defaultLocale;
  const messages = await import(`../messages/${locale}.json`);
  return { locale, messages: messages.default };
});
