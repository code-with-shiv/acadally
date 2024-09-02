/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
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
