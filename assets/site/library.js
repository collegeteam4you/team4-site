(function () {
  const STORAGE_KEYS = {
    user: 'team4LibraryUser',
    devices: 'team4LibraryDevices',
  };

  const bookContent = window.Team4BookContent || {};

  const hasCoachOffer =
    localStorage.getItem('team4CoachCompleted') === 'true';

  const catalog = [
    {
      id: 'i-am-the-answer',
      type: 'book',
      title: 'მე ვარ პასუხი',
      titleEng: 'I Am The Answer',
      description: 'დაცული ონლაინ წიგნი Team4-ის მყიდველებისთვის.',
      cover: '/assets/book-gallery-01.webp',
      price: 50,
      blocks: window.Team4BookContent?.blocks || [],
      body: '',
    },

    {
      id: 'why-others-get-rich',
      type: 'book',
      title:
        window.Team4WhyOthersGetRichContent?.title ||
        'რატომ მდიდრდებიან სხვები',
      titleEng: 'Why Others Get Rich',
      description:
        window.Team4WhyOthersGetRichContent?.description ||
        'დაცული ონლაინ წიგნი Team4-ის მყიდველებისთვის.',
      cover:
        window.Team4WhyOthersGetRichContent?.cover ||
        '/assets/ყდა.jpg',

      price: 50,
      originalPrice: null,
      offerCode: null,
      offerLabel: null,

      blocks:
        window.Team4WhyOthersGetRichContent?.blocks || [],
      body:
        window.Team4WhyOthersGetRichContent?.body || '',
    },

    {
      id: 'one-step-toward-darkness', type:'book', title:'ერთი ნაბიჯი სიბნელისკენ', titleEng:'One Step Toward Darkness',
      description:'დეტექტიური რომანი — არჩევანი, სამართლიანობა და ბრძოლა სიმართლისთვის.',
      cover:'/assets/darkness-cover.webp', price:15, privateReader:true,
      blocks:[{"type":"paragraph","text":"ადამიანის ცხოვრება სხვა არაფერია, თუ არა ფორტუნის ბორბალი - ხან მის ზედა წვერზე გაყენებს, ხან კი მოულოდნელად ისე გადაგატრიალებს, რომ ვეღარ მიხვდები, როგორ დაკარგე სიმშვიდე, გეგმები და მომავალი, რომელიც თითქოს უკვე მტკიცედ შენს ხელში გეგონა. ერთ წამში შეიძლება ყველაფერი შეიცვალოს  და „უზრუნველი ყოფა“, რომელიც გეგონა სამუდამოდ შენი, გადაიქცეს მტვრად, ტკივილად და სრულიად ახალ გზად, რომლის არსებობაც მანამდე არც კი გიფიქრია."},{"type":"paragraph","text":"მაგრამ მოდი, ახლა დიდ ფილოსოფიას არ შევეჭიდოთ. ცხოვრება და ფორტუნა მაინც არასოდეს გვემორჩილება ბოლომდე. მე კი მინდა მაშინვე ჩაგითრიო იმ ამბავში, რომლის შესახებაც გიამბობ. ამბავში, სადაც დრამატულობა დაძაბულობას ერწყმის, და ყოველი მომდევნო გვერდი ისე წაგიყვანს, თითქოს თავად შენ აღმოჩნდი ამ მორევში."},{"type":"paragraph","text":"ეს ამბავი დაიწყო საქართველოში, თბილისში  ქალაქში, რომელიც მაშინ თითქოს ყოველდღე ახლიდან იბადებოდა და იმავე დღეს ისევ ქრებოდა. ჩვეულებრივი ეზო, ჩვეულებრივი კორპუსი, თაბაშირისგან ჩამოშვერილი კუთხეებითა და შემოსავლელი ხის  კარებით; ჩვეულებრივი სკოლა, სადაც ზარი ზოგჯერ საერთოდ არ რეკავდა, რადგან დენიც არ იყო  და მაინც, ცხოვრება გადაბმულად უბრუნდებოდა თავის რიტმს, თითქოს არაფერიც არ ხდებოდა."},{"type":"paragraph","text":"დილა იწყებოდა სიბნელით. „უშუქობა“ - ეს სიტყვა ისე იყო შემჯდარი ენის დაფაზე, როგორც მარილი ძველი სამჟღერვაზე. სანთლების მაღალ-დაბალი ალი ბინის დერეფნებში ცეკვავდა, კედლებზე ჩრდილებს აშენებდა, და ბავშვები ამ ცეკვაში თვალებს ატრიალებდნენ - ცოტა შეშინებულები, ცოტა შეჩვეულები. სამზარეულოში, ალუმინის ქვაბში წყალი ჩუმად დუღდა „კეროსინკაზე“, ნაზად, ოდნავ ნავთის სუნით, რომელიც თითქოს დროშასავით აფრიალებდა იმ დილის სიმწარეს. გაზის ქურაზე ცივი რკინა უყურებდა ჭერს - „უგაზობა“ ისე იყო საცხოვრებელთან შერწყმული, როგორც ზამთარი ბინის სარეცხი თოკზე გაშლილ ტილოსთან."},{"type":"paragraph","text":"ქვემოთ, ეზოში, რკინის სარწყავი ონკანის წინ რიგი იდგა - წყლისთვის, ამბებისთვის, სარკაზმისთვის. მეზობლები კიბის უგვანო მოაჯირს აშველებდნენ ზურგს და თითებზე ითვლიდნენ, რამდენი საათი იყო გუშინ დენი და  რამდენი იქნება დღეს. ადამიანები აქ ერთმანეთის ხმებით თბებოდნენ - „მოგვარების“ და „მოსაწყობი საქმეების“ ხმებით. „რაღაც თუ გინდა, უნდა იცოდე ვინ უნდა იცნო“ - ეს იყო ომის შემდგომი სიმშვიდის მთავარი პრეროგატივა: კორიდორული დიპლომატია, ჯიბის კანონმდებლობა, აუდიტორიების გარეშე დაწერილი წესები."},{"type":"paragraph","text":"ქუჩები მაშინ სხვანაირად ახმაურებდნენ. ტროლეიბუსი ჭრიალით ამოდიოდა აღმართზე და შუა გზაზეც ჩერდებოდა, სანამ მძღოლი ელექტროდის კაუჭს ხელით გაუსწორებდა ხაზს. „ჟიგულები“ და „ვოლგები“ ნაცრისფერი კვამლის კუდს ტოვებდნენ, მომცრო „მარშრუტკებს“ კი ადამიანების ჩამოკიდებული სხეულები ამშვენებდნენ - ნახევარი სხეული სალონიდან, ნახევარი - გარეთ, სიბნელეში, სადაც ქარი მარტო ლოყას კი არა, გულსაც გიჩერებდა. ქუჩის ამბები „ვაგზლის“ მხარეს უფრო ხმამაღლა თრთოდა: ბაზრის სტენდებზე სოიოს ძეხვი გაცივებულ ლავაშზე, ჩინური ბატარეები, კასეტა „გრანჟით“ ან რუსული შანსონით, ცაცხვის ფოთლებში გახვეული ხილი და პატარა სასწორები, რომლებიც უფრო თვალის ჭვრეტით წონიდნენ, ვიდრე სინამდვილით."},{"type":"paragraph","text":"სახლებში ავეჯს წლები ემჩნეოდა - „სერვიზის“ კარადები, რომლებშიც შაბათ-კვირისთვის შენახული ჭიქები ელოდნენ სტუმრებს, რომლებიც შეიძლება არც მოსულიყვნენ. პარკეტზე ფიცრები ხრაჭუნებდნენ - ამ ხრაჭუნით ბავშვები სწავლობდნენ სიჩუმის მოსმენას. პივნის სუნი სადარბაზოებში მეზობლების ერთსულოვნებას ჰგავდა - ერთმა რომ დაასხა, მეორემაც „პრივიჩკისთვის“. შორს, სადღაც მეხუთე სართულზე, ბალიშზე ჩამოდებული პატარა „რადიოტუმბა“ კამკამებდა უცხო ხმებს: ევროპის ხმის ნაჭერი, ქართული გადაცემის ლაქები, ჯაზის სუსტი სიგნალი, რომელსაც მომატებული ხმაც ვერ შველოდა."},{"type":"paragraph","text":"სკოლაში ზამთარში პალტოებით ისხდნენ. დაფა ცარცის თეთრ ქვიშასავით იფრქვეოდა - მასწავლებელი მიტკალივით გადაღლილი იყო, მაგრამ მაინც ამაყი, ისევე როგორც ფანჯარასთან ჩამოკიდებული მწვანე ფარდა, რომელიც ვიღაცის გამბედაობით უცნაურკოდრილად იყო შეკერილი. გაკვეთილს ხანდახან შუაზე ჭრიდა „გრაფიკი“ - დენის და როცა სინათლე მოდიოდა, ბავშვები ოდნავ იძაბებოდნენ, მერე ქაღალდის ფურცლებზე ჟრიამული გადადიოდა - „გაწიე, გაანათე, ჩრდილი მაქვს.“ ენციკლოპედიებს ფურცლებს ყვითლად ეტყობოდათ დრო, „დნევნიკებში“ ლურჯი მელანი ყინულივით კრთოდა. ზოგიერთი ჩუმად სწავლობდა სწრაფად მოყოლას - ორი სიტყვის ამბავს ათში მოთავსებას, რადგან ყველამ იცოდა: მეტს რომ ამბობ, უფრო მეტს გეკითხებიან."},{"type":"paragraph","text":"სამართლიანობა? ის მაშინ უფრო მეტად ლეგენდის გმირი იყო, ვიდრე ყოველდღიურობის მოქალაქე. საქმეები „გაკეთდა-არ გაკეთდა“ საზღვრებზე იფანტებოდა - სადღაც კაბინეტებში, ხის მაგიდებზე, სადაც ბლანტი ჩაირი „სახელოსნოს“ ჭურჭელივით ასველებდა თანხმობის ბეჭდებს. „ფურცელს რომ ქონდეს ძალა, ხელიც უნდა დაჯდეს ზემოდან“ - ასე ამბობდნენ უფროსები და ბავშვები ჩუმად ითვისებდნენ წესს, რომელსაც სახელიც არ ჰქონდა, მაგრამ ყველამ იცოდა. პოლიციელის შავი ქუდი ხანდახან მზის ჩრდილად გამოიყურებოდა, ხანდახან კი ბნელი სახელმძღვანელოს თავფურცლად - რომელშიც ერთი აბზაცი ეწერა: „თუ გინდა, მიხვდები.“"},{"type":"paragraph","text":"ქურდული მენტალიტეტი ჰკიდებდა ქალაქს უხილავ ბადესავით: ეზოში ჩამჯდარი ბიჭები „ლაპარაკით“ წყვეტდნენ იმას, რასაც სხვაგან სასამართლო წლების განმავლობაში გაარჩევდა. სიტყვები - „პონტი“, „ბლატნოი“, „რაზბორკა“ - ბავშვების ლექსიკონშიც შეიცურებოდა, როგორც სათამაშოები, რომელთა თამაშიც არ შეიძლებოდა. ეზოს ლეიბზე გაშლილ ნაჭერზე domino-ის კამათლის წკაპუნი შორიდანაც ისმოდა; საღამოობით კი სადღაც აუცილებლად გაეყუჩებოდა მუსიკა და გადასხმული ღვინის ჭიქა კედელზე ჩრდილივით მიეშვებოდა."}], body:'',
    },
    {
      id: 'book-bundle',
      type: 'bundle',
      title: 'ორივე წიგნი ერთად',
      titleEng: 'Both Books Bundle',
      description: 'მე ვარ პასუხი + რატომ მდიდრდებიან სხვები',
      cover: '/assets/bundle.jpg?v=20261218-70',
      price: 70,
      itemIds: ['i-am-the-answer', 'why-others-get-rich'],
      blocks: [],
      body: '',
    },
  ];

  const readJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeJson = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const normalizeEmail = (value) =>
    String(value || '').trim().toLowerCase();

  const getDeviceId = () => {
    let id = localStorage.getItem('team4DeviceId');

    if (!id) {
      id = `device-${Date.now()}-${Math.random()
        .toString(16)
        .slice(2)}`;

      localStorage.setItem('team4DeviceId', id);
    }

    return id;
  };

  const registerDevice = (email) => {
    const normalizedEmail = normalizeEmail(email);
    const deviceId = getDeviceId();
    const devices = readJson(STORAGE_KEYS.devices, {});

    const userDevices = Array.isArray(devices[normalizedEmail])
      ? devices[normalizedEmail]
      : [];

    if (
      !userDevices.includes(deviceId) &&
      userDevices.length >= 2
    ) {
      return {
        ok: false,
        message:
          'ერთ მომხმარებელს მაქსიმუმ 2 მოწყობილობაზე შეუძლია შესვლა.',
      };
    }

    if (!userDevices.includes(deviceId)) {
      userDevices.push(deviceId);
      devices[normalizedEmail] = userDevices;
      writeJson(STORAGE_KEYS.devices, devices);
    }

    return {
      ok: true,
      deviceId,
      count: userDevices.length,
    };
  };

  const getUser = () =>
    readJson(STORAGE_KEYS.user, null);

  const login = ({
    firstName,
    lastName,
    name,
    email,
    phone,
  }) => {
    const normalizedEmail = normalizeEmail(email);

    const cleanFirstName = String(
      firstName || name || ''
    ).trim();

    const cleanLastName = String(
      lastName || ''
    ).trim();

    const cleanName =
      `${cleanFirstName} ${cleanLastName}`.trim() ||
      normalizedEmail;

    if (
      !normalizedEmail ||
      !normalizedEmail.includes('@')
    ) {
      return {
        ok: false,
        message: 'შეიყვანე სწორი ელფოსტა.',
      };
    }

    const deviceResult =
      registerDevice(normalizedEmail);

    if (!deviceResult.ok) {
      return deviceResult;
    }

    const user = {
      firstName: cleanFirstName,
      lastName: cleanLastName,
      name: cleanName,
      email: normalizedEmail,
      phone: String(phone || '').trim(),
    };

    writeJson(STORAGE_KEYS.user, user);

    return {
      ok: true,
      user,
    };
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.user);
  };

  const requestJson = async (
    path,
    options = {}
  ) => {
    const response = await fetch(path, {
      credentials: 'same-origin',
      headers: options.body
        ? {
            'Content-Type': 'application/json',
          }
        : undefined,
      ...options,
      body: options.body
        ? JSON.stringify(options.body)
        : undefined,
    });

    const data = await response
      .json()
      .catch(() => ({}));

    if (
      !response.ok ||
      data.ok === false
    ) {
      throw new Error(
        data.message ||
          `Request failed with status ${response.status}`
      );
    }

    return data;
  };

  const createManualOrder = async (
    payload
  ) =>
    requestJson(
      '/api/manual-payment/orders',
      {
        method: 'POST',
        body: payload,
      }
    );

  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () =>
        resolve(reader.result);

      reader.onerror = () =>
        reject(
          new Error(
            'ქვითრის ფაილი ვერ ჩაიტვირთა.'
          )
        );

      reader.readAsDataURL(file);
    });

  const uploadReceipt = async (
    orderCode,
    file
  ) => {
    if (!file) {
      throw new Error(
        'აირჩიე ქვითრის ფაილი.'
      );
    }

    const dataUrl =
      await fileToDataUrl(file);

    return requestJson(
      '/api/manual-payment/receipt',
      {
        method: 'POST',
        body: {
          orderCode,
          receipt: {
            name: file.name,
            dataUrl,
          },
        },
      }
    );
  };

  const fetchUserOrders = async (
    email = getUser()?.email
  ) => {
    const normalizedEmail =
      normalizeEmail(email);

    if (!normalizedEmail) {
      return {
        ok: true,
        orders: [],
      };
    }

    return requestJson(
      `/api/manual-payment/status?email=${encodeURIComponent(
        normalizedEmail
      )}`
    );
  };

  const fetchEntitlements = async (
    email = getUser()?.email
  ) => {
    const normalizedEmail =
      normalizeEmail(email);

    if (!normalizedEmail) {
      return {
        ok: true,
        items: [],
      };
    }

    return requestJson(
      `/api/library/entitlements?email=${encodeURIComponent(
        normalizedEmail
      )}`
    );
  };

  const progressKey = (
    email,
    itemId
  ) =>
    `team4ReaderProgress:${normalizeEmail(
      email
    )}:${itemId}`;

  const getProgress = (
    email,
    itemId
  ) =>
    readJson(
      progressKey(email, itemId),
      {
        percent: 0,
        scrollY: 0,
      }
    );

  const setProgress = (
    email,
    itemId,
    value
  ) =>
    writeJson(
      progressKey(email, itemId),
      value
    );

  const hasAccessFromEntitlements = (
    itemId,
    entitlements = []
  ) =>
    entitlements.some(
      (entry) =>
        entry.itemId === itemId &&
        entry.status === 'Approved'
    );

  window.Team4Library = {
    catalog,
    getUser,
    login,
    logout,
    createManualOrder,
    uploadReceipt,
    fetchUserOrders,
    fetchEntitlements,
    getProgress,
    setProgress,
    hasAccessFromEntitlements,
    hasCoachOffer,

    lockedMessage:
      'ეს მასალა ხელმისაწვდომია მხოლოდ ავტორიზებული და დადასტურებული მყიდველებისთვის.',
  };
})();
