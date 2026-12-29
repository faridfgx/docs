
// Print Utilities with Style Selection and Download Options

function getAcademicYear() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    if (month >= 8) {
        return `${year + 1}-${year}`;
    } else {
        return `${year}-${year - 1}`;
    }
}

function showStyleSelector(callback) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        background: rgba(4, 20, 28, 0.68);
        backdrop-filter: blur(7px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        font-family: 'Segoe UI', Tahoma, sans-serif;
        padding: 15px;
        box-sizing: border-box;
    `;

    const modal = document.createElement('div');
    modal.style.cssText = `
        background: #ffffff;
        padding: 28px;
        border-radius: 18px;
        box-shadow: 0 25px 70px rgba(0,0,0,.25);
        max-width: 540px;
        width: 100%;
        direction: rtl;
        text-align: center;
        box-sizing: border-box;
        border: 1px solid #dce9e8;
    `;

    modal.innerHTML = `
        <h2 style="margin:0 0 8px;color:#103b3b;font-size:23px;">
            اختر نمط الطباعة
        </h2>
        <p style="color:#64748b;font-size:13px;margin:0 0 22px;">
            اختر التصميم المناسب لمذكرتك التعليمية
        </p>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">

            <button class="style-btn" data-style="classic"
                style="padding:17px;border:2px solid #d1d5db;
                background:white;color:#334155;border-radius:12px;
                cursor:pointer;transition:.2s;">
                <strong>كلاسيكي</strong>
                <div style="font-size:12px;color:#64748b;margin-top:6px;">
                    بسيط وتقليدي
                </div>
            </button>

            <button class="style-btn" data-style="modern"
                style="padding:17px;border:2px solid #10b981;
                background:#f0fdf4;color:#047857;border-radius:12px;
                cursor:pointer;transition:.2s;">
                <strong>عصري</strong>
                <div style="font-size:12px;color:#64748b;margin-top:6px;">
                    تصميم حديث وأنيق
                </div>
            </button>

            <button class="style-btn" data-style="formal"
                style="padding:17px;border:2px solid #64748b;
                background:white;color:#334155;border-radius:12px;
                cursor:pointer;transition:.2s;">
                <strong>رسمي</strong>
                <div style="font-size:12px;color:#64748b;margin-top:6px;">
                    للطباعة الرسمية
                </div>
            </button>

            <button class="style-btn" data-style="colorful"
                style="padding:17px;border:2px solid #f59e0b;
                background:#fffbeb;color:#92400e;border-radius:12px;
                cursor:pointer;transition:.2s;">
                <strong>ملون</strong>
                <div style="font-size:12px;color:#64748b;margin-top:6px;">
                    ألوان متنوعة
                </div>
            </button>

            <button class="style-btn" data-style="cyber"
                style="padding:17px;border:2px solid #0891b2;
                background:#ecfeff;color:#0e7490;border-radius:12px;
                cursor:pointer;transition:.2s;">
                <strong>تقني</strong>
                <div style="font-size:12px;color:#64748b;margin-top:6px;">
                    أزرق تقني وزوايا حادة
                </div>
            </button>

            <button class="style-btn" data-style="aurora"
                style="padding:17px;border:2px solid #0d9488;
                background:#ecfdf5;color:#047857;border-radius:12px;
                cursor:pointer;transition:.2s;">
                <strong>زمردي متطور</strong>
                <div style="font-size:12px;color:#64748b;margin-top:6px;">
                    تدرج زمردي وسماوي
                </div>
            </button>
        </div>

        <button id="cancelBtn" style="
            margin-top:22px;
            padding:11px 35px;
            background:#e2e8f0;
            color:#334155;
            border:none;
            border-radius:9px;
            cursor:pointer;
            font-size:14px;
        ">إلغاء</button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    modal.querySelectorAll('.style-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-3px)';
            btn.style.boxShadow = '0 8px 20px rgba(0,0,0,.1)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'none';
            btn.style.boxShadow = 'none';
        });

        btn.addEventListener('click', () => {
            const style = btn.getAttribute('data-style');
            overlay.remove();
            callback(style);
        });
    });

    modal.querySelector('#cancelBtn').addEventListener('click', () => {
        overlay.remove();
    });

    overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.remove();
    });
}

function printPlan(plan, teacherName, schoolName) {
    if (!plan) {
        alert('خطأ: لا توجد بيانات للطباعة');
        return;
    }

    showStyleSelector(selectedStyle => {
        executePrint(plan, teacherName, schoolName, selectedStyle);
    });
}

