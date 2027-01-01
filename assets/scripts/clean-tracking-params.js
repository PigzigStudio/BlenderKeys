(() => {
  const trackingParam = /^(?:fbclid|_aem|fb_action_ids|fb_action_types|fb_source|fb_ref|mibextid|__tn__|__cft__|gclid|dclid|msclkid|igshid|mc_cid|mc_eid|twclid|ttclid|yclid|utm_.+)$/i;
  const url = new URL(window.location.href);
  let changed = false;

  for (const key of [...url.searchParams.keys()]) {
    if (trackingParam.test(key)) {
      url.searchParams.delete(key);
      changed = true;
    }
  }

  if (changed) {
    const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(window.history.state, "", cleanUrl);
  }
})();
