// ═══════════════════ AGE-BASED SUBSIDY ═══════════════════
const AGE_TAB1_HEADER = () =>
    alertBox('danger', 'Только для граждан РФ!') +
    alertBox('info', 'Продажи с 01.01.2026 по 31.12.2026. Перевозка должна начаться не позднее 31.12.2026.') +
    sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_AGE);

DATA.age_scf = {
    tab1: () => AGE_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Женщины 55+ (SCF)', 'PCDSOC', '*ADD'),
    tab2: () => sectionTitle('Требуемые документы') + renderDocList([DOC_PASSPORT_FULL, DOC_ZAGRAN, DOC_MILITARY, DOC_TEMP_ID]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории SCF', cmd: '-VOLKOVA SVETLANA IGOREVNA 100157+Ж/РФ/ПС2003886389*SCF' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PCDSOC или *ADD на трансферном' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/ELDERLY' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/ELDERLY' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем св-во о рождении и штамп в один документ')
};

DATA.age_scm = {
    tab1: () => AGE_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Мужчины 60+ (SCM)', 'PCDSOC', '*ADD'),
    tab2: () => DATA.age_scf.tab2(),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории SCM', cmd: '-VOLKOV IVAN IGOREVICH 100157+М/РФ/ПС2003886389*SCM' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PCDSOC или *ADD на трансферном' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/ELDERLY' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/ELDERLY' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => DATA.age_scf.tab4()
};

DATA.age_yth = {
    tab1: () => AGE_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Молодёжь 12-22 (YTH/МЛА)', 'PZZSOC', '*ADD'),
    tab2: () => DATA.age_scf.tab2(),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории YTH', cmd: '-VOLKOV IVAN IGOREVICH 100110+М/РФ/ПС2003886389*YTH' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PZZSOC или *ADD на трансферном' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/YOUTH' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/YOUTH' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => DATA.age_scf.tab4()
};

DATA.age_cnn = {
    tab1: () => AGE_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Сопровождаемые дети 2-12 (CNN/РБГ)', 'PCHSOC', '*ADD/CH..'),
    tab2: () => sectionTitle('Требуемые документы') + renderDocList([DOC_BIRTH_CERT, DOC_BIRTH_PARENT, DOC_ZAGRAN]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории CNN/РБГ', cmd: '-VOLKOV IVAN IGOREVICH 100120+М/РФ/СРIIIЕА882064*РБГ' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PCHSOC или *ADD/CH.. на трансферном' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/CHILD' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/CHILD' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => DATA.age_scf.tab4()
};

DATA.age_cnn_infant = {
    tab1: () => AGE_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Младенцы с местом (CNN/РБГ)', 'PCHSOC', '*ADD/CH..'),
    tab2: () => DATA.age_cnn.tab2(),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории CNN/РБГ', cmd: '-VOLKOV IVAN IGOREVICH 100125+М/РФ/СРIIIЕА882064*РБГ' },
        { text: 'Внесение обязательных элементов' },
        { text: 'Проверка тарификации', cmd: 'Код: PCHSOC или *ADD/CH.. на трансферном' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/CHILD' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/CHILD' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => DATA.age_scf.tab4()
};

DATA.age_inf = {
    tab1: () => AGE_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Младенцы без места (INF/РМГ)', 'P..SOC/IN00', '*ADD/IN00'),
    tab2: () => DATA.age_cnn.tab2(),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Внесение ФИО с указанием категории РМГ', cmd: '-VOLKOV PAVEL IGOREVICH 100825+М/РФ/СРIIIЕА882064*INF' },
        { text: 'Проверка тарификации', cmd: 'Код: P..SOC/IN00 или *ADD/IN00 на трансферном' }
    ]),
    tab4: () => DATA.age_scf.tab4()
};

// ═══════════════════ FAMILY (МНОГОДЕТНОСТЬ) ═══════════════════
DATA.family_adr = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        alertBox('warning', 'В поле ENDORSEMENTS/RESTRICTIONS вносится номер удостоверения многодетной семьи и срок его действия.') +
        alertBox('info', 'Для оформления перевозки должно быть представлено действующее на дату вылета по каждому участку перевозки удостоверение многодетной семьи установленного (нового) образца. Электронный документ — распечатанная копия, заверенная органом социальной защиты. Удостоверение действует до достижения старшим ребёнком 18 лет.') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_EXT) +
        sectionTitle('Код тарифа') + renderTariff('Многодетные семьи (ADR)', 'PMCSOC', '*ADD'),
    tab2: () =>
        sectionTitle('Документы, удостоверяющие личность') +
        renderDocList([DOC_PASSPORT_FULL, DOC_ZAGRAN, DOC_MILITARY, DOC_TEMP_ID, DOC_BIRTH_CERT, DOC_BIRTH_PARENT]) +
        sectionTitle('Дополнительно') +
        renderDocList([DOC_FAMILY_CERT]),
    tab3: () =>
        sectionTitle('Процесс бронирования') + renderSteps([
            { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
            { text: 'Внесение ФИО с указанием категории ADR', cmd: '-VOLKOVA SVETLANA IGOREVNA 100192+Ж/РФ/ПС2003886389*ADR' },
            { text: 'Внесение обязательных элементов (почта/номер телефона)' },
            { text: 'Ввод документа на льготу — номер удостоверения', cmd: 'ДЛ1*ADR/УД527809' },
            { text: 'Внесение в endorsement номера удостоверения и срока действия', cmd: '3С1П1ПРОЧ TKTT MNO 527809 DEIST 15SEP29' },
            { text: 'Проверка тарификации', cmd: 'Код: PMCSOC или *ADD на трансферном' },
            { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/LARGE' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/LARGE' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
        ]) +
        noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>') +
        noteBlock('info', 'При переоформлении обязательно повторно вносим endorsement (номер удостоверения + срок действия)!'),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем паспорт и удостоверение о многодетности в один документ (или св-во о рождении и штамп)')
};

// ═══════════════════ UMNR (НЕСОПРОВОЖДАЕМЫЕ ДЕТИ) ═══════════════════
DATA.umnr_yth = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_EXT) +
        sectionTitle('Код тарифа') + renderTariff('Несопровождаемый ребёнок 5-12 (YTH)', 'PZZSOC', '*ADD'),
    tab2: () => sectionTitle('Требуемые документы') + renderDocList([DOC_BIRTH_CERT, DOC_BIRTH_PARENT, DOC_ZAGRAN]),
    tab3: () =>
        sectionTitle('Процесс бронирования') + renderSteps([
            { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
            { text: 'Внесение ФИО с указанием категории YTH', cmd: '-VOLKOV PAVEL IGOREVICH 100816+М/РФ/СРIIIЕА882064*YTH' },
            { text: 'Внесение обязательных элементов (почта/номер телефона)' },
            { text: 'Проверка тарификации', cmd: 'Код: PZZSOC или *ADD на трансферном' },
            {
                text: 'Внесение ремарок о контактных лицах + запрос и бронирование услуги UMNR', sub: [
                    { text: 'Внесение SSR запроса на UMNR с номером документа и датой выдачи', cmd: '3С1П1РБСП/688902774 200525' },
                    { text: 'Ремарка: имя, возраст, пол, язык общения ребёнка', cmd: '3С1П1ПРОЧ KOZLOV/PAVEL MALE AGED 10 YEARS RUSSIAN SPEAKING' },
                    { text: 'Ремарка: контактное лицо в пункте отправления (провожающий)', cmd: '3С1П1ПРОЧ KOZLOVA/MRS 10 THE STREET PUSHKIN OX10 8HY PHONE 79978276617 WILL ESCORT TO SVO' },
                    { text: 'Ремарка: контактное лицо в пункте прибытия (встречающий)', cmd: '3С1П1ПРОЧ KOZLOV/MR OREGO CENTRAL ATH FONE 8872838881 WILL MEET ON ARRIVAL' }
                ]
            },
            { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/CHILD' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/CHILD' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
        ]) +
        noteBlock('warning', 'Если в одну сторону ребенок летит с сопровождением, а в другую — без, следует оформить два отдельных билета (PCHSOC и PZZSOC)') +
        noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => OVR_STANDARD + noteBlock('info', 'Объединяем св-во о рождении и штамп в один документ')
};
