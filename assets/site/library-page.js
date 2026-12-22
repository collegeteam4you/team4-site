(function () {
  const { createElement: h } = React;

  function trackCommerceEvent(eventName, item, extra) {
    const eventData = {
      content_ids: item?.id ? [item.id] : [],
      content_name: item?.title || '',
      content_type: 'product',
      value: Number(item?.price || 0),
      currency: 'GEL',
      ...(extra || {}),
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      content_id: item?.id || '',
      content_name: item?.title || '',
      content_type: item?.type || 'book',
      value: Number(item?.price || 0),
      currency: 'GEL',
      ...(extra || {}),
    });

    if (typeof window.fbq !== 'function') return;

    const metaEventNames = {
      begin_checkout: 'InitiateCheckout',
      email_submitted: 'Lead',

    };
    const metaEventName = metaEventNames[eventName];

    if (metaEventName) {
      window.fbq('track', metaEventName, eventData);
      return;
    }

    if (['sample_start','sample_complete','order_created'].includes(eventName)) {
      window.fbq('trackCustom', eventName, eventData);
    }
  }

  function getBookBenefit(item) {
    if (item?.id === 'i-am-the-answer') {
      return 'იპოვე ძალა საკუთარ თავში და დაიწყე მოქმედება.';
    }
    if (item?.id === 'why-others-get-rich') {
      return 'შეცვალე ფულზე აზროვნება და დაინახე ახალი შესაძლებლობები.';
    }
    if (item?.id === 'one-step-toward-darkness') return 'დეტექტიური რომანი არჩევანზე, სამართლიანობასა და ადამიანურ ღირსებაზე.';
    return 'ორი წიგნი, ორი ძლიერი ცვლილება — საკუთარ თავთან და ფულთან.';
  }

  function getPurchaseLabel(item) {
    return item?.type === 'bundle'
      ? `მიიღე ორივე — ${item.price.toFixed(2)} ₾`
      : `დაიწყე კითხვა — ${item.price.toFixed(2)} ₾`;
  }

  function getPreviewBlocks(item) {
    if (!item || item.type !== 'book' || !Array.isArray(item.blocks)) return [];

    if (item.id === 'i-am-the-answer') {
      return item.blocks.slice(341, 349);
    }

    if (item.id === 'why-others-get-rich') {
      return item.blocks.slice(0, 55);
    }

    return item.blocks.slice(0, 18);
  }

  function SampleReader({ item, onClose, onContinue, purchaseAvailable=true }) {
    const previewBlocks = getPreviewBlocks(item);
    const endRef = React.useRef(null);
    const completionTracked = React.useRef(false);

    React.useEffect(() => {
      trackCommerceEvent('sample_start', item);

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting) || completionTracked.current) return;
          completionTracked.current = true;
          trackCommerceEvent('sample_complete', item);
        },
        { threshold: 0.35 }
      );

      if (endRef.current) observer.observe(endRef.current);

      return () => {
        observer.disconnect();
        document.body.style.overflow = previousOverflow;
      };
    }, [item]);

    return h(
      'section',
      { className: 'library-sample-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': `${item.title} — უფასო ნაწყვეტი` },
      h(
        'div',
        { className: 'library-sample-shell' },
        h(
          'header',
          { className: 'library-sample-header' },
          h('div', null, h('span', null, 'უფასო ნაწყვეტი'), h('strong', null, item.title)),
          h('div', { className:'team4-preview-actions' }, h('button', {type:'button',className:'team4-direct-buy',disabled:!purchaseAvailable,onClick:onContinue}, purchaseAvailable ? `შეიძინე — ${item.price.toFixed(2)} ₾` : 'მალე გაყიდვაში'), h('button', { type: 'button', onClick: onClose, 'aria-label': 'დახურვა' }, '×'))
        ),
        h(
          'div',
          { className: 'library-sample-scroll' },
          h(
            'article',
            { className: 'library-sample-pages' },
            previewBlocks.map((block, index) =>
              block.type === 'heading'
                ? h('h2', { key: `sample-heading-${index}` }, block.text)
                : block.type === 'image'
                  ? h('figure', { key: `sample-image-${index}` }, h('img', { src: block.src, alt: block.alt || item.title }))
                  : h('p', { key: `sample-paragraph-${index}` }, block.text)
            )
          ),
          h(
            'div',
            { className: 'library-sample-offer', ref: endRef },
            h('span', null, 'აქ მთავრდება უფასო ნაწილი'),
            h('h2', null, item.privateReader ? 'ლევანის ისტორია გრძელდება.' : 'შენი ცვლილება — არა.'),
            h(
              'p',
              null,
              item.privateReader ? 'გააგრძელე ლევანის ისტორია და აღმოაჩინე, სადამდე მიჰყავს ერთ გადაწყვეტილებას ადამიანი.' : item.id === 'i-am-the-answer'
                ? 'თუ ამ გვერდებში საკუთარი თავი ერთხელ მაინც დაინახე, სრულ წიგნში ნახავ რა შევცვალე გადაწყვეტილებებში, მოქმედებაში და საკუთარ თავთან დამოკიდებულებაში.'
                : 'თუ ამ გვერდებმა ფულზე შენი აზროვნება დაგაფიქრა, სრულ წიგნში ნახავ რა გვაშორებს შესაძლებლობებს და როგორ შეიძლება ამ ჩვევების შეცვლა.'
            ),
            h(
              'div',
              { className: 'library-sample-price' },
              h('strong', null, `${item.price.toFixed(0)} ₾`)
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'library-action library-action-primary',
                disabled:!purchaseAvailable,
                onClick: () => {
                  
                  onContinue();
                },
              },
              purchaseAvailable ? `გავაგრძელო კითხვა — ${item.price.toFixed(0)} ₾` : 'მალე გაყიდვაში'
            ),
            h('small', { className: 'library-sample-trust' }, 'ერთჯერადი გადახდა · სრული წიგნი')
          )
        )
      )
    );
  }

  function LibraryLogin({ onLogin, item }) {
    const [email, setEmail] = React.useState('');
    const formStarted = React.useRef(false);
    const [message, setMessage] = React.useState('');
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const submit = async (event) => {
      event.preventDefault();
      setIsSubmitting(true);
      setMessage('');

      try {
        const result = window.Team4Library.login({ email });
        if (!result.ok) {
          setMessage(result.message);
          return;
        }

        trackCommerceEvent('email_submitted', item, {
          checkout_step: 'email',
        });

        const ordersResult = await window.Team4Library.fetchUserOrders(result.user.email);
        const existingOrder = (ordersResult.orders || []).some(order => (order.itemId === item?.id && ['pending','approved'].includes(String(order.status).toLowerCase())) || (item?.type === 'book' && window.Team4Library.catalog.find(b=>b.id==='book-bundle').itemIds.includes(item.id) && order.itemId === 'book-bundle' && String(order.status).toLowerCase() === 'approved'));

        if (item && !existingOrder) {
          await window.Team4Library.createManualOrder({
            email: result.user.email,
            itemId: item.id,
          });
          trackCommerceEvent('order_created', item, {
            payment_method: 'bank_transfer',
          });
        }

        onLogin(result.user);
      } catch (error) {
        setMessage(error.message || 'შეკვეთის შექმნა ვერ მოხერხდა.');
      } finally {
        setIsSubmitting(false);
      }
    };

    return h(
      'form',
      { className: 'library-login-panel', onSubmit: submit },
      h('p', { className: 'library-kicker' }, 'Team4 · უსაფრთხო გადახდა'),
      h('h1', { className: 'library-title' }, item ? 'შეიყვანე ელფოსტა' : 'ჩემი წიგნები'),
      item && h('div', {className:'team4-checkout-summary'}, h('span',null,item.title), h('strong',null,`${item.price.toFixed(2)} ₾`)),
      h('p', { className: 'library-muted' }, item ? 'შემდეგ გამოჩნდება საბანკო გადარიცხვის რეკვიზიტები. გადახდის დადასტურების შემდეგ წიგნზე წვდომას ამ ელფოსტით მიიღებ.' : 'მიუთითე შეძენისას გამოყენებული ელფოსტა.'),
      h('input', {
        className: 'library-input',
        value: email,
        placeholder: 'name@example.com',
        'aria-label':'ელფოსტა',
        onFocus:()=>{if(item&&!formStarted.current){formStarted.current=true;trackCommerceEvent('form_start',item,{checkout_step:'email'});}},
        type: 'email',
        onChange: (event) => setEmail(event.target.value),
        autoComplete: 'email',
        required: true,
      }),
      h(
        'button',
        {
          className: 'library-action library-action-primary',
          type: 'submit',
          disabled: isSubmitting,
        },
        isSubmitting ? 'იტვირთება...' : item ? `გადარიცხვის დეტალები — ${item.price.toFixed(2)} ₾` : 'ჩემი წიგნების ნახვა'
      ),
      message && h('p', { className: 'library-error' }, message)
    );
  }

  function AccessRequestButton({order,user,onChanged}) {
    const [busy,setBusy]=React.useState(false);
    const [sent,setSent]=React.useState(Boolean(order.accessRequestedAt));
    const [error,setError]=React.useState('');
    const request=async()=>{
      setBusy(true);setError('');
      try {
        const response=await fetch('/api/manual-payment/status',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:user.email,orderCode:order.paymentCode})});
        const result=await response.json();
        if(!response.ok||!result.ok)throw new Error(result.message||'მოთხოვნა ვერ გაიგზავნა.');
        setSent(true);onChanged?.();
      }catch(e){setError(e.message)}finally{setBusy(false)}
    };
    return h('div',{className:'library-payment-notice'},
      h('p',null,sent||order.accessRequestedAt?'მოთხოვნა მიღებულია. ადმინისტრატორი შეამოწმებს გადარიცხვას.':'თანხის გადარიცხვის შემდეგ მოითხოვე წვდომა.'),
      h('button',{type:'button',className:'library-action library-action-primary',disabled:busy||sent||!!order.accessRequestedAt,onClick:request},busy?'იგზავნება...':sent||order.accessRequestedAt?'მოთხოვნა გაგზავნილია ✓':'წვდომის მოთხოვნა'),
      error&&h('p',{className:'library-error',role:'alert'},error));
  }

  function OrderPanel({ user, orders, item, onChanged }) {
    const [form] = React.useState({
      email: user?.email || '',
    });
    const [createdOrder, setCreatedOrder] = React.useState(null);
    const [bankDetails, setBankDetails] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [selectedBank, setSelectedBank] = React.useState('bog');
    const [copiedField, setCopiedField] = React.useState('');
    const bankViewTracked = React.useRef(false);
    const activeOrder =
  (createdOrder && (orders.find(o=>o.paymentCode===createdOrder.paymentCode)||createdOrder)) ||
  orders.find(
    (order) =>
      order.itemId === item?.id &&
      order.status === 'Pending' && Number(order.amount) === Number(item.price)
  ) ||
  null;
    const oldPending = orders.filter(order=>order.itemId===item.id && order.status==='Pending' && Number(order.amount)!==Number(item.price));
    const [requestCode,setRequestCode]=React.useState('');
    const requestOptions=[...(activeOrder?.status==='Pending'?[activeOrder]:[]),...oldPending];
    const requestOrder=requestOptions.find(order=>order.paymentCode===requestCode)||requestOptions[0];

    React.useEffect(() => {
      if (!(bankDetails || activeOrder) || bankViewTracked.current) return;
      bankViewTracked.current = true;
      trackCommerceEvent('bank_details_view', item, {
        checkout_step: 'bank_details',
        payment_method: 'bank_transfer',
      });
    }, [bankDetails, activeOrder, item]);

    const copyPaymentValue = async (field, value) => {
      try {
        await navigator.clipboard.writeText(String(value || ''));
        setCopiedField(field);
        window.setTimeout(() => setCopiedField(''), 1600);
      } catch (error) {
        setStatus({ type: 'error', text: 'კოპირება ვერ მოხერხდა. მონიშნე და დააკოპირე ხელით.' });
      }
    };

    const submitOrder = async (event) => {
      event.preventDefault();
      setIsSubmitting(true);
      setStatus(null);
      try {
        const result = await window.Team4Library.createManualOrder({
  ...form,
  itemId: item.id,
});
        setCreatedOrder(result.order);
        setBankDetails(result.bankDetails);
        trackCommerceEvent('order_created', item, {
          payment_method: 'bank_transfer',
        });
        setStatus({ type: 'success', text: 'შეკვეთა შეიქმნა. გადარიცხვისას დანიშნულებაში მიუთითე გადახდის კოდი.' });
        onChanged();
      } catch (error) {
        setStatus({ type: 'error', text: error.message || 'შეკვეთა ვერ შეიქმნა.' });
      } finally {
        setIsSubmitting(false);
      }
    };

    return h(
      'section',
      { className: 'library-order-panel library-checkout-panel' },
      h(
        'div',
        { className: 'library-checkout-header' },
        h('div', { className: 'library-checkout-brand' }, h('span', null, 'T4'), h('div', null, h('strong', null, 'Team4'), h('small', null, 'უსაფრთხო გადახდა'))),
        h('div', { className: 'library-checkout-secure' }, '✓ დაცული შეკვეთა')
      ),
      h(
        'div',
        { className: 'library-checkout-steps', 'aria-label': 'გადახდის ეტაპები' },
        ['1. შეკვეთა', '2. გადახდა', '3. წვდომა'].map((label, index) =>
          h('div', { key: label, className: `library-checkout-step ${index < (activeOrder ? 2 : 1) ? 'is-active' : ''}` }, h('i', null), h('span', null, label))
        )
      ),
      h(
        'div',
        { className: 'library-checkout-summary' },
        h('div', null, h('p', { className: 'library-kicker' }, 'შენი შეკვეთა'), h('h2', null, item.title), h('span', null, item.type === 'bundle' ? 'ორი ციფრული წიგნი' : 'ციფრული წიგნი')),
        h('strong', null, `${item.price.toFixed(2)} ₾`)
      ),
      h('p', { className: 'library-muted library-checkout-intro' }, activeOrder ? 'აირჩიე ბანკი, დააკოპირე რეკვიზიტები და გადარიცხვის დანიშნულებაში აუცილებლად მიუთითე შეკვეთის კოდი.' : 'დაადასტურე ელფოსტა და შემდეგ გამოჩნდება საბანკო რეკვიზიტები და უნიკალური გადახდის კოდი.'),
      activeOrder &&
        h(
          'div',
          { className: 'library-order-status' },
          h('strong', null, `${activeOrder.paymentCode} / ${activeOrder.status}`),
          activeOrder.rejectReason && h('span', null, activeOrder.rejectReason)
        ),
      !activeOrder && oldPending.length>0 && h('div',{className:'library-payment-notice'},h('strong',null,'წინა შეკვეთა ძველი ფასით'),h('p',null,'თუ უკვე გადაიხადე ძველი შეკვეთის მიხედვით, ხელახლა ნუ გადაიხდი. მოითხოვე წვდომა ძველი შეკვეთისთვის. ახალი შეკვეთის ფასი არის '+item.price.toFixed(2)+' ₾.'),oldPending.map(order=>h('p',{key:order.paymentCode},order.paymentCode+' — '+Number(order.amount).toFixed(2)+' ₾'))),
      !activeOrder &&
        h(
          'form',
          { className: 'library-order-form', onSubmit: submitOrder },
          h('input', {
            className: 'library-input',
            required: true,
            readOnly: true,
            type: 'email',
            'aria-label': 'ელფოსტა',
            value: form.email,
          }),
          h(
  'button',
  {
    className: 'library-action library-action-primary',
    disabled: isSubmitting,
    type: 'submit',
  },
  isSubmitting
    ? 'იგზავნება...'
    : `შეიძინე ${item.price.toFixed(2)} ლარად`
)
        ),
      (bankDetails || activeOrder) &&
        h(
          React.Fragment,
          null,
          h('h3', { className: 'library-bank-heading' }, 'აირჩიე შენი ბანკი'),
          h(
            'div',
            { className: 'library-bank-choice', role: 'group', 'aria-label': 'ბანკის არჩევა' },
            h('button', { type: 'button', className: selectedBank === 'bog' ? 'is-selected' : '', 'aria-pressed': selectedBank === 'bog', onClick: () => setSelectedBank('bog') }, 'საქართველოს ბანკი'),
            h('button', { type: 'button', className: selectedBank === 'tbc' ? 'is-selected' : '', 'aria-pressed': selectedBank === 'tbc', onClick: () => setSelectedBank('tbc') }, 'TBC ბანკი')
          ),
          h(
            'div',
            { className: 'library-bank-details' },
            h('div', { className: 'library-payment-row' }, h('span', null, 'მიმღები'), h('strong', null, bankDetails?.receiver || 'ლაშა ხურციძე · Team4')),
            h(
              'div',
              { className: 'library-payment-row' },
              h('span', null, 'ანგარიშის ნომერი'),
              h(
                'strong',
                null,
                selectedBank === 'bog'
                  ? bankDetails?.bogAccount || 'GE12BG0000000536600132'
                  : bankDetails?.tbcAccount || 'GE96TB7044645064300059',
                h('button', { type: 'button', className: 'library-copy-button', onClick: () => {
                    trackCommerceEvent('payment_account_copy', item, { bank: selectedBank });
                    copyPaymentValue('account', selectedBank === 'bog' ? bankDetails?.bogAccount || 'GE12BG0000000536600132' : bankDetails?.tbcAccount || 'GE96TB7044645064300059');
                  } }, copiedField === 'account' ? 'დაკოპირდა ✓' : 'კოპირება')
              )
            ),
            h('div', { className: 'library-payment-row' }, h('span', null, 'გადასახდელი თანხა'), h('strong', null, `${Number(activeOrder?.amount ?? item.price).toFixed(2)} ₾`)),
            h(
              'div',
              { className: 'library-payment-row' },
              h('span', null, 'დანიშნულება'),
              h('strong', null, bankDetails?.purpose || activeOrder?.paymentCode, h('button', { type: 'button', className: 'library-copy-button', onClick: () => {
                  trackCommerceEvent('payment_code_copy', item, { bank: selectedBank });
                  copyPaymentValue('purpose', bankDetails?.purpose || activeOrder?.paymentCode);
                } }, copiedField === 'purpose' ? 'დაკოპირდა ✓' : 'კოპირება'))
            )
          ),
          h('div', { className: 'library-payment-notice' }, h('strong', null, 'მნიშვნელოვანია: '), 'გადარიცხვის დანიშნულებაში აუცილებლად მიუთითე შეკვეთის კოდი.')
        ),
      status && h('p', { className: status.type === 'error' ? 'library-error' : 'library-success' }, status.text),
      requestOrder && h('div',{className:'library-access-request-final'},
        requestOptions.length>1 && h('label',null,'აირჩიე გადახდილი შეკვეთა',h('select',{className:'library-input',value:requestOrder.paymentCode,onChange:e=>setRequestCode(e.target.value)},requestOptions.map(order=>h('option',{key:order.paymentCode,value:order.paymentCode},order.paymentCode+' — '+Number(order.amount).toFixed(2)+' ₾')))),
        h(AccessRequestButton,{key:requestOrder.paymentCode,order:requestOrder,user,onChanged}))
    );
  }

  function PrivateReader({user,item}) {
    const [blocks,setBlocks]=React.useState(null);
    const [error,setError]=React.useState('');
    React.useEffect(()=>{
      let active=true;
      fetch('/api/library/entitlements?mode=darkness-reader',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:user.email})})
        .then(async response=>{const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.message||'წიგნი ვერ გაიხსნა.');if(active)setBlocks(result.blocks)})
        .catch(e=>{if(active)setError(e.message)});
      return()=>{active=false};
    },[user.email,item.id]);
    if(blocks) return h(ProtectedReader,{user,item:{...item,blocks}});
    return h('div',{className:'library-login-panel'},h('h2',null,item.title),h('p',null,error||'იტვირთება...'));
  }

  function ProtectedReader({ user, item }) {
    const readerBlocks = Array.isArray(item.blocks) && item.blocks.length ? item.blocks : null;
    const readerBody = item.body || '';
    const watermark = user?.email || '';
    const chapters = (readerBlocks || [])
      .map((block, index) => (block.type === 'heading' ? { text: block.text, index } : null))
      .filter(Boolean);
    const [progress, setProgress] = React.useState(() => window.Team4Library.getProgress(user?.email, item.id).percent || 0);

    React.useEffect(() => {
      const stop = (event) => {
        event.preventDefault();
        return false;
      };
      const stopKeys = (event) => {
        const key = String(event.key || '').toLowerCase();
        if ((event.ctrlKey || event.metaKey) && ['c', 'p', 's'].includes(key)) event.preventDefault();
      };
      document.addEventListener('copy', stop);
      document.addEventListener('cut', stop);
      document.addEventListener('selectstart', stop);
      document.addEventListener('contextmenu', stop);
      document.addEventListener('keydown', stopKeys);
      return () => {
        document.removeEventListener('copy', stop);
        document.removeEventListener('cut', stop);
        document.removeEventListener('selectstart', stop);
        document.removeEventListener('contextmenu', stop);
        document.removeEventListener('keydown', stopKeys);
      };
    }, []);

    React.useEffect(() => {
      const saved = window.Team4Library.getProgress(user?.email, item.id);
      const restore = window.setTimeout(() => {
        if (saved.scrollY > 0) window.scrollTo({ top: saved.scrollY, behavior: 'auto' });
      }, 120);
      const updateProgress = () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const nextPercent = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
        setProgress(nextPercent);
        window.Team4Library.setProgress(user?.email, item.id, { percent: nextPercent, scrollY: window.scrollY });
      };
      updateProgress();
      window.addEventListener('scroll', updateProgress, { passive: true });
      return () => {
        window.clearTimeout(restore);
        window.removeEventListener('scroll', updateProgress);
      };
    }, [item.id, user?.email]);

    const jumpToBlock = (index) => {
      const node = document.getElementById(`book-block-${index}`);
      if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return h(
      'section',
      { className: 'library-reader-shell' },
      h(
        'aside',
        { className: 'library-books-panel' },
        h('p', { className: 'library-kicker' }, 'ჩემი წიგნები'),
        h('article', { className: 'library-book-card' }, h('img', { src: item.cover, alt: item.title, className: 'library-book-cover', loading: 'lazy' }), h('div', null, h('h2', null, item.title), h('p', { className: 'library-card-benefit' }, getBookBenefit(item))), h('span', { className: 'library-status is-open' }, 'წვდომა აქტიურია')),
        h('div', { className: 'library-progress' }, h('span', null, `წაკითხულია ${progress}%`), h('div', null, h('i', { style: { width: `${progress}%` } }))),
        chapters.length > 0 &&
          h('nav', { className: 'library-chapters' }, h('strong', null, 'თავები'), chapters.map((chapter) => h('button', { key: `chapter-${chapter.index}`, type: 'button', onClick: () => jumpToBlock(chapter.index) }, chapter.text)))
      ),
      h(
        'article',
        { className: 'library-reader is-protected', style: { '--reader-watermark': `"${watermark}"` } },
        h('h1', { className: 'library-title' }, item.title),
        h(
          'div',
          { className: 'library-book-body' },
          readerBlocks
            ? readerBlocks.map((block, index) =>
                block.type === 'image'
                  ? h('figure', { key: `book-image-${index}`, id: `book-block-${index}`, className: 'library-book-figure' }, h('img', { src: block.src, alt: block.alt || item.title, loading: 'lazy' }))
                  : block.type === 'heading'
                    ? h('h2', { key: `book-heading-${index}`, id: `book-block-${index}`, className: 'library-book-heading' }, block.text)
                    : h('p', { key: `book-paragraph-${index}`, id: `book-block-${index}` }, block.text)
              )
            : readerBody.split('\n\n').map((paragraph, index) => h('p', { key: `book-paragraph-${index}` }, paragraph))
        )
      )
    );
  }

 function LibraryPage({ lang, setLang, Header, Footer }) {
  const catalog = window.Team4Library.catalog;
  const bookItems = catalog.filter((item) => item.type === 'book');
   const requestedBook = new URLSearchParams(window.location.search).get('book');
   const advertisedItem = catalog.find(item => item.id === requestedBook);
   const bundleIds=catalog.find(item=>item.type==='bundle').itemIds;
   const bundleRegular = bookItems.filter(item=>bundleIds.includes(item.id)).reduce((sum,item)=>sum+item.price,0);
   const bundleSavings = Math.max(0,bundleRegular-catalog.find(item=>item.type==='bundle').price);
  const [selectedItemId, setSelectedItemId] = React.useState('');
  const [user, setUser] = React.useState(() => window.Team4Library.getUser());
  const [orders, setOrders] = React.useState([]);
  const [entitlements, setEntitlements] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [refreshKey, setRefreshKey] = React.useState(0);
   const [showLogin, setShowLogin] = React.useState(false);
  const [sampleItemId, setSampleItemId] = React.useState('');
  const [darknessAvailable,setDarknessAvailable]=React.useState(false);
  React.useEffect(()=>{let active=true;fetch('/api/library/entitlements?mode=darkness-availability').then(r=>r.json()).then(r=>{if(active)setDarknessAvailable(r.available===true)}).catch(()=>{});return()=>{active=false}},[]);

  React.useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'book_view',
      content_ids: catalog.map((item) => item.id),
      content_type: 'product_group',
    });

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'ViewContent', {
        content_ids: advertisedItem ? [advertisedItem.id] : catalog.map((item) => item.id),
        content_name: advertisedItem?.title || 'Team4 Digital Library',
        content_type: advertisedItem ? 'product' : 'product_group',
        ...(advertisedItem ? {value:advertisedItem.price} : {}),
        currency: 'GEL',
      });
    }
  }, []);

