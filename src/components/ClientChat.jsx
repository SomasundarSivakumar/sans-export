import { useEffect, useRef, useState } from 'react';

const driverName = 'Imran';

const screens = [
  ['Welcome menu', [
    { text: 'Hi', outgoing: true },
    { text: 'Welcome back, Lakshmi Broom Works!', options: ['New order', 'Past orders'] },
  ]],
  ['New order — form', [
    { text: 'New order', outgoing: true },
    { text: 'Use the form to share your preferred stick length, quantity, packing requirements and delivery destination.', options: ['Place order'] },
  ]],
  ['New order — chat (fallback)', [
    { text: 'What would you like to order?', options: ['Processed coco broom sticks', 'Return to Menu'] },
    { text: 'Processed coco broom sticks', outgoing: true },
    { text: 'What stick length do you need?', options: ['Return to Menu'] },
    { text: '90 cm', outgoing: true },
    { text: 'How many bundles do you need? Share any packing requirements and your delivery destination.', options: ['Return to Menu'] },
    { text: '120 bundles, tied in bulk for delivery to Coimbatore.', outgoing: true },
  ]],
  ['Confirm and place', [
    { text: 'Please confirm your order:\nProcessed coco broom sticks · 90 cm\nQuantity: 120 bundles\nPacking: Tied bulk bundles\nDeliver to: Coimbatore', options: ['Yes', 'Return to Menu'] },
    { text: 'Yes', outgoing: true },
    { text: "Thank you! Your order ENQ-1023 has been placed. We'll keep you updated as it moves.\n\nWelcome back, Lakshmi Broom Works!", options: ['New order', 'Past orders'] },
  ]],
  ['Order received', [
    { text: "Thank you, Lakshmi Broom Works. We've received order ENQ-1023 for 120 bundles of processed coco broom sticks. We'll keep you updated as it moves." },
  ]],
  ['Past orders', [
    { text: 'Past orders', outgoing: true },
    { text: 'ENQ-1023 — Placed\nProcessed coco broom sticks · 120 bundles\nENQ-1019 — Delivered', options: ['New order', 'Past orders'] },
  ]],
  ['Bill ready — on the way', [
    { text: `Invoice INV-1017 is ready, Lakshmi Broom Works.\nProcessed coco broom sticks · 120 bundles\nWeight: 6.250 t\nTotal: ₹52,500.00\nAdvance used ₹10,000 · Payable ₹42,500\nYour order is on the way to Coimbatore on lorry TN39BK2211.\nDriver: ${driverName} (98400 33344).`, options: ['View your bill'] },
  ]],
  ['Waybill', [
    { text: 'Waybill for INV-1017 (TN39BK2211) is ready.', options: ['View waybill'] },
  ]],
  ['Driver shared location', [
    { text: `INV-1017: your driver ${driverName} shared the location of lorry TN39BK2211.\nSee where your order is: https://maps.google.com/?q=11.3,77.7` },
  ]],
  ['Delivered', [
    { text: 'INV-1017: your order has been delivered. Thank you for your business!' },
  ]],
  ['Payment received', [
    { text: 'INV-1017: balance payment of ₹42,500 received. Your invoice is paid in full. Thank you!' },
  ]],
];

const messagesByStage = {
  order: screens.slice(0, 6),
  release: [
    ['Accounts raises a token', [
      { text: 'New token raised — review and release.\nINV-1017 · Lakshmi Broom Works\nItem: Processed coco broom sticks · 90 cm\nOrdered: 120 bundles\nEstimated total: ₹52,500\nVehicle and driver: pending\nPayment: ₹10,000 advance, balance due', options: ['Release', 'Return to Menu'] },
      { text: 'Release', outgoing: true },
      { text: 'INV-1017 released. Dispatch has been told.' },
    ]],
  ],
  dispatch: [
    ['Load released', [
      { text: 'New load INV-1017 is released. Choose the vehicle and driver, then start loading.', options: ['Start loading'] },
      { text: 'Start loading', outgoing: true },
      { text: 'Which load should start loading?', options: ['INV-1017', 'Return to Menu'] },
      { text: 'INV-1017', outgoing: true },
    ]],
  ],
  assignment: [
    ['Assign the vehicle and driver', [
      { text: 'INV-1017 needs a vehicle and driver before loading.', options: ['Choose vehicle', 'Return to Menu'] },
      { text: 'Choose vehicle', outgoing: true },
      { text: 'Which vehicle is taking this load?', options: ['TN39BK2211', 'Return to Menu'] },
      { text: 'TN39BK2211', outgoing: true },
      { text: 'Vehicle changed. INV-1017 still needs a driver.', options: ['Choose driver', 'Return to Menu'] },
      { text: 'Choose driver', outgoing: true },
      { text: 'Which driver is taking this load?', options: [driverName, 'Return to Menu'] },
      { text: driverName, outgoing: true },
      { text: `Driver assigned. Start loading INV-1017 on TN39BK2211 with ${driverName}?`, options: ['Yes', 'Return to Menu'] },
      { text: 'Yes', outgoing: true },
      { text: 'Loading started for INV-1017. 120 bundles taken off stock.' },
    ]],
  ],
  loading: [
    ['Loading started', [
      { text: 'INV-1017 is being loaded on TN39BK2211. When loading is finished, tap Loaded.', options: ['Loaded'] },
      { text: 'Loaded', outgoing: true },
    ]],
  ],
  weighbridge: [
    ['Weighbridge weight and slip', [
      { text: 'INV-1017 marked as loaded. Send the weighbridge weight for INV-1017 in tonnes, for example 12.45.' },
      { text: '6.25', outgoing: true },
      { text: 'Now send a photo of the weighbridge slip, or tap Skip to save without one.', options: ['Skip'] },
      { text: '📷 Weighbridge slip', outgoing: true },
      { text: "Weighbridge weight 6.250 t saved for INV-1017. Accounts will finalise the bill; you'll get it here once it's approved." },
    ]],
  ],
  billing: [
    ['Admin · Bill ready for approval', [
      { text: `Bill ready for approval.\nINV-1017 · Lakshmi Broom Works\nWeighed: 6.250 t\nTotal: ₹52,500\nVehicle: TN39BK2211 · Driver: ${driverName}\nPayment: ₹42,500 payable after advance`, options: ['Approve', 'Send back', 'Return to Menu'] },
      { text: 'Approve', outgoing: true },
    ]],
    ['Driver · Approved to leave', [
      { text: 'INV-1017 is approved. You can leave with the load on TN39BK2211.\nWeight: 6.250 t\nCustomer: Lakshmi Broom Works\nDeliver to: Coimbatore\nTap Confirm delivery in your menu when you arrive.', options: ['View bill'] },
    ]],
    screens[6],
    ['Driver · Waybill', [
      { text: 'The waybill for INV-1017 (TN39BK2211) is ready for this load.', options: ['View waybill'] },
    ]],
    screens[7],
  ],
  location: [
    ['Driver · Share location', [
      { text: 'Share location', outgoing: true },
      { text: 'Attach a location pin in this chat to share your current location with the customer.' },
      { text: '📍 Current location', outgoing: true },
      { text: 'Location sent to the customer for INV-1017.' },
    ]],
    screens[8],
  ],
  delivery: [
    ['Driver · Confirm delivery', [
      { text: 'Confirm delivery', outgoing: true },
      { text: 'Which load is arriving at the client?', options: ['INV-1017', 'Return to Menu'] },
      { text: 'INV-1017', outgoing: true },
      { text: 'INV-1017 marked as delivered.' },
    ]],
    ...screens.slice(9),
  ],
};

