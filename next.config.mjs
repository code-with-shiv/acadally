
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  images: {
    domains: ['leap2.acadally.com'],
},

  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {  // Only add ProvidePlugin on the client-side
      config.plugins.push(
        new webpack.ProvidePlugin({
          $: 'jquery',
          jQuery: 'jquery',
          'window.jQuery': 'jquery',
        })
      );
    }
    return config;
  },
};

export default nextConfig;


// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     webpack: (config, { webpack }) => {
//       config.plugins.push(
//         new webpack.ProvidePlugin({
//           $: 'jquery',
//           jQuery: 'jquery',
//           'window.jQuery': 'jquery',
//         })
//       );
//       return config;
//     },
//   };
  
// // //   module.exports = nextConfig;
//   export default nextConfig;


//   /** @type {import('next').NextConfig} */
// const nextConfig = {
//   webpack: (config, { isServer, webpack }) => {
//       // Only add ProvidePlugin for client-side builds
//       if (!isServer) {
//           config.plugins.push(
//               new webpack.ProvidePlugin({
//                   $: 'jquery',
//                   jQuery: 'jquery',
//                   'window.jQuery': 'jquery',
//               })
//           );
//       }
//       return config;
//   },
// };

// export default nextConfig;


//   /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   experimental: {
//     missingSuspenseWithCSRBailout: false,
//   },

//   // Proxy API calls
//   async rewrites() {
//     return [
//       {
//         source: '/api/onboarding/schools/',  // Proxy API calls starting with /api/onboarding/schools
//         destination: 'https://leap2.acadally.com/onboarding/schools/',  // Your actual API URL
//       },
//     ];
//   },

//   webpack: (config, { isServer, webpack }) => {
//     if (!isServer) {
//       config.plugins.push(
//         new webpack.ProvidePlugin({
//           $: 'jquery',
//           jQuery: 'jquery',
//           'window.jQuery': 'jquery',
//         })
//       );
//     }
//     return config;
//   },
// };

// export default nextConfig;
