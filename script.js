/* =========================================================
   1. بيانات المكاتب وأكواد وصلاحيات الأدوار والمكاتب
========================================================= */
const UNION_ROLES_CONFIG = {
  president: {
    id: 'president',
    label: 'رئيس الاتحاد',
    code: 'PRESITFSU',
    desc: 'الصلاحيات الكاملة: نشر الأخبار، الأنشطة والفعاليات، الشفافية والإنجاز (بصورتي قبل وبعد)، تحديث إحصائيات الشكاوى، حذف المنشورات، والاطلاع على جميع الواردات.',
    permissions: ['news', 'events', 'transparency', 'complaints', 'complaints_inbox', 'projects_inbox', 'initiatives_inbox', 'manage']
  },
  students: {
    id: 'students',
    label: 'مكتب شؤون الطلبة',
    code: 'STUDSITFSU',
    desc: 'صلاحيات الشكاوى: استقبال وإدارة الشكاوى، تحديث مؤشرات الشكاوى والمنجزة، ونشر الإعلانات والتوضيحات.',
    permissions: ['news', 'complaints', 'complaints_inbox']
  },
  tech: {
    id: 'tech',
    label: 'مكتب التقنية والابتكار',
    code: 'TECHITFSU',
    desc: 'صلاحيات المشاريع: استقبال ومراجعة مشاريع الطلبة التقنية ونشر الفعاليات والأنشطة التقنية.',
    permissions: ['events', 'projects_inbox']
  },
  activities: {
    id: 'activities',
    label: 'مكتب النشاط',
    code: 'ACTITFSU',
    desc: 'صلاحيات المبادرات والنشاطات: استقبال رسائل المبادرات ونشر الأنشطة والفعاليات الطلابية.',
    permissions: ['events', 'initiatives_inbox']
  },
  programs: {
    id: 'programs',
    label: 'مكتب البرامج والمشاريع',
    code: 'PROGITFSU',
    desc: 'متابعة البرامج والمشاريع الطلابية وتوثيق الأنشطة والفعاليات.',
    permissions: ['events']
  },
  media: {
    id: 'media',
    label: 'مكتب الإعلام',
    code: 'MEDITFSU',
    desc: 'نشر الأخبار الرسمية والإعلانات وتغطية الأنشطة والفعاليات.',
    permissions: ['news', 'events']
  },
  membership: {
    id: 'membership',
    label: 'مكتب العضوية',
    code: 'MEMITFSU',
    desc: 'تنظيم شؤون العضوية والاطلاع على مستجدات الاتحاد.',
    permissions: ['news']
  },
  pr: {
    id: 'pr',
    label: 'مكتب العلاقات العامة',
    code: 'PRITFSU',
    desc: 'نشر الإعلانات والتنسيق والفعاليات المشتركة.',
    permissions: ['news', 'events']
  },
  admin: {
    id: 'admin',
    label: 'مكتب الشؤون الإدارية',
    code: 'ADMITFSU',
    desc: 'متابعة الإعلانات والوثائق الإدارية.',
    permissions: ['news']
  }
};

