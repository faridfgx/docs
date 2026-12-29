// دروس وأنشطة إضافية يضيفها الأستاذ لإثراء الخطة المقترحة
const EXTRA_LIMIT = 8000;

function getExtraMaterial() {
    const box = document.getElementById('extraMaterial');
    return box ? box.value.trim().slice(0, EXTRA_LIMIT) : '';
}

async function readExtraFile(file) {
    const name = file.name.toLowerCase();
    const buffer = await file.arrayBuffer();

    if (name.endsWith('.docx')) {
        if (!window.mammoth) throw new Error('تعذر تحميل قارئ ملفات Word');
        return (await mammoth.extractRawText({ arrayBuffer: buffer })).value;
    }
    if (name.endsWith('.txt')) {
        const bytes = new Uint8Array(buffer);
        if (bytes[0] === 0xFF && bytes[1] === 0xFE) return new TextDecoder('utf-16le').decode(buffer);
        try {
            return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
        } catch {
            return new TextDecoder('windows-1256').decode(buffer); // ملفات عربية قديمة
        }
    }
    throw new Error(name.endsWith('.doc')
        ? 'صيغة .doc غير مدعومة، احفظ الملف بصيغة .docx'
        : 'الملفات المقبولة: .docx و .txt');
}

function updateExtraCount() {
    const length = document.getElementById('extraMaterial').value.trim().length;
    document.getElementById('extraCount').textContent = length > EXTRA_LIMIT
        ? `${length} حرف: سيتم إرسال أول ${EXTRA_LIMIT} حرف فقط`
        : `${length} / ${EXTRA_LIMIT} حرف`;
}

document.getElementById('extraFile').addEventListener('change', async function () {
    const box = document.getElementById('extraMaterial');
    for (const file of this.files) {
        try {
            const text = (await readExtraFile(file)).trim();
            if (!text) throw new Error('الملف لا يحتوي على نص');
            box.value = [box.value.trim(), text].filter(Boolean).join('\n\n');
        } catch (error) {
            showToast(`${file.name}: ${error.message}`);
        }
    }
    this.value = '';
    updateExtraCount();
});

document.getElementById('extraMaterial').addEventListener('input', updateExtraCount);
updateExtraCount();
