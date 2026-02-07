const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const metroResolve = require("metro-resolver").resolve;

const config = getDefaultConfig(__dirname);

// Fix: Metro sometimes fails to resolve use-sync-external-store cjs from react-redux
const useSyncExternalStoreCjs = path.resolve(
  __dirname,
  "node_modules/use-sync-external-store/cjs"
);

const originalResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    context.originModulePath.includes("use-sync-external-store") &&
    (moduleName.includes("use-sync-external-store-with-selector.development") ||
      moduleName.includes("use-sync-external-store-with-selector.production"))
  ) {
    const file = moduleName.includes("production")
      ? "use-sync-external-store-with-selector.production.js"
      : "use-sync-external-store-with-selector.development.js";
    return {
      filePath: path.join(useSyncExternalStoreCjs, file),
      type: "sourceFile",
    };
  }
  // NativeWind expects a resolved object (never undefined). Use original or Metro default.
  if (typeof originalResolveRequest === "function") {
    return originalResolveRequest(context, moduleName, platform);
  }
  return metroResolve(
    { ...context, resolveRequest: metroResolve },
    moduleName,
    platform
  );
};

module.exports = withNativeWind(config, { input: "./global.css" });