const OFFICES_DATA = [
  {
    id: 'membership',
    title: 'مكتب العضوية',
    en: 'MEMBERSHIP OFFICE',
    icon: 'fa-solid fa-id-card-clip',
    shortDesc: 'تنظيم عضوية الاتحاد ومتابعة ما يتصل بها من خدمات وإجراءات.',
    fullDesc: 'تنظيم شؤون أعضاء الاتحاد، متابعة مشاركتهم، والعمل على تطوير بيئة العمل الداخلي ليكون الاتحاد صوت الكلية والجامعة.',
    leaderRole: 'المديرة',
    leaderName: 'غزل محفوظ عبد الجبار',
    members: [],
    tasks: [
      { title: 'تنظيم شؤون أعضاء الاتحاد وبياناتهم' },
      { title: 'متابعة الحضور والالتزام والمشاركة' },
      { title: 'استقبال طلبات الانضمام وفرز الأعضاء' },
      { title: 'متابعة احتياجات الأعضاء وتوزيعهم وفق الكفاءة والقدرات' },
      { title: 'المساهمة في تقييم الأداء وتطوير بيئة العمل الداخلي' }
    ]
  },
  {
    id: 'media',
    title: 'مكتب الإعلام',
    en: 'MEDIA OFFICE',
    icon: 'fa-solid fa-bullhorn',
    shortDesc: 'التغطية الإعلامية ونشر أخبار الاتحاد وأنشطته وإعلاناته.',
    fullDesc: 'التغطية الإعلامية ونشر أخبار الاتحاد وأنشطته وإعلاناته وإبراز صوت الكلية والجامعة.',
    leaderRole: 'المدير',
    leaderName: 'احميد محمد سعيد',
    members: ['محمد عمر ضو', 'تقوى بوشناف عمر', 'سالم عبد الجواد محمد'],
    tasks: [
      { title: 'التغطية الإعلامية الفعالة' },
      { title: 'إعداد التصاميم والمنشورات والتقارير' },
      { title: 'توثيق أعمال الاتحاد وأبرز أنشطته' }
    ]
  },
  {
    id: 'students',
    title: 'مكتب شؤون الطلبة',
    en: 'STUDENT AFFAIRS OFFICE',
    icon: 'fa-solid fa-graduation-cap',
    shortDesc: 'متابعة شؤون الطلبة واستقبال ما يتعلق باحتياجاتهم وملاحظاتهم.',
    fullDesc: 'نعمل على متابعة شؤون الطلبة والاستماع إلى احتياجاتهم، والمساهمة في إيجاد الحلول المناسبة لمشكلاتهم الأكاديمية والخدمية.',
    leaderRole: 'المدير',
    leaderName: 'محمد امحمد ابوغالية',
    femaleLeaderRole: 'مديرة شؤون الطالبات',
    femaleLeaderName: 'رغد عبد السلام الصكلول',
    members: ['محمد معتوق الديغة'],
    tasks: [
      {
        title: 'استقبال المشكلات والاستفسارات',
        sub: 'استقبال مشكلات واستفسارات الطلاب والاستماع إلى احتياجاتهم والعمل على توجيهها للجهات المختصة.'
      },
      {
        title: 'متابعة القضايا الأكاديمية والخدمية',
        sub: 'متابعة القضايا التي تواجه الطلبة والمساهمة في الوصول إلى حلول مناسبة بالتنسيق مع الجهات المعنية.'
      },
      {
        title: 'التواصل مع الأقسام والإدارات',
        sub: 'التواصل مع الأقسام العلمية والإدارات المختصة لمتابعة شؤون الطلبة واحتياجاتهم.'
      },
      {
        title: 'نقل مطالب الطلاب ومتابعتها',
        sub: 'تمثيل مطالب الطلبة والعمل على إيصالها ومتابعتها مع الجهات المسؤولة.'
      }
    ],
    extraSection: 'students-contact'
  },
  {
    id: 'tech',
    title: 'مكتب التقنية والابتكار',
    en: 'TECHNOLOGY & INNOVATION OFFICE',
    icon: 'fa-solid fa-microchip',
    shortDesc: 'دعم الأفكار التقنية والمبادرات والأنشطة المرتبطة بالابتكار.',
    fullDesc: 'نعمل على تطوير الحلول والمنصات الرقمية للاتحاد، وإدارة المشاريع التقنية، وتقديم المبادرات والبرامج التقنية، ودعم التحول الرقمي وتوظيف التكنولوجيا في خدمة الطلبة.',
    leaderRole: 'المدير',
    leaderName: 'سالم خالد فتح الله',
    members: ['غفران عمر محمد', 'فرح سالم الحُسين'],
    tasks: [
      { title: 'تطوير الحلول والمنصات الرقمية للاتحاد' },
      { title: 'إدارة المشاريع التقنية' },
      { title: 'تقديم المبادرات والبرامج التقنية' },
      { title: 'دعم التحول الرقمي وتوظيف التكنولوجيا في خدمة الطلبة' }
    ],
    extraSection: 'tech-projects'
  },
  {
    id: 'activities',
    title: 'مكتب النشاط',
    en: 'ACTIVITIES OFFICE',
    icon: 'fa-solid fa-trophy',
    shortDesc: 'تنظيم الأنشطة والفعاليات الطلابية وتشجيع المواهب والمبادرات.',
    fullDesc: 'نعمل على تنظيم الأنشطة والفعاليات الطلابية، وتشجيع المواهب والمبادرات التي تثري الحياة الجامعية وتمنح الطلبة فرصة للمشاركة والإبداع.',
    leaderRole: 'المدير',
    leaderName: 'محمد سليمان خليفة',
    members: [
      'هناء بشير القماطي',
      'هند اذياب عمران',
      'سليمان حسن محمد',
      'علي احمد محمد',
      'طارق الفيتوري اطبيقه'
    ],
    tasks: [
      { title: 'الأنشطة الطلابية', sub: 'تنظيم الأنشطة الرياضية والثقافية والترفيهية.' },
      { title: 'البطولات والمسابقات', sub: 'الإشراف على البطولات والمسابقات الطلابية.' },
      { title: 'البرامج والفعاليات', sub: 'إعداد البرامج والفعاليات الطلابية.' },
      { title: 'اللجان المنظمة', sub: 'متابعة اللجان المنظمة للأنشطة والفعاليات.' }
    ],
    extraSection: 'activities-initiative'
  },
  {
    id: 'pr',
    title: 'مكتب العلاقات العامة',
    en: 'PUBLIC RELATIONS OFFICE',
    icon: 'fa-solid fa-handshake-simple',
    shortDesc: 'تنظيم التواصل وبناء العلاقات والتنسيق مع الجهات المختلفة.',
    fullDesc: 'يعمل مكتب العلاقات العامة على تعزيز حضور الاتحاد وبناء جسور التواصل والتعاون مع المؤسسات والجهات المختلفة، بما يخدم الطلبة ويدعم أهداف الاتحاد.',
    leaderRole: 'المدير',
    leaderName: null,
    members: [],
    tasks: [
      { title: 'بناء العلاقات', sub: 'بناء علاقات مع المؤسسات والجهات المختلفة.' },
      { title: 'التنسيق الطلابي', sub: 'التنسيق مع الاتحادات والفرق الطلابية.' },
      { title: 'الرعايات والشراكات', sub: 'متابعة الرعايات والشراكات.' },
      { title: 'التواصل الخارجي', sub: 'تمثيل الاتحاد في التواصل الخارجي بالتنسيق مع الإدارة.' }
    ]
  },
  {
    id: 'admin',
    title: 'مكتب الشؤون الإدارية',
    en: 'ADMINISTRATIVE AFFAIRS OFFICE',
    icon: 'fa-solid fa-folder-tree',
    shortDesc: 'متابعة الأعمال الإدارية وتنظيم المراسلات والملفات ذات الصلة.',
    fullDesc: 'يتولى مكتب الشؤون الإدارية تنظيم الأعمال والوثائق الإدارية، ومتابعة المراسلات والقرارات بما يضمن حفظ المعلومات وسهولة الرجوع إليها.',
    leaderRole: 'المدير',
    leaderName: 'غيث فتحي زغمور',
    members: [],
    tasks: [
      { title: 'تنظيم الوثائق والمراسلات الإدارية' },
      { title: 'حفظ وأرشفة قرارات ومحاضر الاتحاد' }
    ]
  },
  {
    id: 'programs',
    title: 'مكتب البرامج والمشاريع',
    en: 'PROGRAMS & PROJECTS OFFICE',
    icon: 'fa-solid fa-diagram-project',
    shortDesc: 'إعداد وتنفيذ البرامج والمشاريع الطلابية المستمرة وتحويل الأفكار إلى واقع.',
    fullDesc: 'اتحاد طلبة كلية تقنية المعلومات – جامعة سرت: تحويل أفكار الطلبة إلى برامج ومشاريع واقعية، تترك أثرًا ملموسًا داخل الكلية وخارجها.',
    leaderRole: 'المدير',
    leaderName: 'محمد نجيب عبد المطلب',
    members: ['فرج جمال جبريل'],
    tasks: [
      { title: 'إعداد واقتراح البرامج والمشاريع الطلابية التي تخدم طلبة الكلية.' },
      { title: 'استقبال أفكار ومبادرات الطلبة والعمل على تطويرها وتحويلها إلى مشاريع قابلة للتنفيذ.' },
      { title: 'إعداد خطط تنفيذية واضحة لكل مشروع، تشمل الأهداف والمدة والاحتياجات.' },
      { title: 'الإشراف على تنفيذ المشاريع والبرامج ومتابعة مراحل إنجازها.' },
      { title: 'إطلاق مبادرات تعليمية وتقنية تساهم في تطوير مهارات الطلبة.' },
      { title: 'التنسيق مع مكاتب الاتحاد المختلفة لتنفيذ البرامج والمشاريع المشتركة.' },
      { title: 'البحث عن فرص التعاون والشراكة مع الجهات والمؤسسات الداعمة للمشاريع الطلابية.' },
      { title: 'تقييم نتائج المشاريع وتوثيق الإنجازات والاستفادة من التجارب السابقة.' },
      { title: 'العمل على استمرارية المشاريع الناجحة وتطويرها.' }
    ],
    mainGoal: 'تحويل أفكار الطلبة إلى برامج ومشاريع واقعية، تترك أثرًا ملموسًا داخل الكلية وخارجها.',
    note: 'المكتب لا يقتصر على تنظيم الفعاليات، بل يهتم ببناء مشاريع مستمرة لها أهداف ونتائج واضحة.'
  }
];

const FEMALE_AFFAIRS_LEADER = 'رغد عبد السلام الصكلول';

let currentFilterType = 'all';
let selectedTransparencyIndex = 0;

