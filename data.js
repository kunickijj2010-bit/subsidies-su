// ═══════════════════ ROUTES DATA ═══════════════════
const ROUTES_DFO = ['MOW-VVO', 'MOW-PKC', 'MOW-KHV', 'MOW-UUS', 'MOW-GDX', 'MOW-YKS', 'MOW-DYR', 'MOW-BQS', 'MOW-UUD', 'KHV-GDX', 'KHV-PKC', 'KHV-UUS', 'VVO-PKC', 'VVO-UUS', 'VVO-DYR', 'VVO-LED'];
const ROUTES_AGE = ['MOW-VVO', 'MOW-PKC', 'MOW-KHV', 'MOW-UUS', 'MOW-GDX', 'MOW-YKS', 'MOW-DYR', 'MOW-BQS', 'MOW-UUD', 'MOW-RGK', 'LED-IKT', 'LED-VVO', 'KHV-GDX', 'KHV-OVB', 'KHV-VVO', 'KHV-KJA', 'KHV-PKC', 'KHV-IKT', 'KHV-UUS', 'KJA-BQS', 'VVO-PKC', 'VVO-UUS'];
const ROUTES_EXT = ROUTES_AGE; // same for family, umnr, disability

const DFO_REGIONS = [
    ['Амурская область', '28'], ['Республика Бурятия', '3'], ['Еврейская автономная область', '79'],
    ['Забайкальский край', '75'], ['Камчатский край', '41'], ['Магаданская область', '49'],
    ['Приморский край', '25'], ['Республика Саха (Якутия)', '14'], ['Сахалинская область', '65'],
    ['Хабаровский край', '27'], ['Чукотский автономный округ', '87']
];

// ═══════════════════ HELPER RENDERERS ═══════════════════
function renderRoutes(routes) {
    return '<div class="route-grid">' + routes.map(r => `<span class="route-tag">${r}</span>`).join('') + '</div>';
}

function renderRegions() {
    let h = '<table class="region-table"><thead><tr><th>Субъект</th><th>Код</th></tr></thead><tbody>';
    DFO_REGIONS.forEach(r => h += `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`);
    return h + '</tbody></table>';
}

function renderTariff(label, code, transfer) {
    return `<div class="tariff-block"><div class="tariff-label">${label}</div><div class="tariff-code">${code}</div><div class="tariff-note">на трансферном: ${transfer}</div></div>`;
}

function renderDocList(items) {
    return '<ul class="doc-list">' + items.map(i => {
        let content = '';
        if (typeof i === 'object') {
            content += i.text;
            if (i.note) content += `<span class="doc-note">${i.note}</span>`;
            // Support multiple images via 'images' array, or single via 'image'
            const imgs = i.images || (i.image ? [i.image] : []);
            if (imgs.length) {
                content += '<div class="doc-images-row">' + imgs.map(src =>
                    `<div class="doc-image-container"><img src="${src}" class="doc-image" loading="lazy" alt="Пример документа"></div>`
                ).join('') + '</div>';
            }
        } else {
            content += i;
        }
        return `<li>${content}</li>`;
    }).join('') + '</ul>';
}

function renderSteps(items) {
    let h = '<ol class="step-list">';
    items.forEach(s => {
        h += '<li>' + s.text;
        if (s.cmd) h += `<div class="cmd">${s.cmd}</div>`;
        if (s.sub) {
            h += '<ul class="sub-steps">';
            s.sub.forEach(ss => h += `<li>${ss.text}${ss.cmd ? '<div class="cmd">' + ss.cmd + '</div>' : ''}</li>`);
            h += '</ul>';
        }
        h += '</li>';
    });
    return h + '</ol>';
}

function alertBox(type, text) { return `<div class="alert alert-${type}">${text}</div>`; }
function noteBlock(type, text) { return `<div class="note-block note-${type}">${text}</div>`; }
function sectionTitle(t) { return `<div class="section-title">${t}</div>`; }

// ═══════════════════ DOCUMENT TEMPLATES ═══════════════════
// (Passport placeholder removed — using real passport_rf.jpg)
const PLACEHOLDER_ZAGRAN = 'https://placehold.co/400x560/ef4444/ffffff.png?text=Zagran+Passport&font=roboto';
const PLACEHOLDER_BIRTH = 'https://placehold.co/400x560/10b981/ffffff.png?text=Birth+Certificate&font=roboto';
// (Form 8 placeholder removed — using real form8_reg.png)
// (Military placeholder removed — using real military_id.jpg)
const PLACEHOLDER_FAMILY = 'https://placehold.co/400x560/be185d/ffffff.png?text=Large+Family+Cert&font=roboto';
const PLACEHOLDER_DISABILITY = 'https://placehold.co/400x280/ec4899/ffffff.png?text=Disability+Cert+(MSE)&font=roboto';