function executePrint(plan, teacherName, schoolName, printStyle) {
    const printWindow = window.open('', '_blank');

    if (!printWindow) {
        alert('يرجى السماح بفتح النوافذ المنبثقة للطباعة.');
        return;
    }

    const academicYear = getAcademicYear();

    let tableRows = '';

    if (plan.table_data && Array.isArray(plan.table_data)) {
        plan.table_data.forEach(row => {
            tableRows += `<tr>${lessonCellsHTML(planModel(plan), row)}</tr>`;
        });
    }

    const printContent = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>طباعة - ${plan.lesson_name || 'مذكرة'}</title>

<style>
    ${getStyleCSS(printStyle)}
</style>

<script src="https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js"><\/script>
</head>

<body>

<div class="action-buttons">
    <button class="print-btn" onclick="window.print()">
        🖨️ طباعة
    </button>

    <button class="download-btn" onclick="downloadPDF()">
        📄 حفظ PDF
    </button>

    <button class="download-btn" onclick="downloadDOCX()">
        📝 تحميل Word
    </button>
</div>

<main class="document-content">

<div style="text-align:center;margin-bottom:12px;">
    <h1>مذكرة ${plan.plan_type || ''}</h1>
</div>

<div class="info-box">
    <div class="info-grid">

        <div class="info-item">
            <strong>الثانوية:</strong> ${schoolName}
        </div>

        <div class="info-item">
            <strong>المجال التعليمي:</strong> ${plan.area || ''}
        </div>

        <div class="info-item">
            <strong>الأستاذ:</strong> ${teacherName}
        </div>

        <div class="info-item">
            <strong>الوحدة التعليمية:</strong> ${plan.unit || ''}
        </div>

        <div class="info-item">
            <strong>المادة:</strong> المعلوماتية
        </div>

        <div class="info-item">
            <strong>المدة:</strong> ${plan.lesson_duration || ''}
        </div>

        <div class="info-item">
            <strong>الشعبة:</strong> ${plan.class_type || ''}
        </div>

        <div class="info-item">
            <strong>الوسائل:</strong> ${plan.used_resources || ''}
        </div>

        <div class="info-item">
            <strong>السنة الدراسية:</strong> ${academicYear}
        </div>

        <div class="info-item">
            <strong>الاستراتيجيات:</strong> ${plan.used_strategies || ''}
        </div>

    </div>
</div>

<div class="two-col-section">

    ${plan.target_competency ? `
    <div class="section">
        <h3>الكفاءة المستهدفة</h3>
        <p>${plan.target_competency}</p>
    </div>` : ''}

    ${plan.learning_objectives ? `
    <div class="section">
        <h3>الأهداف التعلمية</h3>
        <p>${plan.learning_objectives}</p>
    </div>` : ''}

</div>

<div class="section">
    <h3>السير المنهجي للدرس</h3>

    <table>
        <thead>${lessonTheadHTML(planModel(plan))}</thead>
        <tbody>${tableRows}</tbody>
    </table>
</div>

</main>

<script>
const DOCX_THEME = ${JSON.stringify(getDocxTheme(printStyle))};

function downloadPDF() {
    // Use native browser printing for proper Arabic shaping.
    // Select "Save as PDF" in the browser print dialog.
    window.focus();
    window.print();
}

async function downloadDOCX() {
    const button = document.querySelector(
        '.action-buttons .download-btn:last-child'
    );

    const originalLabel = button ? button.textContent : '';

    try {
        if (!window.docx) {
            throw new Error(
                'تعذر تحميل مكتبة إنشاء ملفات Word. تحقق من الاتصال بالإنترنت.'
            );
        }

        if (button) {
            button.disabled = true;
            button.textContent = 'جارٍ إنشاء الملف...';
        }

        const {
            Document,
            Packer,
            Paragraph,
            TextRun,
            Table,
            TableRow,
            TableCell,
            WidthType,
            AlignmentType,
            BorderStyle,
            ShadingType,
            VerticalAlign,
            PageOrientation
        } = window.docx;

        const theme = DOCX_THEME;
        const content = document.querySelector('.document-content');
        const title = cleanText(content.querySelector('h1')?.textContent) || 'مذكرة';

        const fontSpec = {
            ascii: theme.font,
            hAnsi: theme.font,
            cs: theme.font,
            eastAsia: theme.font
        };

        const alignMap = {
            center: AlignmentType.CENTER,
            right: AlignmentType.START,
            left: AlignmentType.END
        };

        const borderStyleMap = {
            single: BorderStyle.SINGLE,
            double: BorderStyle.DOUBLE,
            dotted: BorderStyle.DOTTED,
            none: BorderStyle.NONE
        };

        function makeBorder(spec) {
            if (!spec || spec.style === 'none' || !spec.size) {
                return { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
            }
            return {
                style: borderStyleMap[spec.style] || BorderStyle.SINGLE,
                size: spec.size,
                color: spec.color
            };
        }

        const noBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
        const allNoBorders = {
            top: noBorder,
            bottom: noBorder,
            left: noBorder,
            right: noBorder,
            insideHorizontal: noBorder,
            insideVertical: noBorder
        };

        function cleanText(value) {
            return String(value || '').replace(/\\s+/g, ' ').trim();
        }

        function extractLines(el) {
            if (!el) return [];
            const clone = el.cloneNode(true);
            clone.querySelectorAll('br').forEach(br => br.replaceWith('\\n'));
            clone.querySelectorAll('p, div, li').forEach(node => {
                if (node.tagName === 'LI') {
                    node.prepend(document.createTextNode('• '));
                }
                node.append(document.createTextNode('\\n'));
            });
            return (clone.textContent || '')
                .split(/\\r?\\n+/)
                .map(line => cleanText(line))
                .filter(Boolean);
        }

        function makeRun(text, opts = {}) {
            return new TextRun({
                text,
                font: fontSpec,
                size: opts.size || theme.bodySize,
                color: opts.color || theme.bodyColor,
                bold: !!opts.bold,
                underline: opts.underline ? {} : undefined,
                rightToLeft: true
            });
        }

        function makeParagraph(text, opts = {}) {
            const runs = Array.isArray(text) ? text : [makeRun(cleanText(text), opts)];
            return new Paragraph({
                bidirectional: true,
                alignment: opts.alignment || AlignmentType.START,
                spacing: opts.spacing || { before: 20, after: 60 },
                shading: opts.shading ? {
                    type: ShadingType.CLEAR,
                    fill: opts.shading
                } : undefined,
                border: opts.border || undefined,
                children: runs
            });
        }

        function makeSpacer(after = 120) {
            return new Paragraph({
                spacing: { before: 0, after },
                children: [makeRun('', { size: 4 })]
            });
        }

        const children = [];

        // 1. Title banner (styled as a 1-cell table for full-width background & border)
        children.push(new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            visuallyRightToLeft: true,
            borders: {
                top: makeBorder(theme.titleBorderTop || theme.titleBorder),
                bottom: makeBorder(theme.titleBorderBottom || theme.titleBorder),
                left: makeBorder(theme.titleBorderLeft || theme.titleBorder),
                right: makeBorder(theme.titleBorderRight || theme.titleBorder),
                insideHorizontal: noBorder,
                insideVertical: noBorder
            },
            rows: [
                new TableRow({
                    children: [
                        new TableCell({
                            width: { size: 100, type: WidthType.PERCENTAGE },
                            shading: theme.titleBg ? {
                                type: ShadingType.CLEAR,
                                fill: theme.titleBg
                            } : undefined,
                            verticalAlign: VerticalAlign.CENTER,
                            margins: { top: 160, bottom: 160, left: 220, right: 220 },
                            children: [
                                makeParagraph(title, {
                                    alignment: AlignmentType.CENTER,
                                    bold: true,
                                    size: theme.titleSize,
                                    color: theme.titleColor,
                                    spacing: { before: 0, after: 0 }
                                })
                            ]
                        })
                    ]
                })
            ]
        }));

        children.push(makeSpacer(120));

        // 2. Information box (2-column grid matching .info-box / .info-grid)
        const infoItems = [...content.querySelectorAll('.info-item')];
        if (infoItems.length) {
            const infoRows = [];
            for (let i = 0; i < infoItems.length; i += 2) {
                const pair = [infoItems[i], infoItems[i + 1]];
                const isLastRow = i + 2 >= infoItems.length;
                const rowCells = pair.map((item, colIdx) => {
                    const cellChildren = [];
                    if (item) {
                        const strong = item.querySelector('strong');
                        if (strong) {
                            const label = cleanText(strong.textContent);
                            const clone = item.cloneNode(true);
                            const clonedStrong = clone.querySelector('strong');
                            if (clonedStrong) clonedStrong.remove();
                            const value = cleanText(clone.textContent);
                            cellChildren.push(makeParagraph([
                                makeRun(label + ' ', {
                                    bold: true,
                                    color: theme.infoLabelColor,
                                    size: theme.infoSize,
                                    underline: theme.infoLabelUnderline
                                }),
                                makeRun(value, {
                                    color: theme.bodyColor,
                                    size: theme.infoSize
                                })
                            ], {
                                alignment: AlignmentType.START,
                                spacing: { before: 20, after: 20 }
                            }));
                        } else {
                            cellChildren.push(makeParagraph(item.textContent, {
                                size: theme.infoSize,
                                spacing: { before: 20, after: 20 }
                            }));
                        }
                    } else {
                        cellChildren.push(makeParagraph('', {
                            spacing: { before: 0, after: 0 }
                        }));
                    }

                    return new TableCell({
                        width: { size: 50, type: WidthType.PERCENTAGE },
                        shading: theme.infoBg ? {
                            type: ShadingType.CLEAR,
                            fill: theme.infoBg
                        } : undefined,
                        borders: {
                            top: i === 0 ? makeBorder(theme.infoBorder) : noBorder,
                            bottom: isLastRow
                                ? makeBorder(theme.infoBorder)
                                : makeBorder(theme.infoItemDivider),
                            right: colIdx === 0
                                ? makeBorder(theme.infoAccentRight || theme.infoBorder)
                                : noBorder,
                            left: colIdx === 1
                                ? makeBorder(theme.infoBorder)
                                : noBorder
                        },
                        margins: { top: 80, bottom: 80, left: 160, right: 160 },
                        children: cellChildren
                    });
                });
                infoRows.push(new TableRow({ children: rowCells }));
            }

            children.push(new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                visuallyRightToLeft: true,
                borders: allNoBorders,
                rows: infoRows
            }));

            children.push(makeSpacer(120));
        }

        // 3. Competency and learning objectives (side-by-side cards matching .two-col-section)
        const competencySections = [
            ...content.querySelectorAll('.two-col-section .section')
        ];

        function buildSectionCardCell(section, widthPct) {
            const heading = section.querySelector('h3');
            const headingText = cleanText(heading?.textContent);
            const clone = section.cloneNode(true);
            const clonedHeading = clone.querySelector('h3');
            if (clonedHeading) clonedHeading.remove();
            const lines = extractLines(clone);

            const cardParagraphs = [];
            if (headingText) {
                cardParagraphs.push(makeParagraph(headingText, {
                    alignment: alignMap[theme.sectionHeadingAlign] || AlignmentType.START,
                    bold: true,
                    size: theme.headingSize,
                    color: theme.sectionHeadingColor,
                    shading: theme.sectionHeadingBg || undefined,
                    border: theme.sectionHeadingBorderSide ? {
                        [theme.sectionHeadingBorderSide]: makeBorder(theme.sectionHeadingBorder)
                    } : undefined,
                    spacing: { before: 20, after: 80 }
                }));
            }

            if (lines.length) {
                lines.forEach(line => {
                    cardParagraphs.push(makeParagraph(line, {
                        alignment: AlignmentType.START,
                        size: theme.bodySize,
                        color: theme.bodyColor,
                        spacing: { before: 20, after: 50 }
                    }));
                });
            } else {
                cardParagraphs.push(makeParagraph('', {
                    spacing: { before: 0, after: 0 }
                }));
            }

            return new TableCell({
                width: { size: widthPct, type: WidthType.PERCENTAGE },
                shading: theme.sectionBg ? {
                    type: ShadingType.CLEAR,
                    fill: theme.sectionBg
                } : undefined,
                borders: {
                    top: makeBorder(theme.sectionTopBorder || theme.sectionBorder),
                    bottom: makeBorder(theme.sectionBorder),
                    left: makeBorder(theme.sectionBorder),
                    right: makeBorder(theme.sectionBorder)
                },
                verticalAlign: VerticalAlign.TOP,
                margins: { top: 100, bottom: 100, left: 150, right: 150 },
                children: cardParagraphs
            });
        }

        if (competencySections.length) {
            const cardCells = [];
            if (competencySections.length === 1) {
                cardCells.push(buildSectionCardCell(competencySections[0], 100));
            } else {
                cardCells.push(buildSectionCardCell(competencySections[0], 49));
                cardCells.push(new TableCell({
                    width: { size: 2, type: WidthType.PERCENTAGE },
                    borders: allNoBorders,
                    margins: { top: 0, bottom: 0, left: 0, right: 0 },
                    children: [makeParagraph('', { spacing: { before: 0, after: 0 } })]
                }));
                cardCells.push(buildSectionCardCell(competencySections[1], 49));
            }

            children.push(new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                visuallyRightToLeft: true,
                borders: allNoBorders,
                rows: [new TableRow({ children: cardCells })]
            }));

            children.push(makeSpacer(120));
        }

        // 4. Main lesson flow sections (direct children only so .two-col-section cards are not duplicated)
        const mainSections = [
            ...content.querySelectorAll(':scope > .section')
        ];

        mainSections.forEach(section => {
            const heading = section.querySelector('h3');
            const headingText = cleanText(heading?.textContent);

            if (headingText) {
                children.push(makeParagraph(headingText, {
                    alignment: alignMap[theme.sectionHeadingAlign] || AlignmentType.START,
                    bold: true,
                    size: theme.headingSize,
                    color: theme.sectionHeadingColor,
                    shading: theme.sectionHeadingBg || undefined,
                    border: theme.sectionHeadingBorderSide ? {
                        [theme.sectionHeadingBorderSide]: makeBorder(theme.sectionHeadingBorder)
                    } : undefined,
                    spacing: { before: 80, after: 100 }
                }));
            }

            const htmlTable = section.querySelector('table');
            if (!htmlTable) return;

            const rows = [];
            const headerRows = [...htmlTable.querySelectorAll('thead tr')];
            const bodyRows = [...htmlTable.querySelectorAll('tbody tr')];
            const allRows = headerRows.length || bodyRows.length
                ? [
                    ...headerRows.map((tr, i) => ({ tr, isHeader: true, bodyIdx: -1, idx: i })),
                    ...bodyRows.map((tr, i) => ({ tr, isHeader: false, bodyIdx: i, idx: i }))
                ]
                : [...htmlTable.querySelectorAll('tr')].map((tr, i) => ({
                    tr,
                    isHeader: !!tr.querySelector('th'),
                    bodyIdx: i,
                    idx: i
                }));

            allRows.forEach(({ tr, isHeader, bodyIdx }) => {
                const cells = [];
                const isEvenRow = !isHeader && bodyIdx % 2 === 1;
                const cellNodes = [...tr.querySelectorAll('th, td')];

                cellNodes.forEach((td, colIdx) => {
                    const isTh = td.tagName === 'TH' || isHeader;
                    const isFirstCol = !isTh && colIdx === 0;
                    const rowSpan = parseInt(td.getAttribute('rowspan') || '1', 10);
                    const colSpan = parseInt(td.getAttribute('colspan') || '1', 10);

                    let fill = undefined;
                    if (isTh) {
                        fill = theme.thBg;
                    } else if (isFirstCol && theme.firstColBg) {
                        fill = theme.firstColBg;
                    } else if (isEvenRow && theme.evenRowBg) {
                        fill = theme.evenRowBg;
                    }

                    const textColor = isTh
                        ? theme.thColor
                        : (isFirstCol && theme.firstColColor ? theme.firstColColor : theme.bodyColor);

                    const lines = extractLines(td);
                    const cellParagraphs = lines.length
                        ? lines.map(line => makeParagraph(line, {
                            alignment: (isTh || isFirstCol) ? AlignmentType.CENTER : AlignmentType.START,
                            bold: isTh || isFirstCol,
                            color: textColor,
                            size: isTh ? theme.thSize : theme.tableSize,
                            spacing: { before: 15, after: 15 }
                        }))
                        : [makeParagraph('', { spacing: { before: 0, after: 0 } })];

                    const cellBorders = isFirstCol && theme.firstColAccentRight
                        ? {
                            top: makeBorder(theme.tableBorder),
                            bottom: makeBorder(theme.tableBorder),
                            left: makeBorder(theme.tableBorder),
                            right: makeBorder(theme.firstColAccentRight)
                        }
                        : undefined;

                    cells.push(new TableCell({
                        children: cellParagraphs,
                        columnSpan: colSpan > 1 ? colSpan : undefined,
                        rowSpan: rowSpan > 1 ? rowSpan : undefined,
                        shading: fill ? {
                            type: ShadingType.CLEAR,
                            fill
                        } : undefined,
                        borders: cellBorders,
                        verticalAlign: (isTh || isFirstCol) ? VerticalAlign.CENTER : VerticalAlign.TOP,
                        margins: {
                            top: 80,
                            bottom: 80,
                            left: 90,
                            right: 90
                        }
                    }));
                });

                if (cells.length) {
                    rows.push(new TableRow({
                        tableHeader: isHeader,
                        cantSplit: true,
                        children: cells
                    }));
                }
            });

            if (rows.length) {
                const tb = makeBorder(theme.tableBorder);
                const outerTb = makeBorder(theme.tableOuterBorder || theme.tableBorder);
                children.push(new Table({
                    rows,
                    visuallyRightToLeft: true,
                    width: {
                        size: 100,
                        type: WidthType.PERCENTAGE
                    },
                    borders: {
                        top: outerTb,
                        bottom: outerTb,
                        left: outerTb,
                        right: outerTb,
                        insideHorizontal: tb,
                        insideVertical: tb
                    }
                }));
            }
        });

        const doc = new Document({
            sections: [{
                properties: {
                    page: {
                        size: {
                            width: 11906,
                            height: 16838,
                            orientation: PageOrientation.LANDSCAPE
                        },
                        margin: {
                            top: 500,
                            bottom: 500,
                            left: 600,
                            right: 600
                        }
                    }
                },
                children
            }]
        });

        const blob = await Packer.toBlob(doc);

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = title.replace(/[\\\\/:*?"<>|]/g, '_') + '.docx';

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 2000);

    } catch (err) {
        console.error('DOCX generation error:', err);
        alert('حدث خطأ أثناء إنشاء ملف Word: ' + err.message);

    } finally {
        if (button) {
            button.disabled = false;
            button.textContent = originalLabel;
        }
    }
}
<\/script>