/* مخزن الصور المتعددة لكل نموذج نشر */
const stagedMultiImages = {
  'news-images': [],
  'event-images': []
};

function getPublishedPosts() {
  return JSON.parse(localStorage.getItem('itfsu_union_posts') || '[]');
}

function savePublishedPosts(posts) {
  localStorage.setItem('itfsu_union_posts', JSON.stringify(posts));
}

function getStudentSubmissions() {
  return JSON.parse(localStorage.getItem('itfsu_student_submissions') || '[]');
}

function addStudentSubmission(entry) {
  const list = getStudentSubmissions();
  list.unshift({
    id: 'sub_' + Date.now(),
    createdAt: new Date().toLocaleDateString('ar-LY'),
    ...entry
  });
  localStorage.setItem('itfsu_student_submissions', JSON.stringify(list));
  renderStudentSubmissionsFeed();
}

function getComplaintsStats() {
  return JSON.parse(localStorage.getItem('itfsu_complaints_stats') || '{"total":null,"resolved":null}');
}

function saveComplaintsStats(total, resolved) {
  localStorage.setItem('itfsu_complaints_stats', JSON.stringify({ total, resolved }));
}

function updateComplaintsKpiUI() {
  const stats = getComplaintsStats();
  const totalEl = document.getElementById('kpi-total-complaints');
  const rateEl = document.getElementById('kpi-resolved-rate');
  if (!totalEl || !rateEl) return;

  if (stats.total === null || stats.total === '' || Number(stats.total) <= 0) {
    totalEl.textContent = stats.total !== null && stats.total !== '' ? String(stats.total) : '—';
    rateEl.textContent = stats.total === 0 ? '0%' : '—';
    return;
  }

  const totalNum = Number(stats.total);
  const resolvedNum = Math.min(Math.max(Number(stats.resolved || 0), 0), totalNum);
  const pct = Math.round((resolvedNum / totalNum) * 100);

  totalEl.textContent = String(totalNum);
  rateEl.textContent = `${pct}%`;
}

function getTransparencyItems() {
  return getPublishedPosts()
    .filter(p => p.section === 'transparency')
    .map(p => {
      const badgeMap = {
        'قيد التنفيذ': { cls: 'blue', step: 3 },
        'قيد المراجعة': { cls: 'gold', step: 2 },
        'جديد': { cls: 'gray', step: 1 },
        'منجز': { cls: 'green', step: 4 }
      };
      const meta = badgeMap[p.status] || { cls: 'blue', step: 3 };
      return {
        id: p.id,
        title: p.title,
        status: p.status || 'قيد التنفيذ',
        badgeClass: meta.cls,
        step: meta.step,
        desc: p.content,
        beforeImage: p.beforeImage || null,
        afterImage: p.afterImage || null,
        images: Array.isArray(p.images) ? p.images : [],
        createdAt: p.createdAt || ''
      };
    });
}

function getActiveUnionSession() {
  return JSON.parse(localStorage.getItem('itfsu_union_session') || 'null');
}

function hasPermission(perm) {
  const session = getActiveUnionSession();
  if (!session || !session.roleId) return false;
  const roleCfg = UNION_ROLES_CONFIG[session.roleId];
  if (!roleCfg) return false;
  return roleCfg.permissions.includes(perm);
}

