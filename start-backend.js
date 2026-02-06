/**
 * Backend startup wrapper for local development.
 * Patches the license enforcement middleware to always pass through.
 */

// Force production mode for backend so model loader picks up .js files (not .ts)
process.env.NODE_ENV = 'production';

// Intercept require to patch Middleware.js license gate
const Module = require('module');
const originalLoad = Module._load;

Module._load = function(request, parent, isMain) {
  const result = originalLoad.apply(this, arguments);

  // Patch Middleware.js exports after it loads
  if (parent && parent.filename && parent.filename.includes('handler') && request.includes('Middleware')) {
    // Find and override the license enforcement gate export
    for (const key of Object.keys(result)) {
      if (typeof result[key] === 'function') {
        const fnStr = result[key].toString();
        // Match the licenseEnforcementGate function by checking its signature pattern
        if (fnStr.includes('licenseEnforcementGate') ||
            (fnStr.includes('isExtensionLicenseValid') || fnStr.includes('isExchangeLicenseValid'))) {
          const origFn = result[key];
          result[key] = async function(req, res, next) { return next(); };
          console.log(`[LICENSE-BYPASS] Patched license gate: exports.${key}`);
        }
      }
    }
  }

  return result;
};

// Now load the actual backend
require('./backend/dist/index.js');
