// تخطيطات مقترحة للمذكرة (ليست قوالب رسمية). العمود: [المفتاح, العنوان, العنوان الجامع]
const G = 'السير المنهجي للدرس';
const COL = {
    situation: ['situation', 'المراحل'],
    teacher: ['teacherRole', 'نشاط الأستاذ'],
    student: ['studentRole', 'نشاط المتعلم'],
    evaluation: ['evaluation', 'التقويم'],
    duration: ['duration', 'المدة (د)']
};

const LESSON_MODELS = [
    { id: 'competency', name: 'النموذج 1: السير المنهجي (الحالي)', columns: [
        ['situation', 'الوضعيات التعليمية'], ['resources', 'الموارد', G], ['teacherRole', 'دور المعلم', G], ['studentRole', 'دور المتعلم', G],
        ['bloomLevel', 'مستوى بلوم/ المهارة المستهدفة'], ['evaluation', 'التقويم المرحلي'], COL.duration ] },
    { id: 'indicators', name: 'النموذج 2: المعارف ومؤشرات الكفاءة', columns: [
        COL.situation, COL.duration, ['activities', 'النشاطات', 'سير الدرس'], ['knowledge', 'المعارف المكتسبة', 'سير الدرس'],
        ['indicators', 'مؤشرات الكفاءة'], COL.evaluation ] },
    { id: 'interaction', name: 'النموذج 3: نشاط الأستاذ والمتعلم', columns: [
        COL.situation, COL.teacher, COL.student, ['baseCompetency', 'الكفاءة القاعدية'],
        ['instructions', 'تعليمات وتوصيات'], ['evaluation', 'تقويم مرحلي'], COL.duration ] },
    { id: 'objectives', name: 'النموذج 4: المقاربة بالأهداف', columns: [
        COL.situation, ['objective', 'الهدف الإجرائي'], ['content', 'المحتوى'], COL.teacher, COL.student,
        ['resources', 'الوسائل'], COL.evaluation, COL.duration ] },
    { id: 'compact', name: 'النموذج 5: مختصر', columns: [
        COL.situation, ['activities', 'الأنشطة'], ['content', 'المحتوى المعرفي'], COL.duration ] }
];

const STAGES = ['وضعية الانطلاق', 'بناء التعلمات', 'وضعية التطبيق', 'التقويم الختامي'];
const SHORT_FIELDS = ['situation', 'bloomLevel', 'duration'];

function escapeHtml(value) {
    return String(value || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function getLessonModel() {
    const select = document.getElementById('lessonModel');
    return LESSON_MODELS.find(m => select && m.id === select.value) || LESSON_MODELS[0];
}

function lessonTheadHTML(model, extra = '') {
    const grouped = model.columns.some(c => c[2]);
    const span = grouped ? ' rowspan="2"' : '';
    let top = '', sub = '';
    model.columns.forEach(([key, label, group], i) => {
        if (!group) { top += `<th${span}>${label}</th>`; return; }
        sub += `<th>${label}</th>`;
        if (!i || model.columns[i - 1][2] !== group) {
            top += `<th colspan="${model.columns.filter(c => c[2] === group).length}">${group}</th>`;
        }
    });
    if (extra) top += `<th${span}>${extra}</th>`;
    return `<tr>${top}</tr>` + (grouped ? `<tr>${sub}</tr>` : '');
}

// خلايا العرض والطباعة
function lessonCellsHTML(model, row) {
    return model.columns.map(([key]) => `<td>${row[key] || ''}</td>`).join('');
}

// صف قابل للتعديل
function lessonRowHTML(model, row = {}) {
    return model.columns.map(([key]) => SHORT_FIELDS.includes(key)
        ? `<td><input type="text" data-field="${key}" value="${escapeHtml(row[key])}"></td>`
        : `<td><textarea data-field="${key}">${escapeHtml(row[key])}</textarea></td>`).join('')
        + '<td style="text-align:center;"><button class="btn-danger" onclick="removeTableRow(this)">✕</button></td>';
}

// النموذج المحفوظ مع المذكرة (المذكرات القديمة تستعمل النموذج الأول)
function planModel(plan) {
    const id = plan.table_data && plan.table_data[0] && plan.table_data[0].model;
    return LESSON_MODELS.find(m => m.id === id) || LESSON_MODELS[0];
}

function applyLessonHeaders() {
    document.querySelector('#lessonTable thead').innerHTML =
        lessonTheadHTML(getLessonModel(), '<th rowspan="2">حذف</th>');
}

function applyLessonModel(force) {
    const model = getLessonModel();
    applyLessonHeaders();

    const tbody = document.getElementById('tableBody');
    const filled = [...tbody.querySelectorAll('[data-field]:not([data-field="situation"])')].some(f => f.value.trim());
    if (filled && !force) return;
    tbody.innerHTML = STAGES.map(s => `<tr>${lessonRowHTML(model, { situation: s })}</tr>`).join('');
}

(function initLessonModels() {
    const select = document.getElementById('lessonModel');
    select.innerHTML = LESSON_MODELS.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
    applyLessonModel();

    let previous = select.value;
    select.addEventListener('focus', () => { previous = select.value; });
    select.addEventListener('change', () => {
        const hasContent = [...document.querySelectorAll('#tableBody [data-field]:not([data-field="situation"])')].some(f => f.value.trim());
        if (hasContent && !confirm('سيتم مسح محتوى الجدول الحالي. هل تريد المتابعة؟')) {
            select.value = previous;
            return;
        }
        previous = select.value;
        applyLessonModel(true);
    });
})();
