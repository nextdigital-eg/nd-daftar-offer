/* دفتر — الأسعار والخطط في مكان واحد.
   أي تعديل في السعر بيتعمل هنا بس، وبينعكس على شاشة التفعيل ولوحة الأكواد وصفحة العرض. */
window.DAFTAR_FREE_MAX = 20;
window.DAFTAR_PLANS = [
  { id: 0, key: 'free', name: 'مجانية', limit: 'لحد 20 طالب', max: 20, price: 0 },
  { id: 1, key: 'basic', name: 'أساسية', limit: 'طلاب غير محدود', max: 0, price: 179 },
  { id: 3, key: 'pro', name: 'متقدمة', limit: 'فروع متعددة + صلاحيات', max: 0, price: 349 }
];
window.DAFTAR_TRIAL_DAYS = 14;
window.DAFTAR_ANNUAL_FREE_MONTHS = 2;
window.DAFTAR_PLAN_LABEL = id => {
  const p = (window.DAFTAR_PLANS || []).find(x => x.id === Number(id));
  return p ? `${p.name} — ${p.price} ج.م` : '';
};
