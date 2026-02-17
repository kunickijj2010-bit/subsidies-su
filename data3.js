// ═══════════════════ DISABILITY SUBSIDY ═══════════════════
const DIS_TAB1_HEADER = () =>
    alertBox('danger', 'Только для граждан РФ!') +
    alertBox('warning', 'Бронирование должно быть создано строго на два места: для пассажира-инвалида и сопровождающего. Другое количество мест запрещено (допускается только ребенок без места в том же PNR).') +
    alertBox('info', 'В бронирование необходимо внести элемент SSR CKIN, указывающий, что сопровождающий может путешествовать только вместе с инвалидом, с номером сегмента и номером пассажира.') +
    alertBox('warning', 'При полном или частичном возврате билета инвалида также должен быть возвращен билет сопровождающего (тариф PACSOC). Сопровождающий не принимается к перевозке без инвалида.') +
    sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_EXT);

const DIS_BOOKING_NOTE = noteBlock('warning', 'Бронирование строго на два места. Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>') +
    noteBlock('info', 'При обмене обязательно повторно вносим в endorsement справку об инвалидности для новых сегментов.');

const DIS_OVR = OVR_STANDARD;

DATA.dis_1 = {
    tab1: () => DIS_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Инвалиды 1-й группы (DIS)', 'PDSSOC', '*ADD'),
    tab2: () =>
        sectionTitle('Документы, удостоверяющие личность') + renderDocList([DOC_PASSPORT_FULL, DOC_ZAGRAN, DOC_MILITARY, DOC_TEMP_ID]) +
        sectionTitle('Дополнительно') + renderDocList([{ ...DOC_DISABILITY_MSE, text: 'Справка инвалида I группы (МСЭ или ВТЭ)' }]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории DIS', cmd: '-VOLKOV PAVEL IGOREVICH 100890+М/РФ/ПС2003886389*DIS' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PDSSOC или *ADD на трансферном' },
        { text: 'Ввод документа на льготу', cmd: 'ДЛ1*DIS/СПР1717826MOW  или  ДЛ1*DIS/УИ1717826MOW' },
        { text: 'Внесение в endorsement справки об инвалидности', cmd: '3С1П1ПРОЧ TKTT SPR MSE-2007N2055135 или 3С1П1ПРОЧ TKTT SPR VTE-2007N2055135' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/INVALID_1' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/INVALID_1' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + DIS_BOOKING_NOTE,
    tab4: () => DIS_OVR
};

DATA.dis_23 = {
    tab1: () => DIS_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Инвалиды с детства 2/3-й группы, 18+ (DIS)', 'PDSSOC', '*ADD'),
    tab2: () =>
        sectionTitle('Документы, удостоверяющие личность') + renderDocList([DOC_PASSPORT_FULL, DOC_ZAGRAN, DOC_MILITARY, DOC_TEMP_ID]) +
        sectionTitle('Дополнительно') + renderDocList([{ ...DOC_DISABILITY_MSE, text: 'Справка инвалида 2/3-й группы (МСЭ или ВТЭ)', image: 'mse_adult.jpg' }]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории DIS', cmd: '-VOLKOV PAVEL IGOREVICH 100890+М/РФ/ПС2003886389*DIS' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PDSSOC или *ADD на трансферном' },
        { text: 'Ввод документа на льготу', cmd: 'ДЛ1*DIS/СПР1717826MOW  или  ДЛ1*DIS/УИ1717826MOW' },
        { text: 'Внесение в endorsement справки об инвалидности', cmd: '3С1П1ПРОЧ TKTT SPR MSE-2007N2055135 или 3С1П1ПРОЧ TKTT SPR VTE-2007N2055135' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/INVALID_23' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/INVALID_23' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + DIS_BOOKING_NOTE,
    tab4: () => DIS_OVR
};

DATA.dis_ytr = {
    tab1: () => DIS_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Ребёнок-инвалид 12-18 (YTR)', 'PDYSOC', '*ADD'),
    tab2: () =>
        sectionTitle('Документы, удостоверяющие личность') + renderDocList([DOC_PASSPORT_FULL, DOC_ZAGRAN, DOC_MILITARY, DOC_TEMP_ID, DOC_BIRTH_CERT, DOC_BIRTH_PARENT]) +
        sectionTitle('Дополнительно') + renderDocList([{ ...DOC_DISABILITY_MSE, text: 'Справка ребёнка-инвалида (МСЭ или ВТЭ)', image: 'mse_child.png' }]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории YTR', cmd: '-VOLKOV PAVEL IGOREVICH 100910+М/РФ/ПС2003886389*YTR' },
        { text: 'Внесение обязательных элементов' },
        { text: 'Проверка тарификации', cmd: 'Код: PDYSOC или *ADD на трансферном' },
        { text: 'Ввод документа на льготу', cmd: 'ДЛ1*DIS/СПР1717826MOW  или  ДЛ1*YTR/УИ1717826MOW' },
        { text: 'Внесение в endorsement справки об инвалидности', cmd: '3С1П1ПРОЧ TKTT SPR MSE-2007N2055135 или 3С1П1ПРОЧ TKTT SPR VTE-2007N2055135' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/INVALID_CHILD' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/INVALID_CHILD' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + DIS_BOOKING_NOTE,
    tab4: () => DIS_OVR
};

DATA.dis_dcd = {
    tab1: () => DIS_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Ребёнок-инвалид 2-12 (DCD)', 'PDСSOC', '*ADD/CH..'),
    tab2: () =>
        sectionTitle('Требуемые документы') + renderDocList([DOC_ZAGRAN, DOC_BIRTH_CERT, DOC_BIRTH_PARENT]) +
        sectionTitle('Дополнительно') + renderDocList([{ ...DOC_DISABILITY_MSE, text: 'Справка ребёнка-инвалида (МСЭ или ВТЭ)', image: 'mse_child.png' }]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории DCD', cmd: '-VOLKOV PAVEL IGOREVICH 100919+М/РФ/СРIIIЕА882064*DCD' },
        { text: 'Внесение обязательных элементов' },
        { text: 'Проверка тарификации', cmd: 'Код: PDСSOC или *ADD/CH.. на трансферном' },
        { text: 'Ввод документа на льготу', cmd: 'ДЛ1*DCD/СПР1717826MOW  или  ДЛ1*DCD/УИ1717826MOW' },
        { text: 'Внесение в endorsement справки об инвалидности', cmd: '3С1П1ПРОЧ TKTT SPR MSE-2007N2055135 или 3С1П1ПРОЧ TKTT SPR VTE-2007N2055135' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/INVALID_CHILD' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/INVALID_CHILD' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + DIS_BOOKING_NOTE,
    tab4: () => DIS_OVR
};

DATA.dis_dcd_infant = {
    tab1: () => DIS_TAB1_HEADER() + sectionTitle('Код тарифа') + renderTariff('Ребёнок-инвалид с местом, до 2 лет (DCD)', 'PDСSOC', '*ADD/CH..'),
    tab2: () => DATA.dis_dcd.tab2(),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории DCD', cmd: '-VOLKOV PAVEL IGOREVICH 100925+М/РФ/СРIIIЕА882064*DCD' },
        { text: 'Внесение обязательных элементов' },
        { text: 'Проверка тарификации', cmd: 'Код: PDСSOC или *ADD/CH.. на трансферном' },
        { text: 'Ввод документа на льготу', cmd: 'ДЛ1*DCD/СПР1717826MOW  или  ДЛ1*DCD/УИ1717826MOW' },
        { text: 'Внесение в endorsement справки об инвалидности', cmd: '3С1П1ПРОЧ TKTT SPR MSE-2007N2055135 или 3С1П1ПРОЧ TKTT SPR VTE-2007N2055135' },
        { text: 'Внесение квоты', sub: [{ text: 'Проверка', cmd: 'ЛГ/ПРВ/ФДР/INVALID_CHILD' }, { text: 'Бронирование', cmd: 'ЛГ/БР/ФДР/INVALID_CHILD' }, { text: 'Просмотр', cmd: 'ЛГ/СМ' }] }
    ]) + DIS_BOOKING_NOTE,
    tab4: () => DIS_OVR
};

DATA.dis_inr = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        alertBox('info', 'Требуется предоставление документов, подтверждающих гражданство и льготу.') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_EXT) +
        sectionTitle('Код тарифа') + renderTariff('Ребёнок-инвалид без места, до 2 лет (INR)', 'PDISOC/IN00', '*ADD/IN00'),
    tab2: () =>
        sectionTitle('Требуемые документы') + renderDocList([DOC_ZAGRAN, DOC_BIRTH_CERT, DOC_BIRTH_PARENT]) +
        sectionTitle('Дополнительно') + renderDocList([{ ...DOC_DISABILITY_MSE, text: 'Справка ребёнка-инвалида (МСЭ или ВТЭ)', image: 'mse_child.png' }]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Внесение ФИО с указанием категории DCD', cmd: '-VOLKOV PAVEL IGOREVICH 100925+М/РФ/СРIIIЕА882064*DCD' },
        { text: 'Проверка тарификации', cmd: 'Код: PDISOC/IN00 или *ADD/IN00 на трансферном' },
        { text: 'Ввод документа на льготу', cmd: 'ДЛ1*DCD/СПР1717826MOW  или  ДЛ1*DCD/УИ1717826MOW' },
        { text: 'Внесение в endorsement справки об инвалидности', cmd: '3С1П2ПРОЧ TKTT SPR MSE-2007N2055135 или 3С1П2ПРОЧ TKTT SPR VTE-2007N2055135' }
    ]),
    tab4: () => DIS_OVR
};

DATA.dis_add = {
    tab1: () =>
        alertBox('danger', 'Только для граждан РФ!') +
        alertBox('warning', 'Сопровождающий должен быть совершеннолетним (18+). Не более одного сопровождающего на одного инвалида.') +
        alertBox('warning', 'Бронирование строго на два места. Сопровождающий не принимается к перевозке без инвалида. При возврате билета инвалида — также возврат билета сопровождающего.') +
        alertBox('info', 'В бронирование необходимо внести элемент SSR CKIN, указывающий, что сопровождающий может путешествовать только вместе с инвалидом, с номером сегмента и номером пассажира.') +
        sectionTitle('Субсидированные направления') + renderRoutes(ROUTES_EXT) +
        sectionTitle('Код тарифа') + renderTariff('Сопровождающий инвалида (ADD)', 'PACSOC', '*ADD'),
    tab2: () => sectionTitle('Документы, удостоверяющие личность') + renderDocList([DOC_PASSPORT_FULL, DOC_ZAGRAN, DOC_MILITARY, DOC_TEMP_ID]),
    tab3: () => sectionTitle('Процесс бронирования') + renderSteps([
        { text: 'Бронирование сегментов в классе P, в агентстве 47МОК, сеансе СУ' },
        { text: 'Внесение ФИО с указанием категории ADD', cmd: '-VOLKOV PAVEL IGOREVICH 100988+М/РФ/ПС2003886389*ADD' },
        { text: 'Внесение обязательных элементов (почта/номер телефона)' },
        { text: 'Проверка тарификации', cmd: 'Код: PACSOC или *ADD на трансферном' },
        { text: 'Ввод документа на льготу (справки инвалида)', cmd: 'ДЛ1*DIS/СПР1717826MOW  или  ДЛ1*YTR/УИ1717826MOW' },
        { text: 'Внесение элемента CKIN', cmd: '3С1П1CKINPAX MUST TRAVEL TOGETHER WITH IVANOV PETR\n\nС1-2 — номера полетных сегментов\nП1 — номер пассажира-сопровождающего\nCKIN — код запроса\nIVANOV PETR — ФИО инвалида (через пробел, без «/»)' },
        {
            text: 'Внесение квоты', sub: [
                { text: 'Проверка — сопровождающий инвалида I группы:', cmd: 'ЛГ/ПРВ/ФДР/ATTENDANT_INVALID_1' },
                { text: 'Бронирование — сопровождающий инвалида I группы:', cmd: 'ЛГ/БР/ФДР/ATTENDANT_INVALID_1' },
                { text: 'Проверка — сопровождающий ребенка-инвалида:', cmd: 'ЛГ/ПРВ/ФДР/ATTENDANT_INVALID_CHILD' },
                { text: 'Бронирование — сопровождающий ребенка-инвалида:', cmd: 'ЛГ/БР/ФДР/ATTENDANT_INVALID_CHILD' },
                { text: 'Просмотр', cmd: 'ЛГ/СМ' }
            ]
        }
    ]) +
        sectionTitle('Алгоритм выписки') +
        renderSteps([
            { text: 'Сначала оформляется билет инвалида', cmd: 'ПБ1' },
            { text: 'В ENDORSEMENTS/RESTRICTIONS сопровождающего вносим номер билета инвалида', cmd: '3С1П1ПРОЧ TKTT 5552410111523' },
            { text: 'Выписывается билет сопровождающего', cmd: 'ПБ2' }
        ]) +
        alertBox('warning', 'Оформление билетов инвалиду и сопровождающему — одновременно. Даты/рейсы должны совпадать. Регистрация — только на стойке регистрации в аэропорту.') +
        noteBlock('warning', 'Отмена квоты: <span class="cmd" style="display:inline;padding:2px 8px;">ЛГ/ОТ/ФДР</span>'),
    tab4: () => DIS_OVR
};