/* =========================================================
   2. تحميل البيانات المشتركة للجميع (union-data.json) + التهيئة
========================================================= */
async function loadSharedUnionPosts() {
  try {
    const res = await fetch('./union-data.json', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();

    if (data && data.complaintsStats) {
      const currentStats = getComplaintsStats();
      if (currentStats.total === null && data.complaintsStats.total !== undefined) {
        saveComplaintsStats(data.complaintsStats.total, data.complaintsStats.resolved || 0);
        updateComplaintsKpiUI();
      }
    }

    const sharedPosts = Array.isArray(data.posts) ? data.posts : [];
    if (!sharedPosts.length) return;

    const currentPosts = getPublishedPosts();
    const existingIds = new Set(currentPosts.map(p => p.id));
    const merged = [...currentPosts];

    sharedPosts.forEach(sp => {
      if (sp && sp.id && !existingIds.has(sp.id)) {
        merged.push(sp);
      }
    });

    savePublishedPosts(merged);
    renderNewsAndEvents();
    renderTransparencyList(0);
    if (hasPermission('manage')) renderUnionManagerList();
  } catch (err) {
    console.warn('تعذر تحميل ملف البيانات المشترك union-data.json:', err);
  }
}

function initAutoExpandTextareas() {
  document.querySelectorAll('.auto-expand-textarea').forEach(ta => {
    const resize = () => {
      ta.style.height = 'auto';
      ta.style.height = Math.max(ta.scrollHeight, 76) + 'px';
    };
    ta.addEventListener('input', resize);
    resize();
  });
}

function readSingleFileAsDataUrl(file) {
  return new Promise((resolve) => {
    if (!file) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

function ensureMultiImagePreviewContainer(inputId) {
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return null;
  inputEl.setAttribute('multiple', 'multiple');
  inputEl.setAttribute('accept', 'image/*');

  const groupEl = inputEl.closest('.input-group') || inputEl.parentElement;
  let strip = groupEl.querySelector(`.multi-preview-strip[data-for="${inputId}"]`);
  if (!strip) {
    strip = document.createElement('div');
    strip.className = 'multi-preview-strip';
    strip.setAttribute('data-for', inputId);
    groupEl.appendChild(strip);
  }
  return strip;
}

function renderMultiImagePreview(inputId) {
  const strip = ensureMultiImagePreviewContainer(inputId);
  if (!strip) return;
  const list = stagedMultiImages[inputId] || [];
  if (!list.length) {
    strip.innerHTML = '';
    return;
  }

  strip.innerHTML = list.map((src, idx) => `
    <div class="multi-preview-item">
      <img src="${src}" alt="صورة ${idx + 1}" />
      <button
        type="button"
        class="multi-preview-remove"
        title="حذف الصورة"
        onclick="removeStagedMultiImage('${inputId}', ${idx})"
      >
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `).join('');
}

function removeStagedMultiImage(inputId, idx) {
  if (!Array.isArray(stagedMultiImages[inputId])) return;
  stagedMultiImages[inputId].splice(idx, 1);
  renderMultiImagePreview(inputId);
}

function clearStagedMultiImages(inputId) {
  stagedMultiImages[inputId] = [];
  renderMultiImagePreview(inputId);
}

function initMultiImageInputs() {
  ['news-images', 'event-images'].forEach(inputId => {
    const inputEl = document.getElementById(inputId);
    if (!inputEl) return;
    ensureMultiImagePreviewContainer(inputId);

    inputEl.addEventListener('change', async () => {
      const files = inputEl.files ? Array.from(inputEl.files) : [];
      if (!files.length) return;
      const newDataUrls = (await Promise.all(files.map(readSingleFileAsDataUrl))).filter(Boolean);
      stagedMultiImages[inputId] = [...(stagedMultiImages[inputId] || []), ...newDataUrls];
      inputEl.value = '';
      renderMultiImagePreview(inputId);
      showToast(`تمت إضافة ${newDataUrls.length} صورة`);
    });
  });

  ['trans-image-before', 'trans-image-after'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('accept', 'image/*');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  init3DBackground();
  initAutoExpandTextareas();
  initMultiImageInputs();
  renderOfficesGrid();
  renderNewsAndEvents();
  updateComplaintsKpiUI();
  renderTransparencyList(0);
  renderUnionManagerList();
  renderStudentSubmissionsFeed();
  applyUnionPermissionsUI();
  init3DTiltCards();
  initMobileAndDesktop3DPress();
  loadSharedUnionPosts();
  runOpeningSplash();
});

function runOpeningSplash() {
  const splash = document.getElementById('splash-transition');
  const splashBox = document.getElementById('splash-logo-box');
  const appShell = document.getElementById('app-shell');

  setTimeout(() => {
    splashBox.classList.add('climb-up');
    appShell.classList.remove('hidden');
  }, 1150);

  setTimeout(() => {
    splash.classList.add('fade-out');
  }, 1450);

  setTimeout(() => {
    splash.classList.add('hidden');
    initAutoExpandTextareas();
  }, 2050);
}

/* =========================================================
   3. الإعدادات ودخول أعضاء الاتحاد حسب المكتب والصلاحيات
========================================================= */
function selectUnionMembership(isMember) {
  const loginCard = document.getElementById('union-office-login-card');
  const yesBtn = document.getElementById('btn-is-union-yes');
  const noBtn = document.getElementById('btn-is-union-no');

  if (isMember) {
    loginCard.classList.remove('hidden');
    yesBtn.classList.replace('btn-outline-3d', 'btn-gold-3d');
    noBtn.classList.replace('btn-gold-3d', 'btn-outline-3d');
    loginCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    loginCard.classList.add('hidden');
    yesBtn.classList.replace('btn-gold-3d', 'btn-outline-3d');
    noBtn.classList.replace('btn-outline-3d', 'btn-gold-3d');
  }
}

function togglePassword(inputId, iconId) {
  const pwd = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (pwd.type === 'password') {
    pwd.type = 'text';
    icon.className = 'fa-regular fa-eye-slash';
  } else {
    pwd.type = 'password';
    icon.className = 'fa-regular fa-eye';
  }
}

function handleUnionLogin(e) {
  e.preventDefault();
  const memberName = document.getElementById('union-member-name').value.trim();
  const regNumber = document.getElementById('union-reg-number').value.trim();
  const roleId = document.getElementById('union-office-select').value;
  const code = document.getElementById('union-secret-code').value.trim().toUpperCase();

  const roleCfg = UNION_ROLES_CONFIG[roleId];
  if (!roleCfg) {
    showToast('يرجى اختيار المكتب أو الدور');
    return;
  }

  if (code !== roleCfg.code) {
    showToast(`الكود المدخل غير صحيح لصلاحية: ${roleCfg.label}`);
    return;
  }

  const session = {
    memberName,
    regNumber,
    roleId,
    roleLabel: roleCfg.label
  };

  localStorage.setItem('itfsu_union_session', JSON.stringify(session));
  document.getElementById('union-login-form').reset();
  document.getElementById('union-office-login-card').classList.add('hidden');
  applyUnionPermissionsUI();
  showToast(`تم تفعيل صلاحيات ${roleCfg.label}`);
  navigateTo('union-dashboard');
}

function logoutUnionRole() {
  localStorage.removeItem('itfsu_union_session');
  applyUnionPermissionsUI();
  showToast('تم إلغاء صلاحية المكتب والعودة للوضع العام');
  navigateTo('settings');
}

function applyUnionPermissionsUI() {
  const session = getActiveUnionSession();
  const isUnion = Boolean(session && UNION_ROLES_CONFIG[session.roleId]);
  const roleCfg = isUnion ? UNION_ROLES_CONFIG[session.roleId] : null;

  document.getElementById('union-panel-nav-link').classList.toggle('hidden', !isUnion);
  const homeBtn = document.getElementById('home-union-studio-btn');
  if (homeBtn) homeBtn.classList.toggle('hidden', !isUnion);

  const rolePill = document.getElementById('role-pill-label');
  if (rolePill) {
    rolePill.textContent = isUnion
      ? `${roleCfg.label} · ${session.memberName}`
      : 'منصة مفتوحة لطلبة الكلية والجامعة';
  }

  const badgeBox = document.getElementById('active-union-badge-box');
  const badgeText = document.getElementById('active-union-role-text');
  if (badgeBox && badgeText) {
    badgeBox.classList.toggle('hidden', !isUnion);
    if (isUnion) {
      badgeText.textContent = `${roleCfg.label} (${session.memberName})`;
    }
  }

  const dashPill = document.getElementById('dashboard-role-pill');
  const dashDesc = document.getElementById('dashboard-role-desc');
  if (dashPill && dashDesc && roleCfg) {
    dashPill.textContent = `الصلاحية النشطة: ${roleCfg.label}`;
    dashDesc.textContent = roleCfg.desc;
  }

  const toggleCard = (id, perm) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', !hasPermission(perm));
  };

  toggleCard('studio-card-news', 'news');
  toggleCard('studio-card-events', 'events');
  toggleCard('studio-card-transparency', 'transparency');
  toggleCard('studio-card-complaints', 'complaints');
  toggleCard('studio-manager-section', 'manage');

  const canSeeComplaintsInbox = hasPermission('complaints_inbox');
  const canSeeProjectsInbox = hasPermission('projects_inbox');
  const canSeeInitiativesInbox = hasPermission('initiatives_inbox');
  const submissionsCard = document.getElementById('studio-card-submissions');
  const submissionsTitle = document.getElementById('submissions-box-title');

  const hasAnyInbox = canSeeComplaintsInbox || canSeeProjectsInbox || canSeeInitiativesInbox;
  if (submissionsCard) {
    submissionsCard.classList.toggle('hidden', !hasAnyInbox);
    if (submissionsTitle) {
      if (canSeeComplaintsInbox && canSeeProjectsInbox && canSeeInitiativesInbox) {
        submissionsTitle.textContent = 'جميع الواردات (الشكاوى والمشاريع والمبادرات)';
      } else if (canSeeComplaintsInbox) {
        submissionsTitle.textContent = 'الشكاوى الواردة لمكتب شؤون الطلبة';
      } else if (canSeeProjectsInbox) {
        submissionsTitle.textContent = 'المشاريع الواردة لمكتب التقنية والابتكار';
      } else if (canSeeInitiativesInbox) {
        submissionsTitle.textContent = 'رسائل المبادرات الواردة لمكتب النشاط';
      }
    }
    if (hasAnyInbox) {
      renderStudentSubmissionsFeed();
    }
  }

  if (hasPermission('manage')) {
    renderUnionManagerList();
  }
}

/* =========================================================
   4. نشر وحفظ وإدارة المحتوى حسب الصلاحيات
========================================================= */
async function handleSectionPublish(e, studioType) {
  e.preventDefault();
  const requiredPerm =
    studioType === 'news-studio' ? 'news' :
    studioType === 'events-studio' ? 'events' : 'transparency';

  if (!hasPermission(requiredPerm)) {
    showToast(
      studioType === 'transparency-studio'
        ? 'نشر الشفافية والإنجاز متاح لصلاحية رئيس الاتحاد فقط'
        : 'ليس لديك صلاحية النشر في هذا القسم'
    );
    return;
  }

  let section = 'news';
  let title = '';
  let eventDate = '';
  let eventPlace = '';
  let status = 'قيد التنفيذ';
  let content = '';
  let images = [];
  let beforeImage = null;
  let afterImage = null;
  let toastMsg = 'تم حفظ ونشر المحتوى بنجاح!';

  if (studioType === 'news-studio') {
    section = document.getElementById('news-sub-type').value;
    title = document.getElementById('news-title').value.trim();
    content = document.getElementById('news-content').value.trim();
    images = [...(stagedMultiImages['news-images'] || [])];
    clearStagedMultiImages('news-images');
    toastMsg = 'تم حفظ ونشر الخبر/الإعلان بنجاح!';
  } else if (studioType === 'events-studio') {
    section = 'events';
    title = document.getElementById('event-title').value.trim();
    eventDate = document.getElementById('event-date').value.trim();
    eventPlace = document.getElementById('event-place').value.trim();
    content = document.getElementById('event-content').value.trim();
    images = [...(stagedMultiImages['event-images'] || [])];
    clearStagedMultiImages('event-images');
    toastMsg = 'تم حفظ ونشر النشاط/الفعالية بنجاح!';
  } else if (studioType === 'transparency-studio') {
    section = 'transparency';
    title = document.getElementById('trans-title').value.trim();
    status = document.getElementById('trans-status').value;
    content = document.getElementById('trans-content').value.trim();
    const beforeFile = document.getElementById('trans-image-before').files[0];
    const afterFile = document.getElementById('trans-image-after').files[0];
    beforeImage = await readSingleFileAsDataUrl(beforeFile);
    afterImage = await readSingleFileAsDataUrl(afterFile);
    images = [beforeImage, afterImage].filter(Boolean);
    toastMsg = 'تم حفظ ونشر العنصر في الشفافية والإنجاز بنجاح!';
  }

  const posts = getPublishedPosts();
  posts.unshift({
    id: 'post_' + Date.now(),
    section,
    title,
    eventDate,
    eventPlace,
    status,
    content,
    images,
    beforeImage,
    afterImage,
    createdAt: new Date().toLocaleDateString('ar-LY')
  });

  savePublishedPosts(posts);
  e.target.reset();
  initAutoExpandTextareas();
  renderNewsAndEvents();
  renderTransparencyList(0);
  if (hasPermission('manage')) renderUnionManagerList();
  showToast(toastMsg);
}

function handleComplaintsStatsSubmit(e) {
  e.preventDefault();
  if (!hasPermission('complaints')) {
    showToast('هذا القسم متاح لصلاحيات الشكاوى ورئيس الاتحاد');
    return;
  }

  const totalRaw = document.getElementById('complaints-total-input').value;
  const resolvedRaw = document.getElementById('complaints-resolved-input').value;
  const totalVal = Math.max(Number(totalRaw || 0), 0);
  const resolvedVal = Math.max(Number(resolvedRaw || 0), 0);

  saveComplaintsStats(totalVal, resolvedVal);
  updateComplaintsKpiUI();
  e.target.reset();
  showToast('تم تحديث عدد الشكاوى ونسبة المنجزة في واجهة الشفافية!');
}

function deleteUnionPost(postId) {
  if (!hasPermission('manage')) {
    showToast('حذف المنشورات متاح لصلاحية رئيس الاتحاد فقط');
    return;
  }
  const posts = getPublishedPosts().filter(p => p.id !== postId);
  savePublishedPosts(posts);
  renderNewsAndEvents();
  renderTransparencyList(0);
  renderUnionManagerList();
  showToast('تم حذف المنشور');
}

function renderUnionManagerList() {
  const container = document.getElementById('union-posts-manager-list');
  if (!container || !hasPermission('manage')) return;
  const posts = getPublishedPosts();

  const sectionLabels = {
    news: 'الأخبار والإعلانات (خبر)',
    announcement: 'الأخبار والإعلانات (إعلان)',
    events: 'الأنشطة والفعاليات',
    transparency: 'الشفافية والإنجاز'
  };

  if (!posts.length) {
    container.innerHTML = `<p class="muted-text">لا توجد عناصر منشورة حالياً.</p>`;
    return;
  }

  container.innerHTML = posts.map(p => {
    const firstImg = (Array.isArray(p.images) && p.images[0]) || p.beforeImage || p.afterImage || null;
    const imgCount = Array.isArray(p.images) ? p.images.length : 0;
    return `
      <div class="task-row">
        <div class="task-row-main">
          ${firstImg
            ? `<img src="${firstImg}" alt="${p.title}" class="manager-thumb" />`
            : `<div class="task-num"><i class="fa-regular fa-file-lines"></i></div>`
          }
          <div>
            <strong>${p.title}</strong>
            <div class="published-meta">
              ${sectionLabels[p.section] || p.section} · ${p.createdAt}${imgCount > 1 ? ` · ${imgCount} صور` : ''}
            </div>
            <p class="muted-text" style="margin-top: 4px;">${p.content}</p>
          </div>
        </div>
        <button type="button" class="btn-icon-3d btn-3d-press" onclick="deleteUnionPost('${p.id}')" title="حذف المنشور">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `;
  }).join('');
}

function renderStudentSubmissionsFeed() {
  const feed = document.getElementById('student-submissions-feed');
  if (!feed) return;

  const canSeeComplaints = hasPermission('complaints_inbox');
  const canSeeProjects = hasPermission('projects_inbox');
  const canSeeInitiatives = hasPermission('initiatives_inbox');
  if (!canSeeComplaints && !canSeeProjects && !canSeeInitiatives) return;

  const all = getStudentSubmissions();
  const filtered = all.filter(item => {
    if (canSeeComplaints && item.type === 'شكوى') return true;
    if (canSeeProjects && item.type === 'مشروع تقني') return true;
    if (canSeeInitiatives && item.type === 'مبادرة') return true;
    return false;
  });

  if (!filtered.length) {
    feed.innerHTML = `<p class="muted-text">لا توجد رسائل أو طلبات واردة لهذا المكتب حالياً.</p>`;
    return;
  }

  feed.innerHTML = filtered.map(item => `
    <div class="task-row">
      <div class="task-row-main">
        <div class="task-num"><i class="fa-regular fa-folder-open"></i></div>
        <div>
          <strong>${item.type} · ${item.title}</strong>
          <div class="published-meta">${item.meta || ''} · ${item.createdAt}</div>
          <p class="muted-text" style="margin-top: 4px;">${item.details}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderGalleryHtml(images) {
  if (!Array.isArray(images) || !images.length) return '';
  return `
    <div class="published-gallery">
      ${images.map(src => `<img src="${src}" alt="صورة منشورة" class="published-post-image" />`).join('')}
    </div>
  `;
}

function renderNewsAndEvents() {
  const posts = getPublishedPosts();
  const newsBox = document.getElementById('news-container');
  const eventsBox = document.getElementById('events-container');

  const newsItems = posts.filter(p => {
    if (currentFilterType === 'all') return p.section === 'news' || p.section === 'announcement';
    return p.section === currentFilterType;
  });

  if (!newsItems.length) {
    newsBox.innerHTML = `
      <div class="empty-state-box">
        <h3>لا توجد عناصر لعرضها حالياً</h3>
        <p class="muted-text">سيتم نشر الأخبار والإعلانات هنا عند إضافتها.</p>
      </div>
    `;
  } else {
    newsBox.innerHTML = `<div class="published-cards-stack">${newsItems.map(item => `
      <div class="glass-card tilt-card">
        <div class="published-card-top">
          <span class="status-badge ${item.section === 'announcement' ? 'gold' : 'blue'}">
            ${item.section === 'announcement' ? 'إعلان رسمي' : 'خبر'}
          </span>
          <span class="published-meta">${item.createdAt}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="body-text" style="margin-top:10px;">${item.content}</p>
        ${renderGalleryHtml(item.images)}
      </div>
    `).join('')}</div>`;
  }

  const eventItems = posts.filter(p => p.section === 'events');
  if (!eventItems.length) {
    eventsBox.innerHTML = `
      <div class="empty-state-box">
        <h3>لا توجد أنشطة أو فعاليات حالياً</h3>
        <p class="muted-text">ستُنشر الأنشطة والفعاليات القادمة هنا عند إضافتها.</p>
      </div>
    `;
  } else {
    eventsBox.innerHTML = `<div class="published-cards-stack">${eventItems.map(item => {
      const dateText = item.eventDate ? `التاريخ: ${item.eventDate}` : '';
      const placeText = item.eventPlace ? `المكان: ${item.eventPlace}` : '';
      const metaParts = [dateText, placeText].filter(Boolean).join(' · ') || item.createdAt;
      return `
        <div class="glass-card tilt-card">
          <div class="published-card-top">
            <span class="status-badge gold">نشاط / فعالية</span>
            <span class="published-meta">${metaParts}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="body-text" style="margin-top:10px;">${item.content}</p>
          ${renderGalleryHtml(item.images)}
        </div>
      `;
    }).join('')}</div>`;
  }

  init3DTiltCards();
}

function filterNews(type, btn) {
  currentFilterType = type;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderNewsAndEvents();
}

/* =========================================================
   5. التنقل الموحد بين جميع الصفحات والروابط
========================================================= */
function navigateTo(pageId) {
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(link => {
    link.classList.remove('active');
    const linkPage = link.getAttribute('data-page');
    const insideDepartments = [
      'departments', 'offices', 'office-detail', 'office-members',
      'complaint-form', 'news', 'events', 'transparency'
    ].includes(pageId);

    if (linkPage === pageId || (linkPage === 'departments' && insideDepartments)) {
      link.classList.add('active');
    }
  });

  initAutoExpandTextareas();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('theme-icon');
  const current = html.getAttribute('data-theme');
  if (current === 'dark') {
    html.setAttribute('data-theme', 'light');
    icon.className = 'fa-solid fa-moon';
  } else {
    html.setAttribute('data-theme', 'dark');
    icon.className = 'fa-solid fa-sun';
  }
}

/* =========================================================
   6. توليد بطاقات المكاتب، التفاصيل، والأعضاء
========================================================= */
function renderOfficesGrid() {
  const grid = document.getElementById('offices-grid');
  grid.innerHTML = OFFICES_DATA.map(office => `
    <div class="glass-card office-card tilt-card clickable" onclick="openOfficeDetail('${office.id}')">
      <div>
        <div class="office-card-top">
          <div class="icon-box-gold"><i class="${office.icon}"></i></div>
          <span class="en-sub">${office.en}</span>
        </div>
        <h3>${office.title}</h3>
        <p class="muted-text" style="margin-top: 8px;">${office.shortDesc}</p>
      </div>
      <div class="discover-link">
        <span>اكتشف المكتب</span>
        <i class="fa-solid fa-arrow-left"></i>
      </div>
    </div>
  `).join('');
}

function openOfficeDetail(officeId) {
  const office = OFFICES_DATA.find(o => o.id === officeId);
  if (!office) return;

  const tasksHtml = office.tasks.map((task, idx) => `
    <div class="task-row">
      <div class="task-row-main">
        <div class="task-num">${idx + 1}</div>
        <div>
          <strong>${task.title}</strong>
          ${task.sub ? `<p class="muted-text" style="margin-top: 4px;">${task.sub}</p>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  const extraOfficeNotesHtml = (office.mainGoal || office.note) ? `
    <div class="office-goal-note">
      ${office.mainGoal ? `<p class="body-text"><strong>الهدف الأساسي للمكتب:</strong> ${office.mainGoal}</p>` : ''}
      ${office.note ? `<p class="muted-text" style="margin-top:8px;"><strong>ملاحظة:</strong> ${office.note}</p>` : ''}
    </div>
  ` : '';

  let extraHtml = '';

  if (office.extraSection === 'students-contact') {
    extraHtml = `
      <div style="margin-top: 24px;">
        <h3 class="mb-16">التواصل مع مكتب شؤون الطلبة</h3>
        <div class="two-col-grid">
          <div class="glass-card tilt-card">
            <h4>شؤون الطالبات</h4>
            <p class="muted-text mb-16">مساحة مخصصة للطالبات لإرسال الشكاوى والاستفسارات ومتابعة الموضوعات المتعلقة بهن.</p>
            <button type="button" class="btn-gold-3d btn-3d-press full-width" onclick="openComplaintForm('female')">
              <i class="fa-regular fa-comment-dots"></i>
              <span>التواصل مع شؤون الطالبات</span>
            </button>
          </div>
          <div class="glass-card tilt-card">
            <h4>شؤون الطلاب</h4>
            <p class="muted-text mb-16">مساحة مخصصة للطلاب لإرسال الشكاوى والاستفسارات ومتابعة الموضوعات المتعلقة بهم.</p>
            <button type="button" class="btn-gold-3d btn-3d-press full-width" onclick="openComplaintForm('male')">
              <i class="fa-regular fa-comment-dots"></i>
              <span>التواصل مع شؤون الطلاب</span>
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (office.extraSection === 'tech-projects') {
    extraHtml = `
      <div class="glass-card tilt-card" style="margin-top: 22px;">
        <h3>مشاريع الطلبة</h3>
        <p class="muted-text mb-16">هل لديك مشروع تقني أو فكرة مبتكرة؟ شارك مشروعك مع مكتب التقنية والابتكار، وسيتولى المكتب مراجعة طلبك ومتابعة حالته.</p>
        <form onsubmit="handleTechProjectSubmit(event)">
          <div class="input-group">
            <label>اسم المشروع</label>
            <div class="input-box"><input type="text" id="tech-proj-name" placeholder="أدخل اسم المشروع" required /></div>
          </div>
          <div class="input-group">
            <label>فكرة المشروع</label>
            <div class="input-box textarea-box"><textarea id="tech-proj-idea" class="auto-expand-textarea" rows="3" placeholder="أدخل فكرة المشروع" required></textarea></div>
          </div>
          <div class="input-group">
            <label>رقم الهاتف أو اسم المستخدم على تيليجرام</label>
            <div class="input-box"><input type="text" id="tech-proj-contact" placeholder="أدخل رقم الهاتف أو حساب تيليجرام" required /></div>
          </div>
          <button type="submit" class="btn-gold-3d btn-3d-press">
            <i class="fa-solid fa-paper-plane"></i>
            <span>إرسال المشروع</span>
          </button>
        </form>
        <div class="privacy-note-bar">
          بيانات المشروع خاصة، ولا تظهر للزوار أو الطلبة الآخرين. يتم الاطلاع عليها من قبل مكتب التقنية والابتكار فقط.
        </div>
      </div>
    `;
  } else if (office.extraSection === 'activities-initiative') {
    extraHtml = `
      <div class="glass-card tilt-card" style="margin-top: 22px;">
        <h3>عندك مبادرة أو نشاط يفيد الكلية والجامعة؟</h3>
        <p class="muted-text mb-16">أرسل رسالة بمبادرتك أو فكرتك النشاطية مباشرة إلى مكتب النشاط لمراجعتها وتنفيذها.</p>
        <form onsubmit="handleInitiativeSubmit(event)">
          <div class="input-group">
            <label>عنوان المبادرة أو النشاط</label>
            <div class="input-box"><input type="text" id="act-init-title" placeholder="أدخل عنوان المبادرة أو النشاط" required /></div>
          </div>
          <div class="input-group">
            <label>تفاصيل المبادرة أو النشاط</label>
            <div class="input-box textarea-box"><textarea id="act-init-details" class="auto-expand-textarea" rows="3" placeholder="أدخل تفاصيل المبادرة أو النشاط" required></textarea></div>
          </div>
          <div class="input-group">
            <label>رقم الهاتف أو اسم المستخدم على تيليجرام</label>
            <div class="input-box"><input type="text" id="act-init-contact" placeholder="أدخل رقم الهاتف أو حساب تيليجرام" required /></div>
          </div>
          <button type="submit" class="btn-gold-3d btn-3d-press">
            <i class="fa-solid fa-paper-plane"></i>
            <span>إرسال رسالة المبادرة إلى مكتب النشاط</span>
          </button>
        </form>
      </div>
    `;
  }

  document.getElementById('office-detail-container').innerHTML = `
    <div class="glass-card tilt-card mb-24">
      <div class="office-hero-box">
        <div class="icon-box-gold"><i class="${office.icon}"></i></div>
        <div>
          <h1>${office.title}</h1>
          <span class="en-sub">${office.en}</span>
          <div class="gold-underline"></div>
          <p class="body-text">${office.fullDesc}</p>
        </div>
      </div>
    </div>

    <div class="glass-card tilt-card">
      <h2>اختصاصات ومهام المكتب</h2>
      <p class="muted-text">المهام والمسؤوليات التي يتولاها ${office.title}</p>
      <div class="tasks-list">${tasksHtml}</div>
      ${extraOfficeNotesHtml}
    </div>

    ${extraHtml}

    <div class="bottom-nav-buttons">
      <button type="button" class="btn-gold-3d btn-3d-press" onclick="openOfficeMembers('${office.id}')">
        <i class="fa-solid fa-users"></i>
        <span>أعضاء هذا المكتب</span>
      </button>
      <button type="button" class="btn-outline-3d btn-3d-press" onclick="navigateTo('offices')">
        <i class="fa-solid fa-layer-group"></i>
        <span>العودة إلى المكاتب والخدمات</span>
      </button>
    </div>
  `;

  navigateTo('office-detail');
  init3DTiltCards();
}

function openOfficeMembers(officeId) {
  const office = OFFICES_DATA.find(o => o.id === officeId);
  if (!office) return;

  document.getElementById('members-office-title').textContent = `أعضاء ${office.title}`;

  const leaderCards = [];
  if (office.leaderName) {
    leaderCards.push(`
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${office.leaderName}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">${office.leaderRole}</span>
        </div>
      </div>
    `);
  }
  if (office.femaleLeaderName) {
    leaderCards.push(`
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${office.femaleLeaderName}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">${office.femaleLeaderRole}</span>
        </div>
      </div>
    `);
  }

  const filledMembersHtml = office.members.length
    ? `
      <div class="glass-card tilt-card">
        <h3 class="mb-16">أعضاء المكتب</h3>
        <div class="three-col-grid">
          ${office.members.map(name => `
            <div class="member-slot-card filled">
              <div class="avatar-placeholder"><i class="fa-solid fa-user-check"></i></div>
              <div>
                <h4>${name}</h4>
                <span class="gold-text" style="font-size: 0.82rem; font-weight: 700;">عضو مكتب</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const managementHtml = leaderCards.length
    ? `
      <div class="glass-card tilt-card mb-24">
        <span class="pill-gold">إدارة المكتب</span>
        <h3 class="mb-16">إدارة المكتب</h3>
        <div class="${leaderCards.length > 1 ? 'two-col-grid' : ''}">
          ${leaderCards.join('')}
        </div>
      </div>
    `
    : '';

  document.getElementById('members-content-area').innerHTML = `${managementHtml}${filledMembersHtml}`;

  document.getElementById('back-to-office-link').onclick = () => openOfficeDetail(officeId);
  document.getElementById('members-back-office-btn').onclick = () => openOfficeDetail(officeId);

  navigateTo('office-members');
  init3DTiltCards();
}

function openComplaintForm(gender) {
  const isFemale = gender === 'female';
  document.getElementById('complaint-page-title').textContent = isFemale ? 'شؤون الطالبات' : 'شؤون الطلاب';
  document.getElementById('complaint-page-desc').textContent = isFemale
    ? 'مساحة مخصصة لاستقبال شكاوى الطالبات واستفساراتهن، ومتابعة المطالب والقضايا الطلابية بسرية واهتمام.'
    : 'مساحة مخصصة لاستقبال شكاوى الطلاب واستفساراتهم، ومتابعة الموضوعات المتعلقة بهم.';

  document.getElementById('complaint-lead-box').innerHTML = isFemale
    ? `
      <span class="pill-gold">شؤون الطالبات</span>
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${FEMALE_AFFAIRS_LEADER}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">مديرة شؤون الطالبات</span>
        </div>
      </div>
    `
    : `
      <span class="pill-gold">شؤون الطلاب</span>
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>محمد امحمد ابوغالية</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">مدير مكتب شؤون الطلبة</span>
        </div>
      </div>
    `;

  navigateTo('complaint-form');
  init3DTiltCards();
}

function handleComplaintSubmit(e) {
  e.preventDefault();
  const dept = document.getElementById('complaint-dept').value;
  const subject = document.getElementById('complaint-subject').value.trim();
  const details = document.getElementById('complaint-details').value.trim();

  const stats = getComplaintsStats();
  const nextTotal = Number(stats.total || 0) + 1;
  const nextResolved = Number(stats.resolved || 0);
  saveComplaintsStats(nextTotal, nextResolved);
  updateComplaintsKpiUI();

  addStudentSubmission({
    type: 'شكوى',
    title: subject,
    meta: dept,
    details
  });

  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال الشكوى إلى مكتب شؤون الطلبة.');
}

function handleTechProjectSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('tech-proj-name').value.trim();
  const idea = document.getElementById('tech-proj-idea').value.trim();
  const contact = document.getElementById('tech-proj-contact').value.trim();

  addStudentSubmission({
    type: 'مشروع تقني',
    title: name,
    meta: `تواصل: ${contact}`,
    details: idea
  });

  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال المشروع إلى مكتب التقنية والابتكار.');
}

function handleInitiativeSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('act-init-title').value.trim();
  const details = document.getElementById('act-init-details').value.trim();
  const contact = document.getElementById('act-init-contact').value.trim();

  addStudentSubmission({
    type: 'مبادرة',
    title,
    meta: `تواصل: ${contact}`,
    details
  });

  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال رسالة المبادرة إلى مكتب النشاط.');
}

/* =========================================================
   7. واجهة الشفافية والإنجاز (فارغة افتراضياً + صورتان قبل وبعد)
========================================================= */
function renderTransparencyList(activeIndex = 0) {
  updateComplaintsKpiUI();
  const items = getTransparencyItems();
  const listEl = document.getElementById('transparency-list');
  const detailCard = document.getElementById('transparency-detail-card');

  if (!items.length) {
    listEl.innerHTML = '';
    if (detailCard) {
      detailCard.innerHTML = `
        <div class="empty-state-box" style="border:none; padding:28px 12px;">
          <h3>الشفافية والإنجاز</h3>
          <p class="muted-text">لا توجد عناصر مضافة حالياً.</p>
        </div>
      `;
    }
    return;
  }

  const safeIndex = Math.min(Math.max(activeIndex, 0), items.length - 1);
  selectedTransparencyIndex = safeIndex;

  listEl.innerHTML = items.map((item, idx) => `
    <div class="trans-item-card ${idx === safeIndex ? 'active' : ''}" onclick="selectTransparencyItem(${idx})">
      <strong>${item.title}</strong>
      <span class="status-badge ${item.badgeClass}">${item.status}</span>
    </div>
  `).join('');

  selectTransparencyItem(safeIndex, false);
}

function selectTransparencyItem(idx, rerenderList = true) {
  const items = getTransparencyItems();
  const item = items[idx];
  const detailCard = document.getElementById('transparency-detail-card');
  if (!item || !detailCard) return;

  selectedTransparencyIndex = idx;

  if (rerenderList) {
    document.querySelectorAll('.trans-item-card').forEach((card, i) => {
      card.classList.toggle('active', i === idx);
    });
  }

  const steps = ['الاستلام', 'المراجعة', 'قيد التنفيذ', 'الإنجاز'];
  const stepperHtml = steps.map((label, sIdx) => {
    const stepNum = sIdx + 1;
    const isDone = stepNum <= item.step;
    return `
      <div class="step-node ${isDone ? 'done' : ''}">
        <div class="step-circle">${isDone ? '<i class="fa-solid fa-check"></i>' : stepNum}</div>
        <span>${label}</span>
      </div>
    `;
  }).join('');

  const beforeAfterHtml = (item.beforeImage || item.afterImage)
    ? `
      <div class="before-after-grid">
        ${item.beforeImage ? `
          <div class="before-after-box">
            <span class="before-after-label">قبل</span>
            <img src="${item.beforeImage}" alt="قبل" class="published-post-image" />
          </div>
        ` : ''}
        ${item.afterImage ? `
          <div class="before-after-box">
            <span class="before-after-label">بعد</span>
            <img src="${item.afterImage}" alt="بعد" class="published-post-image" />
          </div>
        ` : ''}
      </div>
    `
    : '';

  detailCard.innerHTML = `
    <div class="trans-detail-head">
      <h2>${item.title}</h2>
      <span class="status-badge ${item.badgeClass}">${item.status}</span>
    </div>
    <div class="stepper-4">${stepperHtml}</div>
    ${beforeAfterHtml}
    <div class="card-divider"></div>
    <p class="body-text">${item.desc}</p>
  `;
}

/* =========================================================
   8. خلفية النجوم والغبار الذهبي 3D + تحريك البطاقات والأزرار
========================================================= */
function init3DBackground() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random() * 2 + 0.5,
    size: Math.random() * 2.1 + 0.8,
    speedY: -(Math.random() * 0.35 + 0.1),
    speedX: (Math.random() - 0.5) * 0.25,
    isStar: Math.random() > 0.72,
    alpha: Math.random() * 0.65 + 0.2
  }));

  function drawStar(cx, cy, spikes, outerR, innerR, color) {
    let rot = (Math.PI / 2) * 3;
    let step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    particles.forEach(p => {
      p.y += p.speedY * p.z;
      p.x += p.speedX;
      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const color = isLight
        ? `rgba(22, 48, 92, ${p.alpha})`
        : `rgba(226, 184, 92, ${p.alpha})`;

      if (p.isStar) {
        drawStar(p.x, p.y, 4, p.size * 2.2, p.size * 0.8, color);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    });

    requestAnimationFrame(animate);
  }
  animate();
}

function init3DTiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -5;
      const rotateY = ((x - rect.width / 2) / rect.width) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    };
    card.onmouseleave = () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    };
  });
}

function initMobileAndDesktop3DPress() {
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn-3d-press, .btn-gold-3d, .btn-outline-3d, .btn-icon-3d, .filter-pill');
    if (!btn) return;
    btn.classList.add('is-pressed');
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) - 0.5;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) - 0.5;
    btn.style.transform = `perspective(500px) rotateX(${(-y * 12).toFixed(1)}deg) rotateY(${(x * 12).toFixed(1)}deg) translateY(2px) scale(0.975)`;
  });

  const releasePress = () => {
    document.querySelectorAll('.is-pressed').forEach(btn => {
      btn.classList.remove('is-pressed');
      btn.style.transform = '';
    });
  };

  document.addEventListener('pointerup', releasePress);
  document.addEventListener('pointercancel', releasePress);
}

function showToast(message) {
  const toast = document.getElementById('toast-box');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}