let checkoutLoadPromise: Promise<boolean> | null = null;

/**
 * Load Razorpay Checkout only when a visitor starts the payment flow.
 * Concurrent calls share one in-flight script request. Failed requests can
 * be retried without leaving a broken script element in the document.
 */
export function ensureRazorpayCheckoutLoaded(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(false);
  }

  if (typeof (window as any).Razorpay === 'function') {
    return Promise.resolve(true);
  }

  if (checkoutLoadPromise) return checkoutLoadPromise;

  checkoutLoadPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    let settled = false;

    const finish = (ready: boolean) => {
      if (settled) return;
      settled = true;

      if (!ready) {
        script.remove();
        checkoutLoadPromise = null;
      }

      resolve(ready);
    };

    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.dataset.curivaRazorpayCheckout = 'true';
    script.addEventListener('load', () => {
      finish(typeof (window as any).Razorpay === 'function');
    }, { once: true });
    script.addEventListener('error', () => finish(false), { once: true });

    document.head.appendChild(script);
  });

  return checkoutLoadPromise;
}
