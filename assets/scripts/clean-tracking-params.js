(() => {
  try {
    const trackingParam = /^(?:fbclid|_aem|fb_action_ids|fb_action_types|fb_source|fb_ref|mibextid|__tn__|__cft__|gclid|dclid|msclkid|igshid|mc_cid|mc_eid|twclid|ttclid|yclid|utm_.+)$/i;
    const url = new URL(window.location.href);
    const remove = [];
    url.searchParams.forEach((value, key) => {
      if (trackingParam.test(key)) remove.push(key);
    });
    remove.forEach((key) => url.searchParams.delete(key));

    if (remove.length) {
      const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState(window.history.state, "", cleanUrl);
    }
  } catch (error) {
    // URL cleanup is best-effort; never prevent the application from starting.
    console.debug("KeyHub tracking cleanup was skipped.", error);
  }
})();
