import React, { useEffect, useState } from 'react';

export default function CalendarEmbed() {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  useEffect(() => {
    const scriptId = 'ghl-calendar-embed-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://link.msgsndr.com/js/form_embed.js';
      script.type = 'text/javascript';
      script.async = true;
      script.onload = () => {
        setIsScriptLoaded(true);
        console.log('[CalendarEmbed] GoHighLevel embed script loaded successfully.');
      };
      script.onerror = (err) => {
        console.error('[CalendarEmbed] Failed to load GoHighLevel embed script.', err);
      };
      document.body.appendChild(script);
    } else {
      setIsScriptLoaded(true);
    }

    return () => {
      // Clean up the script on unmount to keep the DOM pristine and allow re-initialization if needed
      if (script && document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-2xs transition-all duration-300">
      <iframe 
        src="https://api.leadconnectorhq.com/widget/booking/DwP5IwMzr4b6nX1IdHct" 
        style={{ width: '100%', border: 'none', overflow: 'hidden', minHeight: '720px' }} 
        scrolling="no" 
        id="DwP5IwMzr4b6nX1IdHct_1782889659937"
        title="Sovereign Architecture Consultation Calendar"
      >
      </iframe>
    </div>
  );
}