function flattenScreens(stageScreens) {
  return stageScreens.flatMap(([topic, entries]) => entries.map((entry, index) => ({
    ...entry,
    topic: index === 0 ? topic : undefined,
  })));
}

const transcripts = Object.fromEntries(
  Object.entries(messagesByStage).map(([stage, stageScreens]) => [stage, flattenScreens(stageScreens)]),
);

export default function ClientChat({ stage, name, step }) {
  const messages = transcripts[stage];
  const feedRef = useRef(null);
  const [active, setActive] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const feed = feedRef.current;
    const card = feed.closest('.coco-process__card');
    const section = card.closest('.coco-process');
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let inView = false;

    function update() {
      const isRide = section.classList.contains('coco-process--ride');
      const playing = motion.matches && (isRide
        ? card.classList.contains('coco-process__chat--playing')
        : inView);
      setActive(playing);
    }

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { threshold: 0.35 });
    const classes = new MutationObserver(update);
    intersection.observe(feed);
    const classChanges = { attributes: true, attributeFilter: ['class'] };
    classes.observe(card, classChanges);
    classes.observe(section, classChanges);
    motion.addEventListener('change', update);
    return () => {
      intersection.disconnect();
      classes.disconnect();
      motion.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!active) {
      setVisibleCount(0);
      setIsTyping(false);
      return;
    }
    const feed = feedRef.current;
    feed.scrollTop = 0;
  }, [active]);

  useEffect(() => {
    if (!active || visibleCount >= messages.length) return;
    const previousMessage = messages[visibleCount - 1];
    const nextMessage = messages[visibleCount];
    const readDelay = previousMessage ? Math.min(2200, 650 + previousMessage.text.length * 9) : 150;
    const typingDuration = nextMessage.outgoing ? 0 : 650;
    const typingTimer = typingDuration ? window.setTimeout(() => setIsTyping(true), readDelay) : undefined;
    const messageTimer = window.setTimeout(() => {
      setIsTyping(false);
      setVisibleCount(visibleCount + 1);
    }, readDelay + typingDuration);
    return () => {
      window.clearTimeout(typingTimer);
      window.clearTimeout(messageTimer);
    };
  }, [active, messages, visibleCount]);

  useEffect(() => {
    if (!active || visibleCount < 2) return;
    const feed = feedRef.current;
    feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });
  }, [active, visibleCount]);

  return (
    <>
      <header>
        <span className="coco-process__chat-avatar" aria-hidden="true">{name[0]}</span>
        <div>
          <h3>{name}</h3>
          <span>{active && isTyping ? 'typing…' : `Step ${step} of 8`}</span>
        </div>
      </header>
      <div ref={feedRef} className="coco-process__client-feed" role="region" aria-label="WhatsApp process messages" tabIndex={0} data-playing={active} data-lenis-prevent>
      {messages.slice(0, active ? visibleCount : messages.length).map(({ text, topic, options, outgoing }, index) => (
        <div className="coco-process__client-entry" key={index}>
          {topic && <span className="coco-process__chat-topic">{topic}</span>}
          <div className="coco-process__messages">
            <p className={outgoing ? 'coco-process__message--outgoing' : undefined}>{text}</p>
            {options && (
              <ul className="coco-process__client-options">
                {options.map((option) => <li key={option}>{option}</li>)}
              </ul>
            )}
          </div>
        </div>
      ))}
      </div>
    </>
  );
}
