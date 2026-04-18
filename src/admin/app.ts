export default {
  config: {
    translations: {
      en: {
        "Auth.form.welcome.title": "Welcome to Studio & Photography",
        "Auth.form.welcome.subtitle": "Login to your photography dashboard",
      },
    },
    tutorials: false,
    notifications: { releases: false },
  },

  bootstrap(app: any) {
    const hiddenPlugins = [
      "content-type-builder",
      "marketplace",
      "strapi-cloud",
    ];

    app.getPlugin = new Proxy(app.getPlugin, {
      apply(target, thisArg, args) {
        if (hiddenPlugins.includes(args[0])) {
          return undefined;
        }
        return target.apply(thisArg, args);
      },
    });
  },
};