const selectedItem =
  catalog.find((item) => item.id === selectedItemId) ||
  null;

  const sampleItem =
    catalog.find((item) => item.id === sampleItemId) ||
    null;

  const beginPurchase = (item) => {
    if(item.privateReader && !darknessAvailable){return;}
    if(user && item.type==='book' && hasAccess(item.id)){setSampleItemId('');setSelectedItemId(item.id);setTimeout(()=>document.querySelector('.library-reader-shell, .library-reader')?.scrollIntoView({behavior:'smooth'}),180);return;}
    trackCommerceEvent('buy_cta_click',item,{source:sampleItemId?'free_sample':'catalog'});
    trackCommerceEvent('begin_checkout', item, {
      source: sampleItemId ? 'free_sample' : 'catalog',
    });
    setSampleItemId('');
    setSelectedItemId(item.id);

    if (!user) {
      setShowLogin(true);
    }

    setTimeout(() => {
      const panel = document.querySelector(
        user ? '.library-order-panel' : '.library-login-panel'
      );

      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  };

  const hasApprovedOrder = (itemId) =>
  orders.some((order) => {
    const isApproved =
      String(order.status || '').toLowerCase() === 'approved';

    if (!isApproved) return false;

    // ცალკე შეძენილი წიგნი
    if (order.itemId === itemId) return true;

    // პაკეტის შეძენისას ორივე წიგნის გახსნა
    const orderedItem = catalog.find(
      (catalogItem) => catalogItem.id === order.itemId
    );

    return (
      orderedItem?.type === 'bundle' &&
      Array.isArray(orderedItem.itemIds) &&
      orderedItem.itemIds.includes(itemId)
    );
  });

const hasAccess = (itemId) =>
  window.Team4Library.hasAccessFromEntitlements(
    itemId,
    entitlements
  ) || hasApprovedOrder(itemId);

  const selectedBookHasAccess =
    selectedItem?.type === 'book' &&
    hasAccess(selectedItem.id);

  React.useEffect(() => {
    if (!user) return undefined;

    let active = true;
    setIsLoading(true);

    Promise.all([
      window.Team4Library.fetchUserOrders(user.email),
      window.Team4Library.fetchEntitlements(user.email),
    ])
      .then(([orderResult, entitlementResult]) => {
        if (!active) return;
        setOrders(orderResult.orders || []);
        setEntitlements(entitlementResult.items || []);
      })
      .catch(() => {
        if (!active) return;
        setOrders([]);
        setEntitlements([]);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user, refreshKey]);

  const logout = () => {
    window.Team4Library.logout();
    setUser(null);
    setOrders([]);
    setEntitlements([]);
  };

  return h(
    React.Fragment,
    null,
    h('div', {
      className: 'luxury-light-field',
      'aria-hidden': 'true',
    }),
    h(Header, { lang, setLang }),
    h(
      'main',
      { className: 'library-page' },
      h(
        'style',
        null,
        `
        .library-conversion-hero{max-width:1180px;margin:0 auto 30px;padding:34px 22px 22px;position:relative;overflow:hidden;border-radius:28px;background:radial-gradient(circle at 72% 34%,rgba(218,38,38,.20),transparent 34%),linear-gradient(145deg,#17191d 0%,#090a0c 72%);border:1px solid rgba(255,255,255,.08);box-shadow:0 28px 80px rgba(0,0,0,.34)}
        .library-conversion-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:28px;align-items:center}
        .library-conversion-copy{position:relative;z-index:2}
        .library-conversion-kicker{margin:0 0 12px;color:#ff3b30;font-size:14px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
        .library-conversion-title{margin:0;color:#fff;font-size:clamp(36px,5vw,70px);line-height:1.03;font-weight:900;letter-spacing:-.04em}
        .library-conversion-title em{display:block;color:#ff2d2d;font-style:normal}
        .library-conversion-subtitle{max-width:650px;margin:18px 0 22px;color:#d7d7da;font-size:19px;line-height:1.55}
        .library-conversion-cta{display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:0 28px;border:0;border-radius:14px;background:linear-gradient(135deg,#ff3131,#d60f19);color:#fff;font-size:18px;font-weight:900;box-shadow:0 14px 36px rgba(225,20,30,.28);cursor:pointer}
        .library-conversion-note{margin:11px 0 0;color:#96989d;font-size:13px}
        .library-conversion-cover-wrap{min-height:360px;display:flex;align-items:center;justify-content:center;position:relative}
        .library-conversion-cover-wrap:before{content:'';position:absolute;width:260px;height:260px;border-radius:50%;background:rgba(224,26,34,.18);filter:blur(55px)}
        .library-conversion-cover{position:relative;z-index:1;width:min(280px,78%);max-height:390px;object-fit:contain;filter:drop-shadow(0 24px 28px rgba(0,0,0,.58));transform:perspective(900px) rotateY(-8deg) rotateZ(1deg)}
        .library-conversion-benefits{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:28px;padding-top:20px;border-top:1px solid rgba(255,255,255,.08)}
        .library-conversion-benefit{display:flex;gap:9px;align-items:center;color:#eee;font-size:13px;font-weight:700}
        .library-conversion-benefit b{display:grid;place-items:center;flex:0 0 32px;height:32px;border-radius:50%;background:#e21c26;color:#fff;font-size:15px}
        .library-featured-stack{display:grid;gap:22px;max-width:1180px;margin:0 auto 30px}
        .library-featured-stack .library-conversion-hero{margin:0;width:100%;box-sizing:border-box}
        @media(max-width:700px){
          .library-page{padding-top:12px!important}
          .library-conversion-hero{margin:0 10px 22px;padding:22px 18px 18px;border-radius:22px}
          .library-conversion-grid{grid-template-columns:1fr;gap:4px}
          .library-conversion-copy{text-align:left}
          .library-conversion-kicker{font-size:11px;margin-bottom:8px}
          .library-conversion-title{font-size:38px;line-height:1.02}
          .library-conversion-hero{scroll-margin-top:145px}
          .library-conversion-copy{padding-top:14px}
          .library-conversion-subtitle{font-size:15px;line-height:1.45;margin:12px 0 15px}
          .library-conversion-cta{width:100%;min-height:54px;font-size:17px}
          .library-conversion-note{text-align:center;font-size:11px}
          .library-conversion-cover-wrap{min-height:220px;margin-top:4px}
          .library-conversion-cover{width:170px;max-height:225px}
          .library-conversion-benefits{grid-template-columns:1fr 1fr;gap:12px 8px;margin-top:8px;padding-top:15px}
          .library-conversion-benefit{font-size:11px}
          .library-conversion-benefit b{flex-basis:27px;height:27px;font-size:12px}
          .library-featured-stack{gap:16px;margin:0 10px 22px}
          .library-featured-stack .library-conversion-hero{margin:0}
        }
        body:has(.library-featured-stack) .library-page{padding:114px 20px 48px!important}
        .library-featured-stack{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:1180px;margin:0 auto 22px}
        .library-featured-stack .library-conversion-hero{padding:20px!important;min-width:0}
        .library-conversion-grid{grid-template-columns:minmax(0,1fr) 125px!important;gap:14px!important;align-items:start}
        .library-conversion-copy{min-width:0;padding-top:0!important}
        .library-conversion-title{font-size:clamp(21px,2.5vw,34px)!important;line-height:1.2!important;letter-spacing:0!important;overflow-wrap:anywhere}
        .library-conversion-subtitle{font-size:14px!important;line-height:1.45!important;margin:10px 0!important}
        .library-conversion-cover-wrap{min-height:0!important;margin:0!important}
        .library-conversion-cover{width:100%!important;max-height:190px!important;transform:none!important}
        .library-conversion-benefits{display:none!important}
        .team4-book-price{font-size:27px;font-weight:900;display:block;margin:8px 0;color:#fff}
        .team4-card-actions{display:flex;flex-wrap:wrap;gap:8px}
        .team4-card-actions .library-conversion-cta,.team4-preview,.team4-direct-buy{display:inline-flex;justify-content:center;align-items:center;min-height:46px;padding:10px 12px!important;border-radius:9px!important;line-height:1.3;font-size:13px!important;font-weight:800;white-space:normal;cursor:pointer;width:auto!important}
        .library-conversion-cta:disabled{opacity:.5;cursor:not-allowed}.library-reader .library-book-body p{white-space:pre-line}
        .team4-preview{border:1px solid #9b9ba0;color:#fff;background:transparent}
        .team4-direct-buy{background:#dc2029!important;color:#fff!important;border:0!important}
        .team4-preview-actions{display:flex;gap:8px;align-items:center}
        .library-sample-shell .library-sample-header{position:relative!important;width:100%!important;display:flex!important;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px!important;box-sizing:border-box!important;flex-shrink:0}
        .team4-preview-actions .team4-direct-buy{height:auto!important;min-width:0!important;border-radius:8px!important}
        body:has(.library-featured-stack) .library-login-panel{grid-template-columns:minmax(0,1fr)!important;width:100%!important;max-width:540px!important;min-width:0!important;margin:20px auto!important;padding:24px!important;border-radius:18px;scroll-margin-top:110px;box-sizing:border-box!important}
        body:has(.library-featured-stack) .library-login-panel .library-title{font-family:inherit!important;font-size:clamp(23px,3vw,32px)!important;line-height:1.25!important;overflow-wrap:anywhere}
        body:has(.library-featured-stack) .library-login-panel .library-input,body:has(.library-featured-stack) .library-login-panel .library-action{width:100%!important;min-width:0!important;max-width:100%!important;white-space:normal!important;box-sizing:border-box!important}
        .team4-checkout-summary{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px;border:1px solid #444;border-radius:10px;font-weight:800}
        .team4-checkout-summary strong{white-space:nowrap;font-size:20px}
        body:has(.library-featured-stack) .library-cabinet-shell .library-books-panel{display:block!important;max-width:1180px!important;padding:0!important;margin:auto!important}
        body:has(.library-featured-stack) .library-cabinet-shell .library-books-panel:after,body:has(.library-featured-stack) .library-cabinet-shell .library-book-card:last-of-type:before,body:has(.library-featured-stack) .library-cabinet-shell .library-book-card:last-of-type>div:before,body:has(.library-featured-stack) .library-cabinet-shell .library-book-card:last-of-type>div:after{content:none!important;display:none!important}
        body:has(.library-featured-stack) .library-cabinet-shell .library-book-card{grid-template-columns:115px minmax(0,1fr)!important;min-height:0!important;max-width:600px!important;margin:0 auto!important;padding:14px!important;gap:12px!important;border-color:#846b29!important}
        body:has(.library-featured-stack) .library-cabinet-shell .library-book-cover{width:100%!important;height:145px!important;margin:0!important}
        body:has(.library-featured-stack) .library-cabinet-shell .library-book-card>div{padding:0!important;min-width:0!important}
        body:has(.library-featured-stack) .library-cabinet-shell .library-book-card>.library-action{position:static!important;grid-column:1/-1!important;width:100%!important;margin:0!important}
        .team4-bundle-saving{display:flex;flex-wrap:wrap;gap:8px;color:#f5d77d;font-weight:800;margin:8px 0;font-size:14px}.team4-bundle-saving del{color:#aaa}
        .team4-bundle-covers{display:flex;gap:4px;align-items:center;grid-column:1}.team4-bundle-covers img{width:calc(50% - 2px);max-height:145px;object-fit:contain}
        body:has(.library-featured-stack) .library-cabinet-shell:not(:has(.library-order-panel)){display:block!important}
        .team4-existing-access{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;margin:18px auto;color:#ddd;text-align:center;font-size:14px}
        .library-order-panel{scroll-margin-top:110px;min-width:0}
        @media(max-width:700px){
          body:has(.library-featured-stack) .library-page{padding:112px 12px 36px!important}
          .library-featured-stack{grid-template-columns:1fr;margin:0 auto 16px!important;gap:12px}
          .library-featured-stack .library-conversion-hero{padding:14px!important}
          .library-conversion-grid{grid-template-columns:minmax(0,1fr) 96px!important;gap:10px!important}
          .library-conversion-cover{max-height:145px!important}
          .library-conversion-title{font-size:21px!important}.library-conversion-kicker{font-size:10px!important;margin:0 0 6px!important}
          .team4-card-actions{flex-direction:column;gap:6px}.team4-card-actions button{width:100%!important}
          .team4-book-price{font-size:24px}
          body:has(.library-featured-stack) .library-login-panel{padding:16px!important}
          .library-sample-shell .library-sample-header{flex-wrap:wrap;padding:8px!important}
        }

        `
      ),
      h(
        'div',
        { className: 'library-featured-stack' },
      h(
        'section',
        { className:'library-conversion-hero',id:'i-am-the-answer',style:{order:requestedBook==='why-others-get-rich'?2:0},'aria-label':'მე ვარ პასუხი' },
        h(
          'div',
          { className: 'library-conversion-grid' },
          h(
            'div',
            { className: 'library-conversion-copy' },
            h('p', { className: 'library-conversion-kicker' }, 'Team4 · ციფრული ბიბლიოთეკა'),
            h('h1', { className: 'library-conversion-title' }, 'მე ვარ პასუხი'),
            h('p', { className: 'library-conversion-subtitle' }, 'რეალური ისტორია კარიერულ გადაწყვეტილებებზე, შიშის დაძლევასა და ცვლილებებზე.'),
            h('strong',{className:'team4-book-price'}, `${catalog.find(item=>item.id==='i-am-the-answer').price.toFixed(2)} ₾`),
            h('div',{className:'team4-card-actions'},
              h('button',{type:'button',className:'library-conversion-cta',onClick:()=>beginPurchase(catalog.find(item=>item.id==='i-am-the-answer'))}, user && hasAccess('i-am-the-answer') ? 'წაკითხვა' : 'შეიძინე ახლა'),
              h('button',{type:'button',className:'team4-preview',onClick:()=>setSampleItemId('i-am-the-answer')},'წაიკითხე უფასოდ')
            ),
            h('p', { className: 'library-conversion-note' }, 'ციფრული წიგნი · უფასო ნაწყვეტი რეგისტრაციის გარეშე')
          ),
          h(
            'div',
            { className: 'library-conversion-cover-wrap' },
            h('img', { className: 'library-conversion-cover', src: catalog.find((item) => item.id === 'i-am-the-answer')?.cover || '', alt: 'მე ვარ პასუხი' })
          )
        ),
        h(
          'div',
          { className: 'library-conversion-benefits' },
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '✓'), h('span', null, 'რეალური გამოცდილება')),
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '↗'), h('span', null, 'პრაქტიკული ნაბიჯები')),
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '★'), h('span', null, 'აზროვნების ცვლილება')),
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '₾'), h('span', null, 'ფინანსური თავისუფლება'))
        )
      ),
      h(
        'section',
        { className:'library-conversion-hero',id:'why-others-get-rich',style:{order:requestedBook==='why-others-get-rich'?-1:1},'aria-label':'რატომ მდიდრდებიან სხვები' },
        h(
          'div',
          { className: 'library-conversion-grid' },
          h(
            'div',
            { className: 'library-conversion-copy' },
            h('p', { className: 'library-conversion-kicker' }, 'Team4 · ციფრული ბიბლიოთეკა'),
            h('h1', { className: 'library-conversion-title' }, 'რატომ მდიდრდებიან', h('em', null, 'სხვები?')),
            h('p', { className: 'library-conversion-subtitle' }, 'რატომ არ არის შრომა და განათლება საკმარისი? აღმოაჩინე ფულზე აზროვნების განსხვავებული მიდგომა.'),
            h('strong',{className:'team4-book-price'}, `${catalog.find(item=>item.id==='why-others-get-rich').price.toFixed(2)} ₾`),
            h('div',{className:'team4-card-actions'},
              h('button',{type:'button',className:'library-conversion-cta',onClick:()=>beginPurchase(catalog.find(item=>item.id==='why-others-get-rich'))}, user && hasAccess('why-others-get-rich') ? 'წაკითხვა' : 'შეიძინე ახლა'),
              h('button',{type:'button',className:'team4-preview',onClick:()=>setSampleItemId('why-others-get-rich')},'წაიკითხე უფასოდ')
            ),
            h('p', { className: 'library-conversion-note' }, 'ციფრული წიგნი · უფასო ნაწყვეტი რეგისტრაციის გარეშე')
          ),
          h(
            'div',
            { className: 'library-conversion-cover-wrap' },
            h('img', { className: 'library-conversion-cover', src: catalog.find((item) => item.id === 'why-others-get-rich')?.cover || '', alt: 'რატომ მდიდრდებიან სხვები' })
          )
        ),
        h(
          'div',
          { className: 'library-conversion-benefits' },
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '✓'), h('span', null, 'ფულზე ახალი ხედვა')),
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '↗'), h('span', null, 'პრაქტიკული ნაბიჯები')),
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '★'), h('span', null, 'აზროვნების ცვლილება')),
          h('div', { className: 'library-conversion-benefit' }, h('b', null, '₾'), h('span', null, 'შემოსავლის ზრდა'))
        )
      ),
      h('section',{className:'library-conversion-hero',id:'one-step-toward-darkness',style:{order:requestedBook==='one-step-toward-darkness'?-2:2,gridColumn:'1 / -1'},'aria-label':'ერთი ნაბიჯი სიბნელისკენ'},
        h('div',{className:'library-conversion-grid'},
          h('div',{className:'library-conversion-copy'},
            h('p',{className:'library-conversion-kicker'},'ახალი დეტექტიური რომანი'),
            h('h1',{className:'library-conversion-title'},'ერთი ნაბიჯი',h('em',null,'სიბნელისკენ')),
            h('p',{className:'library-conversion-subtitle'},'ლევანის ისტორია — ერთი გადაწყვეტილება, რომელიც ყველაფერს ცვლის. ბრძოლა სიმართლისთვის, როდესაც სამართლიანობა გამოცდის წინაშე დგას.'),
            h('strong',{className:'team4-book-price'},'15.00 ₾'),
            h('div',{className:'team4-card-actions'},
              h('button',{type:'button',className:'library-conversion-cta',disabled:!darknessAvailable,onClick:()=>beginPurchase(catalog.find(x=>x.id==='one-step-toward-darkness'))},!darknessAvailable?'მალე გაყიდვაში':user&&hasAccess('one-step-toward-darkness')?'წაკითხვა':'შეიძინე ახლა'),
              h('button',{type:'button',className:'team4-preview',onClick:()=>setSampleItemId('one-step-toward-darkness')},'წაიკითხე უფასოდ')
            ),
            h('p',{className:'library-conversion-note'},'ციფრული წიგნი · 295 გვერდი · ლაშა ხურციძე')
          ),
          h('div',{className:'library-conversion-cover-wrap'},h('img',{className:'library-conversion-cover',src:'/assets/darkness-cover.webp',alt:'ერთი ნაბიჯი სიბნელისკენ'}))
        )
      )
      ),
      user
        ? h(
            React.Fragment,
            null,

            h(
              'div',
              { className: 'library-userbar' },
              h('span', null, user.email),
              h(
                'button',
                {
                  type: 'button',
                  onClick: logout,
                },
                'ელფოსტის შეცვლა'
              )
            ),

            isLoading &&
              h(
                'p',
                { className: 'library-loading' },
                'იტვირთება...'
              ),

selectedBookHasAccess
  ? h(
      React.Fragment,
      null,
      h(
        'button',
        {
          type: 'button',
          className: 'library-action',
          onClick: () => setSelectedItemId(''),
        },
        '← ყველა წიგნი'
      ),
      h(selectedItem.privateReader ? PrivateReader : ProtectedReader, {
        key:selectedItem.id,
        user,
        item: selectedItem,
      })
    )
              : h(
                  'section',
                  { className: 'library-cabinet-shell' },

                  h(
                    'div',
                    { className: 'library-books-panel' },

                    catalog.filter((item) => !['i-am-the-answer','why-others-get-rich','one-step-toward-darkness'].includes(item.id)).map((item) => {
                      const itemHasAccess =
                        item.type === 'book' &&
                        hasAccess(item.id);

                      return h(
                        'article',
                        {
                          key: item.id,
                          className: 'library-book-card',
                        },

                        h('img', {
                          src: item.cover,
                          alt: item.title,
                          className: 'library-book-cover',
                          loading: 'lazy',
                        }),

                        h(
                          'div',
                          null,
                          h('h2', null, item.title),
                          h('p', { className: 'library-card-benefit' }, getBookBenefit(item)),
 item.type==='bundle' && h('div',{className:'team4-bundle-saving'},bundleSavings>0 && h('del',null,`${bundleRegular.toFixed(2)} ₾`),bundleSavings>0 && h('span',null,`დაზოგე ${bundleSavings.toFixed(2)} ₾`)),
                          item.type !== 'book' &&
                            h(
                              'strong',
                              null,
                              `${item.price.toFixed(2)} ლარი`
                            )
                        ),

                        itemHasAccess
                          ? h(
                              'button',
                              {
                                type: 'button',
                                className:
                                  'library-action library-action-primary',
                                onClick: () =>
                                  setSelectedItemId(item.id),
                              },
                              'წაკითხვა'
                            )
                          : item.type === 'book'
                            ? h(
                                'div',
                                { className: 'library-card-actions' },
                                h('button', { type: 'button', className: 'library-action library-action-preview', onClick: () => setSampleItemId(item.id) }, 'წაიკითხე 2 გვერდი უფასოდ'),
                                h('button', { type: 'button', className: 'library-action library-action-primary', onClick: () => beginPurchase(item) }, `შეიძინე — ${item.price.toFixed(2)} ₾`)
                              )
                            : h(
  'button',
  {
    type: 'button',
    className:
      selectedItemId === item.id
        ? 'library-action library-action-primary'
        : 'library-action',
    onClick: () => {
  beginPurchase(item);

  setTimeout(() => {
    const panel = document.querySelector('.library-order-panel');

    if (panel) {
      panel.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, 150);
},
  },
  getPurchaseLabel(item)
)
                      );
                    }),

                    orders.length
                      ? h(
                          'div',
                          { className: 'library-order-list' },
                          orders.map((order) =>
                            h(
                              'div',
                              { key: order.paymentCode },
                              h('p',null,`${order.itemTitle} — ${order.paymentCode} / ${order.status} / ${Number(order.amount).toFixed(2)} ₾`)
                            )
                          )
                        )
                      : h(
                          'p',
                          { className: 'library-muted' },
                          'ჯერ შეკვეთა არ გაქვს.'
                        )
                  ),

                  selectedItem && !isLoading && !selectedBookHasAccess &&
                    h(OrderPanel, {key:selectedItem.id,user,
                      orders,
                      item: selectedItem,
                      onChanged: () =>
                        setRefreshKey((value) => value + 1),
                    })
                )
          )
        : h(
    React.Fragment,
    null,

    h(
      'section',
      { className: 'library-cabinet-shell' },

      h(
        'div',
        { className: 'library-books-panel' },

        catalog.filter((item) => !['i-am-the-answer','why-others-get-rich','one-step-toward-darkness'].includes(item.id)).map((item) =>
          h(
            'article',
            {
              key: item.id,
              className: 'library-book-card',
            },

            h('img',{src:item.cover,alt:item.type==='bundle'?'ორივე წიგნი ერთად — 70 ლარი':item.title,className:'library-book-cover',loading:'lazy'}),

            h(
              'div',
              null,
              h('h2', null, item.title),
              h('p', { className: 'library-card-benefit' }, getBookBenefit(item)),
 item.type==='bundle' && h('div',{className:'team4-bundle-saving'},bundleSavings>0 && h('del',null,`${bundleRegular.toFixed(2)} ₾`),bundleSavings>0 && h('span',null,`დაზოგე ${bundleSavings.toFixed(2)} ₾`)),
              item.type !== 'book' &&
                h(
                  'strong',
                  null,
                  `${item.price.toFixed(2)} ლარი`
                )
            ),

            item.type === 'book'
              ? h(
                  'div',
                  { className: 'library-card-actions' },
                  h('button', { type: 'button', className: 'library-action library-action-preview', onClick: () => setSampleItemId(item.id) }, 'წაიკითხე 2 გვერდი უფასოდ'),
                  h('button', { type: 'button', className: 'library-action library-action-primary', onClick: () => beginPurchase(item) }, `შეიძინე — ${item.price.toFixed(2)} ₾`)
                )
              : h(
                  'button',
                  {
                    type: 'button',
                    className:
                      selectedItemId === item.id
                        ? 'library-action library-action-primary'
                        : 'library-action',
                    onClick: () => beginPurchase(item),
                  },
                  getPurchaseLabel(item)
                )
          )
        )
      )
    ),

    h('div',{className:'team4-existing-access'},h('span',null,'უკვე შეძენილი გაქვს წიგნი?'),h('button',{type:'button',className:'team4-preview',onClick:()=>{setSelectedItemId('');setShowLogin(true);setTimeout(()=>document.querySelector('.library-login-panel')?.scrollIntoView({behavior:'smooth'}),180);}},'ჩემი წიგნების ნახვა')),
     showLogin && h(LibraryLogin, {key:selectedItem?.id||'login',item:selectedItem,
        onLogin: (loggedUser) => {
          setUser(loggedUser);
          setShowLogin(false);

          setTimeout(() => {
            const orderPanel =
              document.querySelector(
                '.library-order-panel'
              );

            if (orderPanel) {
              orderPanel.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            }
          }, 250);
        },
      })
  )
    ),
    sampleItem &&
      h(SampleReader, {
        item: sampleItem,
        purchaseAvailable:!sampleItem.privateReader||darknessAvailable,
        onClose: () => setSampleItemId(''),
        onContinue: () => beginPurchase(sampleItem),
      }),
    h(Footer, { lang })
  );
}
  window.Team4ManualLibraryPage = LibraryPage;
})();