</body>
</html>`;

    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();
}

function getDocxTheme(style) {
    const themes = {
        aurora: {
            font: 'Arial',
            bodyColor: '163A3A',
            bodySize: 20,
            titleSize: 34,
            infoSize: 20,
            headingSize: 24,
            thSize: 19,
            tableSize: 18,
            titleColor: 'FFFFFF',
            titleBg: '059669',
            titleBorder: { style: 'none', size: 0, color: '059669' },
            titleBorderBottom: { style: 'single', size: 24, color: '06B6D4' },
            infoBg: 'F0FDF4',
            infoBorder: { style: 'single', size: 6, color: 'A7DCCB' },
            infoAccentRight: { style: 'single', size: 30, color: '10B981' },
            infoItemDivider: { style: 'single', size: 4, color: 'CDE9DF' },
            infoLabelColor: '083B3B',
            infoLabelUnderline: false,
            sectionBg: 'FFFFFF',
            sectionBorder: { style: 'single', size: 6, color: 'D5E4E5' },
            sectionTopBorder: { style: 'single', size: 18, color: '10B981' },
            sectionHeadingColor: '083B3B',
            sectionHeadingBg: null,
            sectionHeadingAlign: 'right',
            sectionHeadingBorderSide: 'right',
            sectionHeadingBorder: { style: 'single', size: 24, color: '10B981' },
            tableBorder: { style: 'single', size: 4, color: 'C7D6DA' },
            tableOuterBorder: { style: 'single', size: 6, color: 'C7D6DA' },
            thBg: '083B3B',
            thColor: 'FFFFFF',
            evenRowBg: 'ECFDF5',
            firstColBg: null,
            firstColColor: '083B3B',
            firstColAccentRight: { style: 'single', size: 24, color: '10B981' }
        },
        cyber: {
            font: 'Arial',
            bodyColor: '0F2940',
            bodySize: 20,
            titleSize: 34,
            infoSize: 20,
            headingSize: 24,
            thSize: 19,
            tableSize: 18,
            titleColor: 'FFFFFF',
            titleBg: '155E75',
            titleBorder: { style: 'none', size: 0, color: '155E75' },
            titleBorderRight: { style: 'single', size: 36, color: '22D3EE' },
            infoBg: 'ECFEFF',
            infoBorder: { style: 'single', size: 6, color: '67E8F9' },
            infoAccentRight: { style: 'single', size: 30, color: '0891B2' },
            infoItemDivider: { style: 'dotted', size: 4, color: '67E8F9' },
            infoLabelColor: '164E63',
            infoLabelUnderline: false,
            sectionBg: 'F0FDFF',
            sectionBorder: { style: 'single', size: 6, color: '67E8F9' },
            sectionTopBorder: { style: 'single', size: 18, color: '0891B2' },
            sectionHeadingColor: '164E63',
            sectionHeadingBg: null,
            sectionHeadingAlign: 'right',
            sectionHeadingBorderSide: 'right',
            sectionHeadingBorder: { style: 'single', size: 24, color: '06B6D4' },
            tableBorder: { style: 'single', size: 4, color: 'A5DCE5' },
            tableOuterBorder: { style: 'single', size: 6, color: 'A5DCE5' },
            thBg: '164E63',
            thColor: 'FFFFFF',
            evenRowBg: 'ECFEFF',
            firstColBg: 'CFFAFE',
            firstColColor: '0F2940',
            firstColAccentRight: null
        },
        colorful: {
            font: 'Arial',
            bodyColor: '1E293B',
            bodySize: 20,
            titleSize: 34,
            infoSize: 20,
            headingSize: 24,
            thSize: 19,
            tableSize: 18,
            titleColor: 'FFFFFF',
            titleBg: '0D9488',
            titleBorder: { style: 'single', size: 12, color: '2563EB' },
            titleBorderBottom: { style: 'single', size: 18, color: 'F59E0B' },
            infoBg: 'EFF6FF',
            infoBorder: { style: 'single', size: 12, color: '93C5FD' },
            infoAccentRight: null,
            infoItemDivider: { style: 'single', size: 4, color: 'BFDBFE' },
            infoLabelColor: '1E40AF',
            infoLabelUnderline: false,
            sectionBg: 'F8FAFC',
            sectionBorder: { style: 'single', size: 12, color: 'CBD5E1' },
            sectionTopBorder: null,
            sectionHeadingColor: 'FFFFFF',
            sectionHeadingBg: '0D9488',
            sectionHeadingAlign: 'center',
            sectionHeadingBorderSide: null,
            sectionHeadingBorder: null,
            tableBorder: { style: 'single', size: 4, color: 'CBD5E1' },
            tableOuterBorder: { style: 'single', size: 6, color: 'CBD5E1' },
            thBg: '1D4ED8',
            thColor: 'FFFFFF',
            evenRowBg: 'EFF6FF',
            firstColBg: 'FEF3C7',
            firstColColor: '92400E',
            firstColAccentRight: null
        },
        modern: {
            font: 'Arial',
            bodyColor: '1F2937',
            bodySize: 20,
            titleSize: 34,
            infoSize: 20,
            headingSize: 24,
            thSize: 19,
            tableSize: 18,
            titleColor: '0F172A',
            titleBg: 'E0F2FE',
            titleBorder: { style: 'none', size: 0, color: 'E0F2FE' },
            titleBorderBottom: { style: 'single', size: 24, color: '0D9488' },
            infoBg: 'F9FAFB',
            infoBorder: { style: 'single', size: 6, color: 'D1D5DB' },
            infoAccentRight: null,
            infoItemDivider: { style: 'single', size: 4, color: 'E5E7EB' },
            infoLabelColor: '374151',
            infoLabelUnderline: false,
            sectionBg: 'FFFFFF',
            sectionBorder: { style: 'single', size: 6, color: 'E5E7EB' },
            sectionTopBorder: null,
            sectionHeadingColor: '111827',
            sectionHeadingBg: null,
            sectionHeadingAlign: 'center',
            sectionHeadingBorderSide: 'bottom',
            sectionHeadingBorder: { style: 'single', size: 12, color: '0D9488' },
            tableBorder: { style: 'single', size: 4, color: 'D1D5DB' },
            tableOuterBorder: { style: 'single', size: 6, color: 'D1D5DB' },
            thBg: 'E2E8F0',
            thColor: '1F2937',
            evenRowBg: null,
            firstColBg: 'F8FAFC',
            firstColColor: '1F2937',
            firstColAccentRight: null
        },
        formal: {
            font: 'Traditional Arabic',
            bodyColor: '000000',
            bodySize: 26,
            titleSize: 40,
            infoSize: 26,
            headingSize: 30,
            thSize: 24,
            tableSize: 22,
            titleColor: '000000',
            titleBg: 'F5F5F5',
            titleBorder: { style: 'double', size: 12, color: '000000' },
            infoBg: 'FAFAFA',
            infoBorder: { style: 'double', size: 8, color: '000000' },
            infoAccentRight: null,
            infoItemDivider: { style: 'none', size: 0, color: 'FFFFFF' },
            infoLabelColor: '000000',
            infoLabelUnderline: true,
            sectionBg: 'FFFFFF',
            sectionBorder: { style: 'single', size: 12, color: '000000' },
            sectionTopBorder: null,
            sectionHeadingColor: '000000',
            sectionHeadingBg: null,
            sectionHeadingAlign: 'center',
            sectionHeadingBorderSide: 'bottom',
            sectionHeadingBorder: { style: 'double', size: 12, color: '000000' },
            tableBorder: { style: 'single', size: 8, color: '000000' },
            tableOuterBorder: { style: 'single', size: 12, color: '000000' },
            thBg: 'E8E8E8',
            thColor: '000000',
            evenRowBg: null,
            firstColBg: 'F5F5F5',
            firstColColor: '000000',
            firstColAccentRight: null
        },
        classic: {
            font: 'Segoe UI',
            bodyColor: '000000',
            bodySize: 20,
            titleSize: 34,
            infoSize: 20,
            headingSize: 24,
            thSize: 19,
            tableSize: 18,
            titleColor: '000000',
            titleBg: 'F5F5F5',
            titleBorder: { style: 'single', size: 12, color: '000000' },
            infoBg: 'FFFFFF',
            infoBorder: { style: 'single', size: 12, color: '000000' },
            infoAccentRight: null,
            infoItemDivider: { style: 'none', size: 0, color: 'FFFFFF' },
            infoLabelColor: '000000',
            infoLabelUnderline: false,
            sectionBg: 'FFFFFF',
            sectionBorder: { style: 'single', size: 8, color: '333333' },
            sectionTopBorder: null,
            sectionHeadingColor: '000000',
            sectionHeadingBg: null,
            sectionHeadingAlign: 'right',
            sectionHeadingBorderSide: 'bottom',
            sectionHeadingBorder: { style: 'single', size: 12, color: '222222' },
            tableBorder: { style: 'single', size: 4, color: '333333' },
            tableOuterBorder: { style: 'single', size: 6, color: '333333' },
            thBg: 'ECECEC',
            thColor: '000000',
            evenRowBg: null,
            firstColBg: null,
            firstColColor: '000000',
            firstColAccentRight: null
        }
    };

    return themes[style] || themes.classic;
}

function getStyleCSS(style) {
    const baseStyles = `
    * {
        box-sizing: border-box;
    }

    body {
        font-family: Arial, Tahoma, sans-serif;
        direction: rtl;
        text-align: right;
        color: #172B35;
        background: #fff;
        padding: 8px;
        line-height: 1.6;
        font-size: 12px;
    }

    p {
        margin: 5px 0;
        overflow-wrap: anywhere;
    }

    h1 {
        margin: 5px 0 12px;
        padding: 12px 18px;
        font-size: 20px;
        text-align: center;
        font-weight: 800;
    }

    h3 {
        margin: 3px 0 8px;
        font-size: 14px;
    }

    ul {
        margin-top: 5px;
        margin-bottom: 5px;
        padding-right: 22px;
    }

    tr {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    .document-content {
        max-width: 1200px;
        margin: auto;
        padding: 10px;
        background: #fff;
    }

    .action-buttons {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        margin: 8px auto 14px;
    }

    .print-btn,
    .download-btn {
        background: #0f766e;
        color: white;
        border: none;
        padding: 9px 17px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 13px;
        font-weight: 600;
    }

    .download-btn {
        background: #059669;
    }

    button:disabled {
        opacity: .65;
        cursor: wait;
    }

    @media print {
        @page {
            size: A4 landscape;
            margin: 9mm;
        }

        html, body {
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
        }

        .document-content {
            max-width: none;
            padding: 0;
        }

        .action-buttons {
            display: none !important;
        }

        .section,
        .info-box,
        table,
        tr {
            break-inside: avoid;
            page-break-inside: avoid;
        }

        h1, h3 {
            break-after: avoid;
            page-break-after: avoid;
        }

        * {
            print-color-adjust: exact !important;
            -webkit-print-color-adjust: exact !important;
        }
    }
    `;

    // EMERALD FUSION
    if (style === 'aurora') {
        const dark = '#083B3B';
        const accent = '#10B981';
        const cyan = '#06B6D4';
        const tint = '#ECFDF5';

        return baseStyles + `
        body {
            font-family: Arial, Tahoma, sans-serif;
            color: #163A3A;
            background: #F7FBFA;
            line-height: 1.65;
        }

        h1 {
            color: #FFFFFF;
            background: linear-gradient(
                110deg,
                #064E3B 0%,
                #059669 48%,
                #0891B2 100%
            );
            border-radius: 12px;
            padding: 14px 20px;
            box-shadow: 0 5px 15px rgba(5,150,105,.18);
            border-bottom: 4px solid ${cyan};
        }

        .info-box {
            border: 1px solid #A7DCCB;
            border-right: 5px solid ${accent};
            border-radius: 12px;
            background: linear-gradient(120deg,#F0FDF4,#ECFEFF);
            padding: 12px 15px;
            margin-bottom: 12px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 8px 18px;
            font-size: 12px;
        }

        .info-item {
            padding: 5px 8px;
            border-bottom: 1px solid #CDE9DF;
        }

        .info-item strong {
            color: ${dark};
            font-weight: 800;
        }

        .two-col-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 12px;
        }

        .section {
            border: 1px solid #D5E4E5;
            border-top: 3px solid ${accent};
            border-radius: 10px;
            background: white;
            padding: 12px 14px;
            margin-bottom: 10px;
            break-inside: avoid;
        }

        .section h3 {
            font-size: 14px;
            color: ${dark};
            border-right: 4px solid ${accent};
            padding: 2px 10px;
            margin: 2px 0 9px;
            font-weight: 750;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            margin-top: 8px;
            font-size: 11.5px;
        }

        th, td {
            border: 1px solid #C7D6DA;
            padding: 8px 9px;
            vertical-align: top;
            overflow-wrap: anywhere;
        }

        th {
            background: ${dark};
            color: white;
            text-align: center;
            vertical-align: middle;
            font-weight: 700;
        }

        tbody tr:nth-child(even) td {
            background: ${tint};
        }

        td:first-child {
            text-align: center;
            vertical-align: middle;
            font-weight: 700;
            color: ${dark};
            border-right: 4px solid ${accent};
        }

        .print-btn {
            background: ${dark};
        }

        .download-btn {
            background: ${accent};
        }

        @media (max-width: 760px) {
            .two-col-section {
                grid-template-columns: 1fr;
            }

            .info-grid {
                grid-template-columns: 1fr;
            }

            body {
                padding: 5px;
            }

            .document-content {
                padding: 8px;
            }

            table {
                font-size: 10px;
            }

            th, td {
                padding: 5px;
            }
        }
        `;
    }

    // TECHNICAL CYBER
    if (style === 'cyber') {
        return baseStyles + `
        body {
            color: #0F2940;
            background: #fff;
        }

        h1 {
            color: white;
            background: linear-gradient(100deg,#0F172A,#155E75,#0891B2);
            border-radius: 3px;
            border-right: 7px solid #22D3EE;
        }

        .info-box {
            background: #ECFEFF;
            border: 1px solid #67E8F9;
            border-right: 5px solid #0891B2;
            padding: 10px;
            margin-bottom: 10px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 6px 14px;
            font-size: 12px;
        }

        .info-item {
            border-bottom: 1px dotted #67E8F9;
            padding: 4px;
        }

        .info-item strong {
            color: #164E63;
        }

        .two-col-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 10px;
        }

        .section {
            border: 1px solid #67E8F9;
            border-top: 3px solid #0891B2;
            padding: 9px;
            background: #F0FDFF;
        }

        .section h3 {
            color: #164E63;
            border-right: 4px solid #06B6D4;
            padding-right: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
            font-size: 11px;
        }

        th, td {
            border: 1px solid #A5DCE5;
            padding: 7px;
            vertical-align: top;
            overflow-wrap: anywhere;
        }

        th {
            background: #164E63;
            color: white;
            text-align: center;
        }

        tbody tr:nth-child(even) td {
            background: #ECFEFF;
        }

        td:first-child {
            font-weight: bold;
            text-align: center;
            background: #CFFAFE;
        }
        `;
    }

    // COLORFUL
    if (style === 'colorful') {
        return baseStyles + `
        body {
            color: #1E293B;
        }

        h1 {
            background: linear-gradient(100deg,#2563EB,#0D9488,#F59E0B);
            color: white;
            border-radius: 10px;
        }

        .info-box {
            border: 2px solid #93C5FD;
            background: #EFF6FF;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 10px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 8px 12px;
            font-size: 12px;
        }

        .info-item strong {
            color: #1E40AF;
        }

        .two-col-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 10px;
        }

        .section {
            border: 2px solid #CBD5E1;
            background: #F8FAFC;
            padding: 9px;
            border-radius: 8px;
        }

        .section h3 {
            color: white;
            background: #0D9488;
            padding: 7px;
            text-align: center;
            border-radius: 5px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
        }

        th, td {
            border: 1px solid #CBD5E1;
            padding: 7px;
            vertical-align: top;
        }

        th {
            background: #1D4ED8;
            color: white;
            text-align: center;
        }

        td:first-child {
            font-weight: bold;
            text-align: center;
            background: #FEF3C7;
            color: #92400E;
        }

        tbody tr:nth-child(even) td {
            background: #EFF6FF;
        }
        `;
    }

    // MODERN
    if (style === 'modern') {
        return baseStyles + `
        body {
            color: #1F2937;
        }

        h1 {
            color: #0F172A;
            background: linear-gradient(100deg,#E0F2FE,#DCFCE7);
            border-bottom: 4px solid #0D9488;
            border-radius: 8px;
        }

        .info-box {
            border: 1px solid #D1D5DB;
            background: #F9FAFB;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 10px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 8px 12px;
            font-size: 12px;
        }

        .info-item strong {
            color: #374151;
        }

        .two-col-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 10px;
        }

        .section {
            border: 1px solid #E5E7EB;
            background: #FFFFFF;
            padding: 9px;
            border-radius: 8px;
        }

        .section h3 {
            color: #111827;
            border-bottom: 2px solid #0D9488;
            padding-bottom: 6px;
            text-align: center;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
        }

        th, td {
            border: 1px solid #D1D5DB;
            padding: 7px;
            vertical-align: top;
        }

        th {
            background: #E2E8F0;
            color: #1F2937;
            text-align: center;
        }

        td:first-child {
            font-weight: 600;
            text-align: center;
            background: #F8FAFC;
        }
        `;
    }

    // FORMAL
    if (style === 'formal') {
        return baseStyles + `
        body {
            font-family: 'Traditional Arabic','Times New Roman',serif;
            color: #000;
            line-height: 1.5;
        }

        h1 {
            color: #000;
            border: 3px double #000;
            background: #F5F5F5;
            border-radius: 0;
        }

        .info-box {
            border: 2px double #000;
            padding: 8px;
            background: #FAFAFA;
            margin-bottom: 8px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 6px 10px;
            font-size: 14px;
        }

        .info-item strong {
            font-weight: bold;
            text-decoration: underline;
        }

        .two-col-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 8px;
        }

        .section {
            border: 2px solid #000;
            padding: 7px;
            background: #fff;
        }

        .section h3 {
            font-size: 15px;
            border-bottom: 3px double #000;
            text-align: center;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
            border: 2px solid #000;
        }

        th, td {
            border: 1.5px solid #000;
            padding: 6px;
            vertical-align: top;
        }

        th {
            background: #E8E8E8;
            color: #000;
            text-align: center;
        }

        td:first-child {
            font-weight: bold;
            text-align: center;
            background: #F5F5F5;
        }
        `;
    }

    // CLASSIC
    return baseStyles + `
        body {
            color: #000;
            font-family: 'Segoe UI',Tahoma,sans-serif;
        }

        h1 {
            color: #000;
            border: 2px solid #000;
            background: #F5F5F5;
            border-radius: 5px;
        }

        .info-box {
            border: 2px solid #000;
            padding: 6px;
            border-radius: 5px;
            margin-bottom: 6px;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2,1fr);
            gap: 5px;
            font-size: 12px;
        }

        .info-item strong {
            font-weight: bold;
        }

        .two-col-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 6px;
        }

        .section {
            border: 1.5px solid #333;
            padding: 6px;
            border-radius: 6px;
        }

        .section h3 {
            font-size: 14px;
            border-bottom: 2px solid #222;
            padding-bottom: 5px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
        }

        th, td {
            border: 1px solid #333;
            padding: 5px;
            vertical-align: top;
        }

        th {
            background: #ECECEC;
            color: #000;
            text-align: center;
        }

        td:first-child {
            font-weight: bold;
            text-align: center;
        }
    `;
}