const DOC_PASSPORT_FULL = { text: 'Общегражданский паспорт гражданина РФ', image: 'passport_rf.jpg' };
const DOC_ZAGRAN = { text: 'Заграничный паспорт гражданина РФ', image: 'zagran_passport.jpg' };
const DOC_MILITARY = { text: 'Удостоверение личности военнослужащего / военный билет с документом, подтверждающим гражданство РФ', image: 'military_id.jpg' };
const DOC_TEMP_ID = { text: 'Временное удостоверение личности гражданина РФ (при утрате/замене паспорта)', note: 'Если временное удостоверение выдано в связи с утратой/хищением паспорта — оформление перевозки возможно только до указанного места жительства (при условии, что направление входит в перечень субсидируемых маршрутов). Если в графе «Адрес места жительства» не отмечен правильный вариант — документ не подтверждает регистрацию.' };

const DOC_FAMILY_CERT = { text: 'Удостоверение многодетной семьи установленного образца', note: 'Действующее на дату вылета. Электронный документ должен быть распечатан и заверен. Обязательно указан срок действия.', image: 'family_cert.jpg' };
const DOC_DISABILITY_MSE = { text: 'Справка об инвалидности (МСЭ или ВТЭ)', note: 'Действующая на дату вылета по последнему участку. Обязательно указан срок действия.', image: PLACEHOLDER_DISABILITY };

const DOC_PASSPORT_DFO = { text: 'Общегражданский паспорт гражданина РФ с отметкой о регистрации по месту жительства в ДФО', image: 'passport_rf.jpg' };
const DOC_TEMP_ID_DFO = { text: 'Временное удостоверение личности гражданина РФ (при утрате/замене паспорта)', note: 'Оформление перевозки возможно только до указанного во временном удостоверении места жительства, при условии что направление входит в перечень субсидируемых маршрутов. Если в графе «Адрес места жительства (места пребывания)» не отмечен (не подчеркнут) правильный вариант — документ не подтверждает регистрацию по месту жительства.' };

// Compound documents need slightly different handling or just showing the main one
const DOC_BIRTH_CERT_DFO = { text: 'Свидетельство о рождении с отметкой о гражданстве РФ (штамп с обратной стороны, печать МВД) + свидетельство о регистрации по месту жительства в ДФО по форме № 8', images: ['form8_reg.png', 'birth_cert_stamp.jpg'] };
const DOC_BIRTH_PARENT_DFO = { text: 'Свидетельство о рождении (если сведения внесены в паспорт РФ родителя, заверены должностным лицом и печатью МВД) + свидетельство о регистрации по месту жительства в ДФО по форме № 8', images: ['form8_reg.png', 'passport_children.jpg'] };
const DOC_ZAGRAN_DFO = { text: 'Заграничный паспорт + свидетельство о регистрации по месту жительства в ДФО по форме № 8', images: ['zagran_passport.jpg', 'form8_reg.png'] };

const DOC_BIRTH_CERT = { text: 'Свидетельство о рождении с отметкой о гражданстве РФ (штамп с обратной стороны, печать МВД)', image: 'birth_cert_stamp.jpg' };
const DOC_BIRTH_PARENT = { text: 'Свидетельство о рождении (если сведения о ребёнке внесены в паспорт РФ родителя, заверены должностным лицом и печатью МВД)', image: 'passport_children.jpg' };

const OVR_STANDARD = `<p>После выписки билетов направляем документы на почту:</p><div class="cmd">OVR@AVIA-CENTR.RU</div><p>Скрипт для отправки: <strong>«Документы по субсидиям SU для ОВР»</strong></p>` +
    sectionTitle('Формат предоставления документов') +
    '<ul class="doc-list"><li>Название документа — номер билета без префикса (555)</li><li>Один билет — один документ</li><li>В письме указываем номера билетов</li></ul>';

// ═══════════════════ DATA PER CATEGORY ═══════════════════
const DATA = {};

// ──────────── DFO: STR (Adults) ────────────
DATA.dfo_str = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        alertBox('warning', 'Бронирование и оформление авиабилетов возможно только на перевозку, начинающуюся не позднее 6 месяцев с даты бронирования. Данное ограничение также должно соблюдаться при добровольных изменениях в авиабилетах.') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_DFO) +
        sectionTitle('Код тарифа') + renderTariff('Взрослые с пропиской ДФО (STR)', 'PSOCDO', '*ADD') +
        sectionTitle('Коды регионов ДФО') + renderRegions(),
    tab2: () =>
        sectionTitle('Требуемые документы') +
        renderDocList([DOC_PASSPORT_DFO, DOC_TEMP_ID_DFO]),
    tab3: () =>
        sectionTitle('Процесс бронирования') +
        renderSteps([
            { text: 'Бронирование сегментов по субсидированному маршруту в классе P, в агентстве 47МОК, сеансе СУ' },
            { text: 'Внесение ФИО пассажира на латинице с указанием категории STR', cmd: '-VOLKOV PAVEL IGOREVICH 100187+М/РФ/ПС2003886389*STR' },
            { text: 'Внесение обязательных элементов (почта/номер телефона)' },
            { text: 'Проверка тарификации', cmd: 'Код тарифа: PSOCDO или *ADD на трансферном' },
            { text: 'Внесение ремарки о месте и регионе прописки', cmd: '3П1ПРОЧ RESIDENCE 41 ПЕТРОПАВЛОВСК КАМЧАТСКИЙ' },
            {
                text: 'Внесение квоты', sub: [
                    { text: 'Проверка наличия', cmd: 'ЛГ/ПРВ/ФДР/RESIDENT_DFO' },
                    { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/RESIDENT_DFO' },
                    { text: 'Просмотр забронированной квоты', cmd: 'ЛГ/СМ' }
                ]
            }
        ]) +
        noteBlock('warning', 'Если нужно отменить квоту (до выписки билетов) — <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () =>
        OVR_STANDARD +
        noteBlock('info', 'Объединяем паспорт и прописку в один документ')
};

// ──────────── DFO: STR child (Unaccompanied 5-12) ────────────
DATA.dfo_str_child = {
    tab1: () => DATA.dfo_str.tab1(),
    tab2: () =>
        sectionTitle('Требуемые документы') +
        renderDocList([DOC_BIRTH_CERT_DFO, DOC_BIRTH_PARENT_DFO, DOC_ZAGRAN_DFO]),
    tab3: () =>
        sectionTitle('Процесс бронирования') +
        renderSteps([
            { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
            { text: 'Внесение ФИО пассажира с указанием категории STR', cmd: '-VOLKOV PAVEL IGOREVICH 100816+М/РФ/СРIIIЕА882064*STR' },
            { text: 'Внесение обязательных элементов (почта/номер телефона)' },
            { text: 'Проверка тарификации', cmd: 'Код: PSOCDO или *ADD на трансферном' },
            { text: 'Внесение ремарки о прописке', cmd: '3П1ПРОЧ RESIDENCE 41 ПЕТРОПАВЛОВСК КАМЧАТСКИЙ' },
            {
                text: 'Внесение ремарок о контактных лицах + запрос и бронирование услуги UMNR', sub: [
                    { text: 'Внесение SSR запроса на UMNR с номером документа и датой выдачи', cmd: '3С1П1РБСП/688902774 200525' },
                    { text: 'Ремарка: имя, возраст, пол, язык общения ребёнка', cmd: '3С1П1ПРОЧ KOZLOV/PAVEL MALE AGED 10 YEARS RUSSIAN SPEAKING' },
                    { text: 'Ремарка: контактное лицо в пункте отправления (провожающий)', cmd: '3С1П1ПРОЧ KOZLOVA/MRS 10 THE STREET PUSHKIN OX10 8HY PHONE 79978276617 WILL ESCORT TO SVO' },
                    { text: 'Ремарка: контактное лицо в пункте прибытия (встречающий)', cmd: '3С1П1ПРОЧ KOZLOV/MR OREGO CENTRAL ATH FONE 8872838881 WILL MEET ON ARRIVAL' }
                ]
            },
            {
                text: 'Внесение квоты', sub: [
                    { text: 'Проверка наличия', cmd: 'ЛГ/ПРВ/ФДР/CHILD' },
                    { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/CHILD' },
                    { text: 'Просмотр квоты', cmd: 'ЛГ/СМ' }
                ]
            }
        ]) +
        noteBlock('warning', 'Если в одну сторону ребенок летит с сопровождением, а в другую — без, следует оформить два отдельных билета (PCHSOC и PSOCDO)') +
        noteBlock('warning', 'Отмена квоты (до выписки): <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем св-во о рождении и штамп в один документ')
};

// ──────────── DFO: CHR (accompanied child 2-12) ────────────
DATA.dfo_chr = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        alertBox('warning', 'Бронирование и оформление авиабилетов возможно только на перевозку, начинающуюся не позднее 6 месяцев с даты бронирования.') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_DFO) +
        sectionTitle('Код тарифа') + renderTariff('Сопровождаемые дети 2-12 с пропиской ДФО (CHR)', 'PCHSOCDO', '*ADD/CH..') +
        sectionTitle('Коды регионов ДФО') + renderRegions(),
    tab2: () => sectionTitle('Требуемые документы') + renderDocList([DOC_BIRTH_CERT_DFO, DOC_BIRTH_PARENT_DFO, DOC_ZAGRAN_DFO]),
    tab3: () =>
        sectionTitle('Процесс бронирования') +
        renderSteps([
            { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
            { text: 'Внесение ФИО с указанием категории CHR', cmd: '-VOLKOV PAVEL IGOREVICH 100118+М/РФ/СРIIIЕА882064*CHR' },
            { text: 'Внесение обязательных элементов (почта/номер телефона)' },
            { text: 'Проверка тарификации', cmd: 'Код: PCHSOCDO или *ADD/CH.. на трансферном' },
            { text: 'Внесение ремарки о прописке', cmd: '3П1ПРОЧ RESIDENCE 41 ПЕТРОПАВЛОВСК КАМЧАТСКИЙ' },
            {
                text: 'Внесение квоты', sub: [
                    { text: 'Проверка наличия', cmd: 'ЛГ/ПРВ/ФДР/CHILD' },
                    { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/CHILD' },
                    { text: 'Просмотр квоты', cmd: 'ЛГ/СМ' }
                ]
            }
        ]) +
        noteBlock('warning', 'Отмена квоты (до выписки): <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем св-во о рождении и штамп в один документ')
};

// ──────────── DFO: CHR infant with seat ────────────
DATA.dfo_chr_infant = {
    tab1: () => DATA.dfo_chr.tab1(),
    tab2: () => DATA.dfo_chr.tab2(),
    tab3: () =>
        sectionTitle('Процесс бронирования') +
        renderSteps([
            { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
            { text: 'Внесение ФИО с указанием категории CHR', cmd: '-VOLKOV PAVEL IGOREVICH 100825+М/РФ/СРIIIЕА882064*CHR' },
            { text: 'Внесение обязательных элементов (почта/номер телефона)' },
            { text: 'Проверка тарификации', cmd: 'Код: PCHSOCDO или *ADD/CH.. на трансферном' },
            { text: 'Внесение ремарки о прописке', cmd: '3П1ПРОЧ RESIDENCE 41 ПЕТРОПАВЛОВСК КАМЧАТСКИЙ' },
            {
                text: 'Внесение квоты', sub: [
                    { text: 'Проверка наличия', cmd: 'ЛГ/ПРВ/ФДР/CHILD' },
                    { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/CHILD' },
                    { text: 'Просмотр квоты', cmd: 'ЛГ/СМ' }
                ]
            }
        ]) +
        noteBlock('warning', 'Отмена квоты (до выписки): <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем св-во о рождении и штамп в один документ')
};

// ──────────── DFO: INF (infant no seat) ────────────
DATA.dfo_inf = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        alertBox('warning', 'Бронирование возможно только на перевозку, начинающуюся не позднее 6 месяцев с даты бронирования.') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_DFO) +
        sectionTitle('Код тарифа') + renderTariff('Младенцы без места (INF/РМГ)', 'PSOCDO/IN00', '*ADD/IN00') +
        sectionTitle('Коды регионов ДФО') + renderRegions(),
    tab2: () => sectionTitle('Требуемые документы') + renderDocList([DOC_BIRTH_CERT_DFO, DOC_BIRTH_PARENT_DFO, DOC_ZAGRAN_DFO]),
    tab3: () =>
        sectionTitle('Процесс бронирования') +
        renderSteps([
            { text: 'Внесение ФИО пассажира с указанием категории РМГ', cmd: '-VOLKOV PAVEL IGOREVICH 100825+М/РФ/СРIIIЕА882064*INF' },
            { text: 'Проверка тарификации', cmd: 'Код: PSOCDO/IN00 или *ADD/IN00 на трансферном' }
        ]),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем св-во о рождении и штамп в один документ')
};
