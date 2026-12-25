// plz start work
const uiTranslations = {
    ru: {
        title: "▲ АРХИВ ЛИМИНАЛИС // v3.01.6",
        status: "СТАТУС: СОЕДИНЕНИЕ ЗАЩИЩЕНО",
        warning: "ВНИМАНИЕ: Данный архив содержит конфиденциальную информацию о пространствах Фористуры. Использовать строго для выживания гражданских лиц.",
        searchLabel: "> СИСТЕМА ПОИСКА:",
        searchPlaceholder: "при поиске вводите ID или наименование",
        categoryLabel: "КАТЕГОРИЯ:",
        catAll: "ВСЕ ДАННЫЕ",
        catMainLevels: "ОСНОВНЫЕ ЛИМИНАЛИ (lim_num)",
        catOtherLevels: "ОСТАЛЬНЫЕ ЛИМИНАЛИ (lim_num)",
        catEntities: "ОРГАНИЗМЫ (org_kin_spec)",
        catObjects: "ЯВЛЕНИЯ (phen_num)",
        descTitle: "Описание:",
        tipsTitle: "Советы:",
        floraTitle: "Биосфера:",
        POItitle: "Особые структуры:",
        noResults: "[ОШИБКА: ИНФОРМАЦИЯ НЕ НАЙДЕНА (404)]",
        footer: "Собственность НИЗФА (Национальное Исследование Запредельного и Фористуральная Администрация) © 2001-2026. Проходим сквозь слои реальности.",
        // Новые переводы для внутреннего квадратика:
        characteristic: "[ХАРАКТЕРИСТИКА]",
        behavior: "[СТАТУС ПОВЕДЕНИЯ]",
        archiveStatus: "[АРХИВ НИЗФА]",
        archiveAvailable: "ДОСТУПЕН",
        catForum: "ПРОТОКОЛЫ СВЯЗИ",
        catSatellite: "СПУТНИКИ (lim_num-let)",
        glossaryBtn: "[СПРАВКА / ГЛОССАРИЙ]",
        glossaryTitle: "▲ ТЕХНИЧЕСКИЙ ГЛОССАРИЙ НИЗФА // СПРАВОЧНЫЙ МАТЕРИАЛ",
        glossaryData: `
            <div class="archive-card mechanical">
                <h3 class="item-title" style="color: #39ff14; border-bottom: 1px dashed #39ff14; padding-bottom: 5px;">1. ПРОСТРАНСТВЕННЫЙ ШОВ (Spatial Seam)</h3>
                <p class="item-desc" style="margin-top: 10px;">Физический феномен наложения двух и более бесконечных неэвклидовых Лиминалей. Поскольку пространства Фористуры не имеют чётких внешних границ, их пересечение происходит изнутри — путём 'истончения' локальной структуры (например, когда бетонные коридоры плавно замещаются обоями Януса). Зоны швов крайне нестабильны.</p>
            </div>
            <div class="archive-card mechanical" style="margin-top: 20px;">
                <h3 class="item-title" style="color: #39ff14; border-bottom: 1px dashed #39ff14; padding-bottom: 5px;">2. ЛИМИНАЛЬ-СПУТНИК (Satellite Liminality)</h3>
                <p class="item-desc" style="margin-top: 10px;">Ограниченное или полуразрушенное подпространство, запертое внутри 'гравитационного ядра' крупного Основного уровня. Спутники движутся по аномальным замкнутым орбитам, из-за чего точки перехода (сближения орбит) открываются и исчезают строго циклически, подчиняясь внутреннему 'дню' родительской Лиминали.</p>
            </div>
            <div class="archive-card mechanical" style="margin-top: 20px;">
                <h3 class="item-title" style="color: #39ff14; border-bottom: 1px dashed #39ff14; padding-bottom: 5px;">3. НЕЭВКЛИДОВА ГЕОМЕТРИЯ (Non-Euclidean Topology)</h3>
                <p class="item-desc" style="margin-top: 10px;">Критическое искажение трёхмерного пространства, при котором прямые линии могут замыкаться в кольца, углы комнат не равны 90 градусам, а движение вперёд по прямому коридору способно вернуть субъекта в точку старта. Навигация без специализированных приборов НЗФА категорически не рекомендуется.</p>
            </div>
        `
    },
    en: {
        title: "▲ THE LIMINALIS ARCHIVE // v3.01.6",
        status: "STATUS: ENCRYPTED CONNECTION",
        warning: "WARNING: This archive contains classified information regarding the Foristurality. Use strictly for civilian survival protocols.",
        searchLabel: "> SEARCH SYSTEM:",
        searchPlaceholder: "while searching please type an ID or the name",
        categoryLabel: "CATEGORY:",
        catAll: "ALL DATA",
        catMainLevels: "THE MAIN LIMINALITIES (lim_num)",
        catOtherLevels: "THE OTHER LIMINALITIES (lim_num)",
        catEntities: "ORGANISMS (org_kin_spec)",
        catObjects: "PHENOMENA (phen_num)",
        descTitle: "Description:",
        tipsTitle: "Tips:",
        floraTitle: "Biosphere:",
        POItitle: "Special Structures:",
        noResults: "[ERROR: DATA NOT FOUND (404)]",
        footer: "Property of NESBFA (National Exploring of Something Beyond and Foristuality Administration) © 2001-2026. Going through the layers of Reality",
        characteristic: "[CHARACTERISTICS]",
        behavior: "[BEHAVIOR STATUS]",
        archiveStatus: "[NESBFA ARCHIVE]",
        archiveAvailable: "AVAILABLE",
        catForum: "COMMUNICATION LOGS",
        catSatellite: "SATELLITES (lim_num-let)",
          glossaryBtn: "[NESBFA GLOSSARY]",
        glossaryTitle: "▲ NESBFA TECHNICAL GLOSSARY // REFERENCE MATERIAL",
        glossaryData: `
            <div class="archive-card mechanical">
                <h3 class="item-title" style="color: #39ff14; border-bottom: 1px dashed #39ff14; padding-bottom: 5px;">1. SPATIAL SEAM</h3>
                <p class="item-desc" style="margin-top: 10px;">A physical phenomenon where two or more infinite non-Euclidean Liminalities overlap. Since the spaces of Foristurality lack definitive outer boundaries, their collision occurs from within—via the 'thinning' of the local environment (e.g., when concrete walls gradually warp into Janus wallpaper). Seam zones are highly volatile.</p>
            </div>
            <div class="archive-card mechanical" style="margin-top: 20px;">
                <h3 class="item-title" style="color: #39ff14; border-bottom: 1px dashed #39ff14; padding-bottom: 5px;">2. SATELLITE LIMINALITY</h3>
                <p class="item-desc" style="margin-top: 10px;">A bounded or dilapidated subspace locked within the 'gravitational core' of a massive Main Level. Satellites move along anomalous closed orbits, causing transition vectors (orbital approaches) to open and collapse cyclically, guided by the internal 'day' of the parent Liminality.</p>
            </div>
            <div class="archive-card mechanical" style="margin-top: 20px;">
                <h3 class="item-title" style="color: #39ff14; border-bottom: 1px dashed #39ff14; padding-bottom: 5px;">3. NON-EUCLIDEAN TOPOLOGY</h3>
                <p class="item-desc" style="margin-top: 10px;">A critical distortion of three-dimensional space where straight lines can loop into rings, room corners do not equal 90 degrees, and moving straight down a hallway can return a subject to their starting position. Navigation without specialized NBFA instruments is strictly prohibited.</p>
            </div>
    `
    }
};


const backroomsDatabase = [
    {
        id: "LIM_0001",
        type: "liminalityM",
        hazard: "CLASS 1-E",
        image: "images/Janus-New.jpg", 
        structureImages: [
            "images/Janus-Elevator.jpg",
            "images/JanusRenderRemade.png",
            "images/Janus-SmallGap.jpg"
            ],
        translations: {
            ru: {
                title: "ЯНУС",
                description: "Янус представляет собой бесконечное скопление помещений и галерей, напоминающих интерьеры торговых центров. Пол выложен белой плиткой, а гипсокартонные стены окрашены в пастельные тона: голубой, зелёный, розовый и белый (последний встречается чаще всего). Потолок состоит из белых плит типа «Армстронг», периодически прерывающихся люминесцентными лампами дневного света. Вдоль основных галерей расположены пустые помещения со стеклянными витринами. На большинстве стёкол нанесены объявления «Сдаётся в аренду!» с замазанным ниже номером телефона, по которому невозможно дозвониться. Изредка в галереях встречаются проходы с двустворчатыми дверями, ведущими в служебные коридоры без витрин. В этих коридорах можно обнаружить разрозненные предметы мебели, которые, предположительно, являются «дублированными» (см. Phen_0002). Под потолком Януса размещены белые громкоговорители, транслирующие неестественную музыку — от монотонного коричневого шума до искажённых попыток имитации классических симфоний XVIII-XIX веков. Здесь же встречаются таблички «Выход», которые на деле лишь уводят странников глубже в пространство, а также радиаторы отопления, стабильно поддерживающие температуру воздуха около +20 ℃ (+68 ℉). Точная площадь Януса неизвестна, однако по оценкам она составляет от 200 до 300 миллионов квадратных миль.",
                tips: "Если вы оказались здесь в группе, то советуется не расходиться и всегда держаться вместе, ведь здесь очень просто заблудиться. Если вы встретите копии табличек экстренного выхода - не следуйте за ними. Они вас уведут лишь в более глубокие части Януса, играясь с вашим желанием покинуть его. Вместо этого, сохраняя спокойствие, просто идите. Рано или поздно, вы сможете найти Пространственный Шов (см. Phen_0003) между Янусом и Этернитасом. Вы также можете воспользоваться дверьми Януса в тёмных комнатах. Рано или поздно, вы войдёте в Янус-А. Если-же вы попытаетесь пролезть через потолок, то вы войдёте в Янус-Б.",
                biosphere: "Биосфера Януса включает в себя только животных, а именно редких Electrofagus Mimicus, известных также как просто «Электрофаги», и не менее редких экземпляров Observator Obscurus, обитающих в узких, тёмных щелях Януса. Кроме них, в Янусе очень редко люди находили других животных, которые переходили с одной Лиминали в другую через Пространственные швы (см. Phen_0003). Растения и грибы здесь отсутствуют из-за отсутствия растительной почвы.",
                structures: "В список особых «Достопримечательностей» Януса входят несколько локаций. В их список входят такие места, как коридоры с «дублированными» лифтами (см. Phen_0002), которые не работают, комната в центре, у которой есть сооружение, похожее на фонтан и состоящее из серого мрамора, попытки воссоздать мебельные магазины, которые выглядят неправильно, проходы с надписями об аренде с замазанными номерами, и колоссальные комнаты с узкими проходами, у которых есть перила.",
                hazardClass: "Обычно пустой, имеющий малое население животными организмами, не сильно опасными для человека. Имеются особые структуры. Выход и вход является простым."
            },
            en: {
                title: "JANUS",
                description: "Janus consists of an endless cluster of rooms and galleries resembling the interiors of shopping malls. The floor is laid with white tiles, while the drywall partitions are painted in pastel shades of blue, green, pink, and white—with white being the most prevalent. The ceiling is composed of white Armstrong tiles, periodically interrupted by fluorescent tube lights. Along the main galleries lie empty rooms with glass storefronts. Most of the windows bear 'For Lease!' signs with a smeared-out phone number underneath that cannot be dialed. Occasionally, double-door passages in the galleries lead into windowless service corridors. Within these corridors, scattered pieces of furniture can be found, which are presumed to be 'duplicated' (see Phen_0002). White loudspeakers mounted throughout Janus broadcast unnatural music, ranging from monotonous brown noise to distorted attempts at recreating 18th- or 19th-century classical symphonies. 'Exit' signs are also present, though in reality they only lead wanderers deeper into Janus, alongside radiators that steadily maintain the ambient temperature at around +20 ℃ (+68 ℉). The true size of Janus is unknown, though it is estimated to be roughly 200 to 300 million square miles.",
                tips: "If you find yourself here as part of a group, it is advised that you stay together; it is very easy to get lost in this place. Should you come across replicas of emergency exit signs, do not follow them. They will only lead you deeper into the recesses of Janus, preying upon your desire to escape. Instead, remain calm and simply keep moving. Sooner or later, you may discover a Spatial Seam (see Phen_0003) between Janus and Eternitas. You may also make use of the doors found within the dark rooms of Janus. Eventually, you will enter Janus-A. If, however, you attempt to climb through the ceiling, you will enter Janus-B.",
                biosphere: "The biosphere of Janus consists exclusively of animals—specifically, the rare *Electrofagus Mimicus* (commonly known as «Electrophages») and the equally rare *Observator Obscurus*, which inhabit the narrow, dark crevices of Janus. Beyond these, humans have very occasionally encountered other animals on Janus that migrated from one Liminality to another via Spatial Seams (see Phen_0003). Plants and fungi are absent here, owing to the lack of soil capable of supporting vegetation.",
                structures: "Janus’s list of notable «attractions» includes several locations. These consist of areas such as corridors featuring duplicated elevators (see Phen_0002) that are non-functional; a central room containing a fountain-like structure made of gray marble; attempts to recreate furniture stores that appear «off» or incorrect; passageways with «for rent» signs where the phone numbers have been obscured; and colossal rooms containing narrow walkways equipped with railings.",
                hazardClass: "Usually empty, with a sparse population of animal organisms that pose no significant danger to humans. There are specific structures present. Entry and exit are straightforward."
            }
        }
    },
          {
    id: "LIM_0001-A",
    type: "satellite",
    hazard: "CLASS 3-E",
    image: "images/Janus-A-New.png",
    structureImages: [
     "images/JanusAB-Bridge.jpg"
    ],
    translations: {
    ru: {
        title: "ЯНУС-А",
        description: "Янус-А почти что является идеальной копией Януса, своей основной Лиминали, но имеет лишь одно отличие: он выглядит потрёпанным и большая часть света и радиаторов не работают, из-за чего данный спутник является тёмным и имеет температуру, которая колебается в районе от 0℃ (+32℉) до -10℃ (+14℉). Там есть совсем небольшой гул, который всё равно можно не всегда услышать. Штукатурка на стенах порой свисает, обнажая трубы и решётки. Колонки и громкоговорители здесь полностью сломаны: от них исходит тихий коричневый шум, который нельзя подавить. Феномен «Дублирования» (см. Phen_0002) почти не подействовал на сектор, из-за чего здесь очень редко можно найти куски мебели. И если вы их найдёте, то вы заметите, что заметные части у них отсутствуют, как будто кто-то или что-то просто «забыло» об этом.",
        biosphere: "Флора здесь также отсутствует как и в Янусе по причине малого количества света, а также отсутствия растительной почвы. Однако, здесь также есть и фауна, которая гораздо более обширная, чем в основном Янусе и включает в себя больше видов. Из-за малого количества света Observator Obscurus стали доминирующим видом животных в Янусе-А. Их часто можно найти в темноте, где они бродят и наблюдают за происходящим, пока на них не посмотрят в ответ. Популяция Электрофагов сильно уменьшилась из-за мелкого количества света. В таких условиях они начинают отчаянно искать рабочие лампы. Если группа таких существ найдёт лампу, то они начнут битву на выживание за местечко около неё, за проживание в этом месте и спокойную, по большей части, жизнь. Также здесь нередко бродят Homo Desperans: гнилые падальщики, которые являются последствием отчаянья (см. Phen_0008). Они нападают на всё, что движется, чтобы выжить. Из-за таких нападений остаются лужи крови и трупы существ с глубокими ранами и укусами, а также мелкие создания с вытянутой головой и венистой кожей, которых часто находят мёртвыми.",
        structures: "В Янусе-А есть одна, уникальная структура. Эта структура представляет из себя коридор или же мост, который, согласно табличке у входа в него, должен был вести в «Подсобные помещения». Предполагается, что этими подсобными помещениями является Янус-Б (см. Lim_0001-B). Перед мостом находится металлическая дверь. Сам коридор имеет белые, кирпичные стены, бетонный пол и потолок. По левой стороне расположены прямоугольные лампы. После отметки в 5 километров идёт чёрная пустота. Эта чёрная пустота - сам космос, и это причина низкого содержания воздуха в данной структуре.",
        tips: "Постарайтесь избегать контакта с Организмами, особенно с Электрофагами и Отчаявшимися. Чтобы выйти - пойдите к близжайшей комнате, в которой много света. Это вход в основной Янус.",
        hazardClass: "Малое количество света, имеется средняя популяция агрессивных зверей. Отсутствуют структуры. Выход и вход считается простым."
    },
    en: {
        title: "JANUS-A",
        description: "Janus-A is nearly an exact replica of Janus—its primary Liminali—with one key difference: it appears worn-down, and most of its lights and radiators are non-functional. As a result, the satellite is dark, with temperatures fluctuating between 0°C (+32°F) and -10°C (+14°F). A faint, barely audible hum persists throughout the space. Plaster peels from the walls, exposing pipes and grilles. The speakers and public address systems are completely broken, emitting a low-level brown noise that cannot be silenced. The Duplication phenomenon (see Phen_0002) has had almost no effect on this sector, making pieces of furniture extremely rare. When they are found, they appear incomplete—as if someone or something simply «forgot» to include certain parts.",
        biosphere: "Flora is absent here, just as it is on Janus, due to the scarcity of light and the lack of soil capable of supporting plant life. However, there is a fauna—one far more extensive and diverse than that found on the main Janus. Given the low light levels, *Observator Obscurus* have become the dominant animal species on Janus-A. They are frequently encountered in the darkness, where they roam and observe their surroundings—until, that is, someone looks back at them. The population of *Electrophagi* has dwindled significantly due to the lack of light; in such conditions, they desperately seek out functional lamps. Should a group of these creatures discover a lamp, a battle for survival ensues—a struggle to secure a spot nearby, a place to dwell, and a relatively peaceful existence. Also roaming these parts are *Homo Desperans*—wretched scavengers born of pure desperation (see Phen_0008). To survive, they attack anything that moves. These encounters leave behind pools of blood and the corpses of creatures bearing deep wounds and bite marks, as well as the remains of small, elongated-headed beings with veiny skin—creatures frequently found dead in this environment.",
        structures: "In Janus-A, there is a unique structure. It consists of a corridor—or bridge—which, according to a sign at its entrance, was intended to lead to «Utility Areas». It is believed that these utility areas correspond to Janus-B (see Lim_0001-B). A metal door stands before the bridge. The corridor itself features white brick walls, with a concrete floor and ceiling. Rectangular light fixtures are positioned along the left side. Beyond the 5-kilometer mark, there lies a black void. This void is outer space itself, which accounts for the low air content within this structure.",
        tips: "Try to avoid contact with Organisms, especially Electrophages and the Desperate. To exit, head toward the nearest room that is well-lit. That is the entrance to the main Janus.",
        hazardClass: "Low light levels; a moderate population of aggressive beasts is present. There are no structures. Entry and exit are straightforward."
        }
    }
},
         {
    id: "LIM_0001-B",
    type: "satellite",
    hazard: "CLASS 0",
    image: "images/Janus-B.jpg",
    structureImages: [
    ],
    translations: {
    ru: {
        title: "ЯНУС-Б",
        description: "Янус-Б представляет собой довольно небольшую структуру, которая сильно напоминает подсобные помещения торговых точек. Здесь есть белые стены, обклеенные штукатуркой, коричневый, сухой ковёр, а также такие-же потолки с такими-же гудящими лампами, как и на основной Лиминали. Размер данного спутника определяется в 310 798.57 км², что делает его очень мелким по-сравнению с Янусом или Янусом-А. Здесь отсутствует какая-либо мебель или двери. На одной части Януса-Б есть открытый проход, который должен был вести к мосту между Янусом-А и Янусом-Б. Однако, сейчас там ничего не видно и есть проход в Этернитас.",
        biosphere: "Биосфера в этой Лиминали полностью отсутствует, и из-за этого спутник считается полностью стерильным.",
        structures: "Отсутствуют.",
        tips: "Вы можете вернуться обратно в Янус через металлическую дверь. Также вы можете воспользоваться Выходом в Этернитас, который также находится за металлической дверью.",
        hazardClass: "Полностью безжизненный. Безопасный. Вход и выход считается простым"
    },
    en: {
        title: "JANUS-B",
        description: "Janus-B is a rather small structure that strongly resembles the back rooms of retail outlets. There are white walls covered with plaster, a brown, dry carpet, as well as the same ceilings with the same humming lamps as on the main Liminali. The size of this satellite is determined to be 120,000 square meters. miles, which makes it very small compared to Janus or Janus-A. There is no furniture or doors here. On one part of Janus-B there is an open passage that would lead to a bridge between Janus-A and Janus-B. However, now nothing is visible there and there is a passage to Eternitas.",
        biosphere: "The biosphere is completely absent in this Liminality, and for this reason, the satellite is considered entirely sterile.",
        structures: "None.",
        tips: "You can return to Janus trough a metal door. You can also use the exit to Eternitas, whitch is also accessed through a metal door.",
        hazardClass: "Completely lifeless. Safe. Entry and exit are straightforward."
        }
    }
},
      {
    id: "LIM_0001-C",
    type: "satellite",
    hazard: "CLASS PENDING",
    image: "images/Janus-C.jpg",
    structureImages: [
    ],
    translations: {
    ru: {
        title: "ЯНУС-В",
        description: "На данный момент известно, что Янус-В является копией своей основной Лиминали, однако в нём присутствует красное освещение. Здесь отсутствуют колонки и громкоговорители, а также мебель. Во время нахождения в пределах Януса-В, у странников возникала сильная тревога, которая в некоторых случаях переростала в отчаянье (см. Phen_0008), из-за чего заходить туда запрещено. Сам Янус-В имеет коридорную структуру и предполагается, что он является «контуром» Януса.",
        biosphere: "Из-за недавнего обнаружения спутника и крайне слабой связи достоверных данных о местной биосфере недостаточно. На данный момент устойчивых популяций животных, растений или грибов в секторе не зафиксировано.",
        structures: "Отсутствуют.",
        tips: "Если вы шли по Янусу и завернув за угол оказались в комнате с красным светом, то вам советуется сохранять спокойствие и искать близжайшие Пространственные швы, если таковые найдутся. После выхода рекоммендуется сообщить НИЗФА через терминалы о вашем прибывании в Янусе-В.",
        hazardClass: "На данный момент считается безжизненным. Неизвестно наличие флоры или фауны. Вход считается простым, а выход почти невозможным. Есть психологическое влияние. Не изучен до конца."
    },
    en: {
        title: "JANUS-C",
        description: "It is currently known that Janus-С is a replica of its primary Liminality, though it is characterized by red lighting. There is no furniture, nor are there any speakers or sound systems present. Wanderers who have entered Janus-C have reported experiencing intense anxiety—which, in some instances, escalated into despair (see Phen_0008)—leading to a prohibition on entry. Janus-C itself consists of a series of corridors and is hypothesized to serve as a «circuit» for Janus.",
        biosphere: "Due to the recent discovery of the satellite and extremely weak communications, there is insufficient reliable data regarding the local biosphere. At present, no stable populations of animals, plants, or fungi have been recorded in the sector.",
        structures: "None.",
        tips: "If you are walking through Janus and, upon turning a corner, find yourself in a room bathed in red light, it is advised that you remain calm and look for any nearby Spatial Seams, should any exist. Once you have exited, it is recommended that you notify NESBFA via the terminals regarding your time spent in Janus-C.",
        hazardClass: "Currently considered lifeless. The presence of any flora or fauna is unknown. Entry is considered easy, while exit is almost impossible. It exerts a psychological influence. It has not been fully explored."
        }
    }
},
    {
        id: "LIM_0002",
        type: "liminalityM",
        hazard: "CLASS 3-EG",
        image: "images/Agnosophobia.webp", 
        structureImages: [
            "images/Eternitas-A.webp"
            ],
        translations: {
            ru: {
                title: "ЭТЕРНИТАС",
                description: "Этернитас несильно отличается от Януса в плане ландшафта, однако тут есть отличия в интерьере, а также в том факте, что здесь присутствует неэвклидова геометрия (см. Глоссарий). В интерьере присутствуют бетонные стены, большая часть у которых покрашена в синий, а верхняя (оставшаяся), покрашена в чистый белый цвет. Пол серый и выглядит грязным. Потолок является таким-же, как и верхняя часть стены. На потолке можно найти керосиновые лампы, которые постоянно сгорают, из-за чего эта Лиминаль погружается во тьму. Но, что важно знать. это не вечно. Во время изменения ландшафта из-за неэвклидовой геометрии, лампы обязательно восстанавиваются и имеют полный запас керосина, который-же в свою очередь начинает сразу сгорать. Также, в отличии от Януса, здесь присутствуют лестницы и нормальные двери, но отсутствует мебель, гудение ламп, а также искажённая музыка. Лестницы ведут либо вверх, либо вниз. Эти-же лестницы могут упираться и в стену из-за нестабильности Лиминали. Двери находятся по бокам коридоров, и то редко. За дверьми всегда будет стена, которая будет либо стеной другого коридора, либо-же стеной, состоящей из красного кирпича, склееного и неразрушимого. Если зайти здесь слишком далеко, то рано или поздно, вы заметите, как Этернитас пересекается с другими Лиминалями, вроде Януса или Вевоиса (см. Вевоис в к. Основные Лиминали). С помощью этих Пространственных швов, кстати, можно попасть в другие лиминали.",
                biosphere: "Из-за неевклидовой, постоянно перестраивающейся геометрии и отсутствия электросетей (освещение обеспечивают лишь сгорающие керосиновые лампы) биосфера Этернитаса сформирована из видов, способных ориентироваться в меняющемся лабиринте. В тёмных тупиках за фальшивыми дверями и под лестницами обитают Observator Obscurus, которые бродят по тёмным комнатам и «Уплывают» при виде первой загоревшейся лампы. Кроме них, здесь также есть несколько ветвей эволюционировавших земных животных (см. Глоссарий/Шкалу эволюции НИЗФА): неприхотливые всеядные грызуны с гипертрофированными вибриссами (возможные дальние родственники мышей и хомяков), сумеречные зайцеобразные с крупными ушами, имеющие склонность к каннибализму, и мелкие гибкие хищники семейства куньих (хорьки, куницы, росомахи), охотящиеся на них в полумраке. Кроме того, через частые Пространственные швы на окраинах сектора сюда забредают случайные животные из соседних Лиминалей, например, экземпляры Caecus Contrahens, которые какое-то время живут в Этернитасе, после чего мигрируют в другие Лиминали через те-же Пространственные швы. Высшие растения отсутствуют из-за нехватки почвы и света, но в сырых углах грязного пола встречаются скудные очаги плесени рода Aspergillus.",
                structures: "На территории Этернитаса встречается уникальный изолированный объект - «Lim_0002-RM-1» (ранее классифицировавшийся как отдельный спутник). Внешне и внутренне он выглядит как обычный двухэтажный американский дом с бежевыми обоями, деревянным полом, светящимися лампами на потолке и окнами, за которыми вплотную стоят стены самого Этернитаса. На первом этаже расположены прихожая с искажённой мебелью и дверью, ведущей прямо в стену, гостиная со старым телевизором, колонками и ковром, ванная, так называемая «Пустая комната» и тесная кухня. На втором этаже находятся туалет и спальня с кроватью и шкафом с одеждой. Еда на кухне способна регенерироваться, однако на вкус она напоминает бетон. Главная аномалия этой структуры - полная изоляция: внутри единовременно может находиться только один человек, оставаясь там сколь угодно долго (известных способов покинуть объект после входа не зафиксировано).",                
                tips: "Если вы сюда попали, то вы можете начать искать Пространственные швы, которые могут привести вас в другие Лиминали. В списке таких Лиминалей есть Янус, Янус-А и Янус-Б (Также есть и вход в Янус-В, но входить туда не рекомендуется), Вевоис, Дит, Консус-А, Консус-Б и Консус-В (Не советуется из-за антисанитарии и опасности), а также Мендациус (там швы видны только вне иллюзии). (см. всё сказанное рание в категориях «Основные Лиминали» и «Спутники».)",
                hazardClass: "Имеет агрессивную фауну, неэвклидову геометрию. Небезопасен. Выход и вход считается простым."
            },
            en: {
                title: "ETERNITAS",
                description: "Eternitas is not very different from Janus in terms of landscape, but there are differences in the interior, as well as the fact that there is non-Euclidean geometry (see Glossary). The interior contains concrete walls, most of which are painted blue, and the top (remaining) is painted pure white. The floor is gray and looks dirty. The ceiling is the same as the top of the wall. Kerosene lamps can be found on the ceiling, which constantly burn out, causing this Liminal to plunge into darkness. But what is important to know. it doesn't last forever. When the landscape changes due to non-Euclidean geometry, the lamps are necessarily restored and have a full supply of kerosene, which in turn begins to burn out immediately. Also, unlike Janus, there are stairs and normal doors, but there is no furniture, humming lamps, or distorted music. Stairs lead either up or down. These same stairs can also run into a wall due to the instability of this Liminality. Doors are located on the sides of corridors, and even then rarely. Behind the doors there will always be a wall, which will either be the wall of another corridor, or a wall consisting of red brick, glued and indestructible. If you go too far here, sooner or later you will notice how Eternitas intersects with other Liminalities, like Janus or Vejovis (see Vejovis in The Main Liminalities). With the help of these Spatial seams, by the way, you can get into other liminalities.",
                biosphere: "Due to a non-Euclidean geometry that is constantly shifting, and the total absence of an electrical grid—illumination is provided solely by burning kerosene lamps—the biosphere of Eternitas is composed of species capable of navigating this ever-changing labyrinth. In dark dead-ends, behind false doors, and beneath staircases, dwell the *Observator Obscurus*; these creatures roam the dim rooms but «drift away» the moment a lamp is lit. Also present are several lineages of evolved Earth animals (see the Glossary/NESBFA Evolutionary Scale): hardy, omnivorous rodents with hypertrophied vibrissae (possibly distant relatives of mice and hamsters); crepuscular lagomorphs with large ears that exhibit cannibalistic tendencies; and small, agile mustelids (such as ferrets, martens, or wolverines) that hunt them in the semi-darkness. Furthermore, through frequent Spatial seams along the sector's periphery, animals from adjacent Liminalities occasionally wander in—such as specimens of *Caecus Contrahens*—which reside in Eternitas for a time before migrating onward to other Liminalities via those same Spatial seams. Higher plants are absent due to a lack of soil and light; however, in the damp corners of the grimy floor, one can find sparse patches of mold belonging to the genus *Aspergillus*.",
                structures: "Within the territory of Eternitas lies a unique, isolated object known as the «Lim_0002-RM-1» (previously classified as a separate satellite). Both its exterior and interior resemble a typical two-story American-style house, featuring beige wallpaper, wooden floors, glowing ceiling lights, and windows that look out directly onto the walls of Eternitas itself. The ground floor contains an entryway with distorted furniture and a door that leads straight into a wall; a living room furnished with an old television, speakers, and a carpet; a bathroom; a space known as the «Empty Room»; and a cramped kitchen. On the second floor, there is a restroom and a bedroom, which holds a bed and a wardrobe containing clothing. The food in the kitchen regenerates, though it tastes like concrete. The primary anomaly of this structure is its total isolation: only one person can be inside at any given time, and they may remain there indefinitely (no known method for exiting the object once one has entered has ever been documented).",
                tips: "If you have arrived here, you can begin searching for Spatial Seams, which may lead you to other Liminalities. This list of Liminalities includes Janus, Janus-A, and Janus-B (there is also an entrance to Janus-C, though entering it is not recommended), Vevois, Dis, Consus-A, Consus-B, and Consus-C (not advised, due to unsanitary conditions and inherent dangers), as well as Mendacius (where the seams are visible only outside of the illusion). (See the information provided earlier under the categories «The Main Liminalities» and «Satellites».)",                
                hazardClass: "Features aggressive fauna and non-Euclidean geometry. Unsafe. Entry and exit are considered straightforward."
            }
        }
    },
    {
        id: "LIM_0003",
        type: "liminalityM",
        hazard: "CLASS 2-E",
        image: "images/Vevosis.jpg", 
        structureImages: [
        ],
        translations: {
            ru: {
                title: "ВЕВОИС",
                description: "Вевоис представляет из себя скопление бетонных комнат и коридоров, относительно похожих на те, что можно найти в Этернитасе. В коридорах есть бетонные пол и стены, а также потолок, полностью покрытый трубами. Стены имеют белый окрас с квадратными участками, окрашенными в бежевый цвет. Коридоры имеют высоту в 4 метра и могут длиться бесконечно, имея проходы в другие комнаты и коридоры. Изредка в пределах Вевоиса можно найти трещины в стенах, которые имеют щели, некоторые из которых можно считать пещерами. В коридорах также можно найти двери, таблички и лифты. Двери состоят из различных металлов, в основном, из железа и аллюминия. Такие двери идут либо в другие коридоры, либо-же в разные типы комнат. Например, вы можете войти в комнату, похожую на зал конференции, или-же на комнату, которая похожа на комнату управления процессами атомных электростанций, а можете вообще упереться в кирпичную стену. В лифты можно войти, но вот только они просто закроют дверь и вы не сможете выйти до тех пор, пока вам не откроют выход снаружи. Интерьер лифта описывают как старый и ржавый, с тусклой лампой в центре потолка. У входа в лифт есть шесть кнопок, на которых написаны буквы R, Y, J, A, M, I и Z. Какого-то смысла в этих кнопках нет, и они никуда не ведут. На табличках нарисованыт стрелочки и написано про «ВЫХОД», но на деле-же эти таблички не имеют смысла и просто ведут странников и некоторые организмы в заблуждение. Если говорить про трубы в коридорах, то можно подметить, что они тоже состоят из примерно тех-же металлов, что и двери. По трубам идёт оксид азота, а при вскрытии он становится азотной кислотой, способной разъедать стальные решётки и трубы. Известно, что все трубы, с помощью отводных коллекторов, ведут в центр Дита, где азот выходит наружу и перенаправляется в машины, из-за чего азот всегда остаётся в избытке. Из-за экзотермического окисления аммиака на стыках труб температура воздуха остаётся стабильно повышенной, а на полу скапливаются неглубокие лужи конденсата.",
                biosphere: "Вевоис известен своей локальной фауной, где главными хищниками являются Caecus Contrahens, именуемые странниками как «Серости» или «Слепцы». Они нередко скользят по стенам Вевоиса, но иногда их можно заметить бродящими. Их основными «гнёздами» являются те самые комнаты за дверьми, в которых есть много места. Там-же находятся и детёныши Caecus Contrahens, именуемые странниками как «Слепценята», которые, обычно, пассивны к странникам и просто ждут, когда их родители принесут добычу для их пропитания. Иногда их ещё можно встретить в щелях, из-за чего эти-же самые щели стоит проверять. Но слепцы не единственная причина проверки щелей. Есть ещё и Blatta Limitis вместе с Mus Aeger, Тараканы и Мыши соответственно. Мышей стоит опасаться из-за высокого риска подхватить заразу через укус, а тараканы могут быть раздражительными соседями в щелях. Наличие тараканов в щели означает, что там есть ещё кто-то кроме странника и него. И это плесень рода Aspergillus и Nitrosomonas, которыми тараканы и питаются в Вевоисе. Все эти организмы образуют пищевую цепь, лидером которой как раз-таки являются Caecus Contrahen. И есть те, кто не входит в эту цепь, а именно организмы рода Electrofagus. Electrofagus Mimicus, мигрировавшие с Януса или Дита могут сразу взять и встать в близжайшую дырку. И им за это ничего не будет, пока к ним не подойдёт экземпляр вида Caecus Contrahens, который активно начнёт пытаться вырвать добычу из стены и съесть. Однако, Электррофаг начнёт использовать свой защитный механизм, коим является удар тока в 120 вольт. Это предупреждающий удар, который используется существами вида Electrofagus Mimicus для отпугивания хищников. Eletrofagus Ermita будут просто поглащать тепло и ничего не делать, пока кто-то под ними не пройдёт. Посчитав прошедшего за активную угрозу, они упадут его с быстрой скоростью падения, тем самым раздавив прошедшего своим панцерем. После сдавливания электрофаги-отшельники поднимаются обратно и продолжают поглащать тепло. У электрофагов-отшельников довольно мелкая популяция из-за образа их жизни, а также из-за того факта, что это мигранты, как и их братья электрофаги.",
                structures: "Отсутствуют.",
                tips: "Если вы оказались в Вевоисе, то рекомендуется избегать узких и тёмных мест, в которых могут обитать «Серости», а если точнее их подростыши. Они тоже опасны. Следуйте за светом и не идите за табличками. Рано или поздно, вы найдёте Пространственный Шов (см. Phen_0003), по которому идут трубы Вевоиса в Дит. Это и есть выход отсюда. Однако, вы можете воспользоваться и выходом в Этернитас, к которому ведут всё те-же Пространственные швы.",
                hazardClass: "Присутствуют агрессивные виды в фауне. Также есть высокая температура и газы. Опасно. Выход и вход считаются простыми"
            },
            en: {
                title: "VEJOVIS",
                description: "Vejovis consists of a network of concrete rooms and corridors, bearing a certain resemblance to those found in Eternitas. The corridors feature concrete floors and walls, with ceilings entirely covered in pipes. The walls are painted white, punctuated by square, beige-colored sections. Standing 4 meters high, these corridors can extend indefinitely, branching off into various other rooms and passageways. Occasionally, one may encounter cracks in the walls—gaps that sometimes open into cavernous spaces. The corridors also contain doors, signs, and elevators. The doors are crafted from various metals, primarily iron and aluminum, and lead either to other corridors or to a variety of distinct rooms. For instance, one might enter a space resembling a conference hall, a control room for a nuclear power plant, or simply find one’s path blocked by a brick wall. While it is possible to enter the elevators, the doors will close, trapping the occupant inside until someone from the outside opens them. The interior of an elevator is described as old and rusted, featuring a dim light in the center of the ceiling. Near the elevator entrance, there is a panel with six buttons labeled with the letters R, Y, J, A, M, I, and Z; these buttons serve no purpose and lead nowhere. The signs display arrows and the word «EXIT», but in reality, they are meaningless and serve only to mislead wanderers and certain organisms. As for the pipes lining the corridors, they are composed of the same types of metal as the doors. Nitrogen oxide flows through the pipes; upon exposure to the air, it turns into nitric acid, which is capable of corroding steel grates and piping. All the pipes, connected via branch manifolds, lead to the center of Dis: a Liminality where the nitrogen is vented and redirected into machinery—ensuring a constant surplus of the substance. Due to the exothermic oxidation of ammonia at the pipe joints, the ambient air temperature remains consistently elevated, and shallow pools of condensate collect on the floor.",
                biosphere: "Vejovis is known for its local fauna, dominated by the apex predators *Caecus Contrahens*—referred to by wanderers as «Dullers» or «Blindmen». They are frequently seen gliding along the walls of Vejovis, though they are occasionally spotted roaming about. Their primary «nests» are the spacious rooms located behind doors; these areas also house the young of the species, known as «The Blindmen», which are generally passive toward wanderers, simply waiting for their parents to return with prey. These creatures can sometimes be found in crevices, making such gaps worth investigating—though the *Caecus Contrahens* are not the only reason to check them. One might also encounter *Blatta Limitis* (cockroaches) and *Mus Aeger* (mice). The mice pose a significant risk, as their bites can transmit infections, while the cockroaches can be troublesome inhabitants of these crevices. Their presence indicates the existence of something else: molds of the genera *Aspergillus* and *Nitrosomonas*, which serve as a food source for the cockroaches in Vejovis. Together, these organisms form a food chain, with *Caecus Contrahens* at the top. Outside of this chain are organisms of the genus *Electrofagus*. *Electrofagus Mimicus*—migrants from Janus or Dis may occasionally settle into a nearby crevice. They remain undisturbed until a *Caecus Contrahens* happens upon them, at which point the predator will aggressively attempt to tear its prey—the *Electrofagus*—out of the wall to consume it. However, an Electrophage will employ its defensive mechanism: a 120-volt electric shock. This serves as a warning, used by creatures of the species *Electrofagus mimicus* to deter predators. *Electrofagus ermita*, on the other hand, simply absorb heat and remain motionless until something passes beneath them. Perceiving the passerby as an active threat, they drop rapidly, crushing the target beneath their carapace. Once the crushing is complete, these «hermit» electrophages ascend back to their original position and resume absorbing heat. The population of hermit electrophages is quite small, both due to their lifestyle and the fact that they are migratory—much like their fellow electrophages.",
                structures: "None.",
                tips: "If you find yourself in Vejovis, it is best to avoid narrow, dark places—these are potential habitats for «Dullers» or, more specifically, their young. They're dangerous too. Follow the light, and do not follow the signs. Sooner or later, you will come across a Spatial Seam (see Phen_0003) along which the pipes of Vevois run toward Dit; this serves as an exit from this place. Alternatively, you may use an exit leading to Eternitas—which can also be reached via these same Spatial Seams.",
                hazardClass: "The local fauna includes aggressive species. There are also high temperatures and gases. It is dangerous. Entry and exit are considered straightforward."
            }
        }
    },
    {
        id: "LIM_0004",
        type: "liminalityM",
        hazard: "CLASS 4-EG",
        image: "images/Dith.jpg",
           structureImages: [
               "images/Dis-CORE.jpg",  
        ],
        translations: {
            ru: {
                title: "ДИТ",
                description: "Дит представляет собой раскалённый индустриальный лабиринт в красно-ржавых, иногда и ярко-оранжевых тонах, визуально перекликающийся с техническими отсеками Вевоиса, но отличающийся от него выраженной неевклидовой геометрией, аналогичной Этернитасу. Воздух здесь сильно перегрет и перенасыщен углекислым газом (CO₂), из-за чего дыхание без средств защиты быстро становится затруднительным. Причиной такой атмосферы служит беспрерывная работа множества промышленных установок, заполняющих сектор. Из-за высокой температуры и выхлопов на металлических поверхностях и полу периодически скапливается горячий технический конденсат, а пространство вокруг механизмов пронизано гулом работающих агрегатов и напряжением силовых линий. Основу архитектуры Дита составляют бесчисленные промышленные машины, плавильные и перерабатывающие печи, турбины и высоковольтные генераторы, соединённые запутанной сетью силовых кабелей и трубопроводов. Установки Дита работают в связке с соседним Вевоисом, поглощая поступающий оттуда по отводным коллекторам газообразный азот. Однако из-за колоссального износа агрегатов и частичного исчерпания локальных резервов работа многих установок становится нестабильной, что сопровождается выбросами углекислого газа, перегревом отсеков и локальными скачками напряжения.",
                biosphere: "Здешняя биосфера имеет лишь три вида животных и полностью лишена растений. Этими видами являются Electrofagus Mimicus и Eletrofagus Ermita. Они питаются здешней энергией, теплом и светом. По краям у Пространственных швов (см. Phen_0003) проживают в коморках Caecus Contrahen, которые изредка выходят вглубь для добычи пищи.",
                structures: "В геометрическом центре сектора расположен колоссальный магнито-плазменный реактор, преобразующий поступающий из Вевоиса (LIM_0003) азот и тепловую энергию печей в электричество для смежных отсеков гигаструктуры. Из-за критического износа контуров охлаждения реактор работает на грани перегрева: его разгерметизация грозит полным выгоранием центральных залов Дита, мощным электромагнитным импульсом, способным обесточить Вевоис, и последующей автоматической герметизацией всего сектора. Есть всего 3 вещи, что не позволяют реактору перегреться, а именно аналоговые датчики, которые изношены и часто дают неверные показатели, виды семейства Electrofagus, а в частности отшельники, которые поглащают тепло, и гуманоидные существа в дальнем уголке комнаты с реактором, которые изредка появляются за окном и что-то подправляют.",
                tips: "Не входите в Дит без запаса воды и средств защиты органов дыхания от высокой концентрации углекислого газа и перегретого воздуха. Соблюдайте предельную осторожность рядом с открытой проводкой, распределительными щитками и «брошенными» деталями механизмов — за ними часто скрываются Electrofagus mimicus и Electrofagus ermita. Из-за неевклидовой геометрии запоминайте пройденный маршрут по маркировке магистральных коллекторов: следуя вдоль трубопроводов подачи азота в обратном направлении, можно выйти к техническим шлюзам в Вевоис (LIM_0003), а через Пространственные швы (см. Phen_0003) на окраинах сектора - Консус, Этернитас или Янус.",
                hazardClass: "Присутствует высокая температура, мелкое наличие агрессивных организмов, неэвклидова геометрия, а также малая концентрация воздуха. Опасно. Выход и вход считаются простыми."
            },
            en: {
                title: "DIS",
                description: "Dis is a scorching industrial labyrinth, rendered in shades of rust-red and, at times, vivid orange. While its visual aesthetic echoes the technical sectors of Vejovis, it is distinguished by a pronounced non-Euclidean geometry, much like that found in Eternitas. The air here is intensely superheated and saturated with carbon dioxide (CO₂), making it difficult to breathe without protective equipment. This atmosphere is the result of the ceaseless operation of numerous industrial installations that fill the sector. Due to the extreme heat and exhaust, hot industrial condensate frequently accumulates on metal surfaces and the floor, while the space surrounding the machinery is permeated by the low, constant hum of active equipment and the crackling tension of power lines. The architecture of Dis is composed of countless industrial machines—smelting and processing furnaces, turbines, and high-voltage generators—all interconnected by a complex web of power cables and pipelines. The installations in Dis operate in tandem with those in neighboring Vevois, drawing in gaseous nitrogen supplied via a network of conduits. However, due to severe wear and tear on the equipment and the partial depletion of local resources, many of these systems have become unstable; this instability manifests as carbon dioxide leaks, the overheating of various compartments, and localized power surges.",
                biosphere: "The local biosphere consists of only three animal species and is entirely devoid of plants. These species are *Electrofagus Mimicus* and *Electrofagus Ermita*; they subsist on the energy, heat, and light present in this environment. Near the edges, by the Spatial Seams (see Phen_0003), *Caecus Contrahen* reside in small chambers, occasionally venturing further inward in search of food.",
                structures: "At the geometric center of the sector lies a colossal magneto-plasma reactor, which converts nitrogen—supplied from Vevois (LIM_0003)—and thermal energy from the furnaces into electricity for the adjacent compartments of the gigastructure. Due to critical wear on its cooling circuits, the reactor operates on the verge of overheating; a breach in its containment threatens to incinerate the central halls of Dis, trigger a powerful electromagnetic pulse capable of cutting power to Vevois, and initiate an automatic, total sealing of the entire sector. Only three factors prevent the reactor from overheating: analog sensors—which are worn out and frequently provide inaccurate readings—members of the *Electrofagus* family (specifically the «hermit» variety, which absorb heat), and humanoid beings located in a remote corner of the reactor chamber, who occasionally appear beyond a window to make adjustments.",
                tips: "Do not enter Dit without a supply of water and respiratory protection against high concentrations of carbon dioxide and superheated air. Exercise extreme caution near exposed wiring, electrical distribution panels, and discarded machinery components—*Electrofagus mimicus* and *Electrofagus ermita* often hide behind them. Due to the non-Euclidean geometry, keep track of your route by noting the markings on the main conduits: by following the nitrogen supply pipelines in the reverse direction, you can reach the technical airlocks leading to Vevois (LIM_0003), or—via the 'Spatial Seams' (see Phen_0003) located on the fringes of the sector—access Consus, Eternitas, or Janus.",
                hazardClass: "High temperatures, a small presence of aggressive organisms, non-Euclidean geometry, and a low concentration of air. Dangerous. Entry and exit are considered straightforward."
                }   
            }
    },
    {
        id: "LIM_0005",
        type: "liminalityM",
        hazard: "CLASS 0",
        image: "images/Therminus.jpg",
        structureImages: [
               "images/Consus-A.jpg",
               "images/Consus-B.jpg",
               
        ],
        translations: {
        ru: {
            title: "КОНСУС",
            description: "В отличии от предыдущих Лиминалей, которые были лабиринтами с декором реальных мест, Консус является попыткой воссоздать офисное здание. Периметр здания равен примерно 160 метров, имеется пять (5) этажей. Пятый этаж, самый вверхний, выглядит самым похожим на офисное здание, и по продвижению вниз интерьер будет сильно искажаться до первого этажа. Первый этаж выглядит как простой набор комнат, разбросанный в хаотичном порядке. Почти все комнаты этажа пустые, однако в одной комнате присутствует фонтан и тёмный, прямоугольный проход, который является выходом отсюда. В почти каждой комнате Консуса присутствуют окна, из которых исходит яркий свет тёплого оттенка. Стены каждого этажа окрашены в белый цвет и состоят из бетона. Ковёр имеет разный цвет, в зависимости от этажа. Например, на пятом этаже присутствует серый ковёр, на четвёртом он становится бежевым, на третьем - зелёный, на втором - синий, а на первом - смесь серого и синего. Потолок везде состоит из плиток, идентичных плиткам Януса. На потолке в хаотичном порядке расположены отключенные люминесцентные лампы, иногда датчики пожара. Иногда можно встретить и кулеры с водой. Вода, найденная в Консусе, имеет вкус обычной воды, перемешанной с миндалём, и признана безопасной для употребления. В одной из комнат четвёртого этажа можно встретить принтер, а также там есть комната неподалёку, которая забита бумагой. На бумаге отсутствуют какие-либо изображения, но их можно сделать, если в принтер налить чернил. На втором этаже присутствует обильное количество табличек STOP, однако они поддались здесь такому-же искажению, как если бы они были бы на Янусе. Кроме них, на втором этаже есть и хаотично расположенные двери, провода, розовый бумбокс из ранних двухтысячных годов. Все этажи связаны лестничной клеткой, идущей с пятого по первый этаж. На пролёте пятого этажа также есть лестница, которая является выходом из Консуса. Каждый этаж также оснащён санузлом, который становится всё длиннее и длиннее с каждым этажом вниз.",
            biosphere: "Консус относится к обитаемым и относительно безопасным Лиминалям: агрессивные хищники вроде Слепцов здесь не встречаются. Локальная фауна представлена преимущественно эволюционировавшими земными синантропными видами (см. Шкалу эволюции НИЗФА): мелкими всеядными грызунами (хомяки, мыши, бурундуки и крысы), гнездящимися под ковровыми покрытиями и в пустотах за потолочной плиткой, а также колониями чешуйниц и пылевых насекомых, питающихся целлюлозой в бумажных завалах четвёртого этажа. Вокруг сырой чаши фонтана на первом этаже и у подтекающих кулеров формируются очаги влаголюбивых мхов и плесневых грибов.",
            structures: "Каждый этаж имеет множество своих уникальных комнат. Пятый этаж имеет Конференц-зал, в котором есть синий свет, стол длиной в 20 метров, примерно 50 стульев, а также прожектор, на котором отображается презентация, содержимое которой написано на китайском. Если говорить кратко, то в презентации показан шизофазийный бред, в котором упоминается Отчаянье (см. Phen_0008), Отрицание (см. Phen_0012), некий «Глаз Бога», а также несуществующие даты и несуразица. В конце презентации на чёрном фоне белым текстом написано «找到他。直視他的眼睛。他會告訴你誰才是這裡的老大。», что в переводе с традиционного китайского означает «Найдите его. Посмотрите ему прямо в глаза. Он скажет вам, кто здесь главный.», что может что-то значить. Воссозданную копию презентации можно посмотреть <a href=\"https://docs.google.com/presentation/d/1VbFD4GQuKR7YR2OzBwazAxzycqjSQ-5xrtB0xRmTXjY/present?usp=sharing\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: #ff4d4d; text-decoration: underline;\">тут</a>. На четвёртом этаже располагаются уже три структуры, а именно Кроссовая комната, Комната с чернилами и Кафетерий. Кроссовая комната имеет размер в примерно 10 на 30 метров, и внутри имеет множество серверов, у которых есть белые, запутанные провода. От таких серверов исходит тепло, и из-за этого у них могут находиться грызуны. Любые попытки обрезать сервера были провальны, не только из-за крыс и бурундуков, но и из-за того факта, что их материю нельзя изменить: если попытаться обрезать провода, кусачки просто сломаются, или если толкнуть сервер со всей силы, то он не упадёт и не загориться. Комната с чернилами является простой комнатой Консуса, в которой есть полно принтеров с чернилами. В чернилах полно бумаг, текст которых написан на традиционном китайском или иврите, и при переводе просто является набором слов без смысла. В кафетерии есть бежевые и бардовые стены, плиточный пол и потолок, а также куча столиков, сидушек и картин. Картины меняются каждый час. Все картины выглядят неестественно, как например, у портрета может заплыть лицо, или-же может отсутствовать рука, а также всегда присутствует сильная резкость в красках. На столах всегда находятся блюдца с одним маленьким предметом: желатином, вкус которого напоминает странникам их любимое блюдо. Этот желатин появляется каждый час, также как и смена картин. Кухня кафетерия полностью пуста, однако имеет отмеченное красной изолентой место. Неизвестно, зачем и кем это место было отмечено. На третьем этаже есть комната Отдыха. Эта комната имеет размеры 5 на 5 метров, синие обои с цветами, серый ковролин и одну лампу по центру. В пределах комнаты можно встретить и искажённые диваны, которые накладываются друг на друга. Второй этаж не имеет особых комнат. Первый этаж имеет лишь одну уникальную структуру, а именно Ресепшн холл. Здесь как раз-таки и находится фонтан и прямоугольный проход. Кроме них, здесь есть стойка с компьютерным терминалом, около которого есть белый телефон. Любые попытки позвонить на любой номер с телефона были провальными. За стойкой ресепшн холла есть люк, который ведёт в архивную комнату. Архивная имеет плиточный пол, металлический потолок, а также бетонные стены бежевого цвета с чёрными плинтусами. По всей комнате расположены стальные стелажи с архивами, которые невозможно прочитать. По всей структуре можно встретить жёлтые люминесцентные лампы, которые издают громкий гул.",
            tips: "Консус в принципе является пригодным для долгого прибывания благодаря наличию еды и воды, а также отсутствию хищников вроде Caecus Contrahens. Чтобы покинуть Консус вы можете воспользоваться несколькими методами. Прямоугольный проём в комнате с фонтаном на первом этаже это быстрый выход, ведущий в Мендациус. Если найти дыру в полу на первом этаже и залезть в неё, то вы попадёте в Консус-А, однако это не рекомендуется из-за экстримальных условий проживания и отсутствия найденных выходов. В кафетерии вы можете найти дверь, которая ведёт в Пространственный шов (см. Phen_0003) между Этернитасом и Консусом. Аналогичный пространственный шов находится на потолке пятого этажа, однако он уже ведёт в Дит. На лестничном пролёте пятого этажа есть лестница. Она ведёт наверх в Янус-Б.",
            hazardClass: "Обитаем. Безопасен. Имеет безобидную для человека фауну. Выходы и входы считаются простыми.",
            },
        en: {
            title: "CONSUS",
            description: "Unlike the previous Liminalities, which were mazes styled after real places, Consus is an attempt to recreate an office building. The building's perimeter is approximately 160 meters, featuring five (5) floors. The fifth and highest floor looks the most like a normal office, but moving downward, the interior becomes heavily distorted until the first floor, which is a chaotic array of empty rooms. Almost all rooms are bare, but one room features a fountain and a dark, rectangular passage serving as the exit. Windows emitting bright, warm light are present in nearly every room. The walls are white concrete, and the carpet color changes by floor: grey on the 5th, beige on the 4th, green on the 3rd, blue on the 2nd, and a mix of grey and blue on the 1st. The tiled ceiling features deactivated fluorescent lights and fire detectors. Water coolers are scattered around; the water tastes like ordinary water mixed with almonds and is safe to drink. A printer sits on the 4th floor, and a nearby room is packed with blank paper. The 2nd floor contains distorted 'STOP' signs, misplaced doors, wires, a pink early-2000s boombox, and mirrors.",
            biosphere: "Consus is classified as an inhabited and relatively safe Liminal space; aggressive predators, such as the 'Blindmen,' are not found here. The local fauna consists primarily of evolved synanthropic species—animals that have adapted to human environments (see the NIZFA Evolution Scale). These include small omnivorous rodents—hamsters, mice, chipmunks, and rats—that nest beneath carpeting or in the voids behind ceiling tiles. Additionally, there are colonies of silverfish and dust-dwelling insects that feed on the cellulose found in the piles of paper scattered across the fourth floor. Around the damp basin of the fountain on the first floor, as well as near leaking water coolers, patches of moisture-loving mosses and molds have begun to grow.",
            structures: "Each floor contains a multitude of unique rooms. The fifth floor houses a conference room bathed in blue light, featuring a 20-meter-long table, approximately 50 chairs, and a projector displaying a presentation written in Chinese. In short, the presentation consists of schizophasia-like ravings, referencing 'Despair' (see Phen_0008), 'Denial' (see Phen_0012), a so-called 'Eye of God,' as well as nonsensical dates and incoherent gibberish. At the end of the presentation, the following text appears in white against a black background: '找到他。直視他的眼睛。他會告訴你誰才是這裡的老大。'—which, translated from Traditional Chinese, reads: 'Find him. Look him straight in the eyes. He will tell you who is in charge here.' This may hold some significance. A reconstructed copy of the presentation can be viewed <a href=\"https://docs.google.com/presentation/d/1VbFD4GQuKR7YR2OzBwazAxzycqjSQ-5xrtB0xRmTXjY/present?usp=sharing\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: #ff4d4d; text-decoration: underline;\">here</a>. On the fourth floor, there are three structures: the Cross-Connect Room, the Ink Room, and the Cafeteria. The Cross-Connect Room measures approximately 10 by 30 meters and contains numerous servers with tangled white wires. These servers emit heat, which attracts rodents. Any attempt to cut into the servers has failed—not only because of the rats and chipmunks, but also because their physical composition cannot be altered; wire cutters simply break when applied to the cables, and the servers cannot be knocked over or set on fire, no matter how much force is used. The Ink Room is a standard Consus-style chamber, filled with printers and ink. Scattered throughout the ink are sheets of paper covered in text written in Traditional Chinese or Hebrew—text that, when translated, proves to be nothing more than a nonsensical string of words. The Cafeteria features beige and burgundy walls, tiled floors and ceilings, and an assortment of tables, chairs, and paintings. The paintings change every hour. They all appear unnatural—a portrait might have a distorted, melting face, or a figure might be missing an arm—and the colors are always intensely, jarringly sharp. On the tables, one can always find small saucers, each holding a single item: a portion of gelatin that tastes, to any wanderer who consumes it, exactly like their favorite dish. This gelatin, much like the paintings, reappears every hour. The cafeteria’s kitchen is completely empty, save for a spot marked off with red electrical tape. It is unknown who marked this spot or why. On the third floor, there is a Break Room. This room measures 5 by 5 meters and features blue... ...wallpaper with floral patterns, gray carpeting, and a single lamp in the center. Within the room, one may also encounter distorted sofas that appear to be layered or merged on top of one another. The second floor contains no distinct rooms. The first floor features only one unique structure: a reception hall. It is here that a fountain and a rectangular passageway are located. Additionally, there is a counter with a computer terminal, next to which sits a white telephone. All attempts to dial any number from this phone have proven unsuccessful. Behind the reception desk in the lobby, there is a hatch that leads to an archive room. The archive features a tiled floor, a metal ceiling, and beige concrete walls with black baseboards. Throughout the room, there are steel shelving units containing archives that are impossible to read. Throughout the entire structure, one can encounter yellow fluorescent lights that emit a loud humming sound.",
            tips: "Consus is, in principle, suitable for a long-term stay, thanks to the availability of food and water, as well as the absence of predators like *Caecus Contrahens*. There are several ways to leave Consus. A rectangular opening in the room with the fountain on the first floor serves as a quick exit, leading to Mendacius. If you locate a hole in the floor on the first floor and crawl into it, you will arrive in Consus-A; however, this is not recommended due to the extreme living conditions and the fact that no exits have been discovered there. In the cafeteria, you can find a door that leads to a Spatial seam (see Phen_0003) between Eternitas and Consus. A similar spatial seam is located on the ceiling of the fifth floor, though it leads to Dis.",
            hazardClass: "Inhabited. Safe. Contains fauna that is harmless to humans. Entrances and exits are considered easy to navigate."
            }
        }
    },
    {
    id: "LIM_0005-A",
    type: "satellite",
    hazard: "CLASS 5-EP",
    image: "images/Consus-C.jpg",
        structureImages: [
               
        ],
    translations: {
    ru: {
        title: "КОНСУС-А",
        description: "Консус-А отдалённо напоминает первый этаж своей основной Лиминали, однако он почти полностью разрушен. Тут полностью отсутствует освещение, и вместо него порой можно увидеть обнажённое, чёрное небо, с которого падают снежинки. На полу можно найти мусор в больших количествах, который включает в себе разные вещи, обычно, сломанные и ненужные. Изредка тут находили побитые компьютерные терминалы, которых не удавалось включить из-за отсутствия электричества в пределах Консуса-А. Кроме того, это место имеет площадь в 129 499 406 км², что больше основного Консуса примерно в 81 миллиард раз. Стены состоят из грязного бетона, как и пол с частями потолка. Стены имеют более яркий цвет бетона, пол и потолок более тёмный. Стены изрисованы разными граффити, а иногда имеет разные записки от уже умерших странников на разных языках. В записках были записаны последние мысли странников до попадания в Консус-А. Температура на Консусе-А равна -30℃ (-22℉), что делает его довольно холодным, а в сочетании с мусором - ужасным. Постепенно, бродя по этим коридорам и комнатам, странники начинали сходить с ума и постепенно мутировать в вечной мерзлоте. Процесс мутирования является долгим и включает в себя такие изменения, как адаптация к холоду, сильное изменение габоритов некоторых частей тела, а также атрофия глаз. Дальнейшие последствия мутаций неизвестны из-за низкой связи и регрессии странников в животную сторону.",
        biosphere:"Из-за экстремальных условий Консуса-А (низкие температуры, антисанитария) здесь отсутствует любая флора и фауна, за исключением странных существ с длинными носами, похожих на клюв, когтями, шерстью и у которых нет глаз. Они находятся в состоянии вечного голода и, вероятно, практикуют каннибализм. При встрече с любым странником сущности моментально бросаются на него и, не смотря на язвы, начинают его пожирать. Предполагается, что эти твари являются последствием мутаций в пределах Консуса-А.",
        structures: "Отсутствуют.",
        tips: "выход из сектора на данный момент не обнаружен. Категорически запрещено избегать спуска с нижних этажей Консуса, а при попадании внутрь беречь тепло и избегать длительного блуждания, чтобы замедлить мутацию.",
        hazardClass: "Безнадёжный."
    },
    en: {
        title: "CONSUS-A",
        description: "Consus-A bears a distant resemblance to the first floor of its primary Liminality, yet it lies almost entirely in ruins. There is a complete absence of artificial lighting; instead, one can occasionally glimpse a stark, black sky from which snowflakes fall. The floor is strewn with vast quantities of debris—a collection of miscellaneous, mostly broken and discarded, items. On rare occasions, damaged computer terminals have been discovered, though they cannot be powered on due to the total lack of electricity within Consus-A. Furthermore, this space spans an area of ​​129,499,406 km²—roughly 81 billion times larger than the primary Consus. The walls, floor, and parts of the ceiling are constructed of grimy concrete; the walls feature a lighter shade, while the floor and ceiling are darker. The walls are covered in graffiti and, at times, notes left by wanderers—now deceased—in various languages. These notes contain the final thoughts of the wanderers before they arrived in Consus-A. The temperature in Consus-A is -30°C (-22°F), rendering it quite cold—a condition made all the more harrowing by the surrounding refuse. As wanderers roam these corridors and chambers, they gradually lose their sanity and begin to mutate amidst the permafrost. This mutation process is a protracted one, involving adaptations such as increased cold tolerance, significant alterations to the dimensions of certain body parts, and the atrophy of the eyes. The ultimate outcome of these mutations remains unknown, owing to the difficulty of communication and the regression of the wanderers toward a feral, animalistic state.",
        biosphere: "Due to the extreme conditions on Consus-A (low temperatures, unsanitary environment), there is a complete absence of flora and fauna—with the exception of strange, eyeless creatures. These beings possess long, beak-like noses, claws, and fur. They exist in a state of perpetual hunger and likely engage in cannibalism. Upon encountering any wanderer, these entities immediately lunge at them and—ignoring their own open sores—begin to devour them. It is hypothesized that these creatures are the result of mutations that occurred within Consus-A.",
        structures: "None.",
        tips: "No exit from the sector has been discovered at this time. It is strictly forbidden to avoid descending from the lower levels of Consus; if you find yourself inside, conserve your body heat and avoid wandering for long periods, so as to slow down the mutation process.",
        hazardClass: "Hopeless."
        }
    }
},
    {
         id: "LIM_0005-B",
    type: "satellite",
    hazard: "CLASS 0",
    image: "images/Consus-B-New.jpg",
        structureImages: [
               
        ],
    translations: {
    ru: {
        title: "КОНСУС-Б",
        description: "Консус-Б является крышей основного Консуса. Пол крыши состоит из тёмного бетона, а перегородки у краёв состоят из рыжего кирпича. За перегородками и над крышей находится «Небо», которое состоит из чистого белого материала, похожего на пластик. Стены и потолок этого неба закрыты белой дымкой, имитирующей туман. Неподалёку от точки входа можно встретить кирпичную коробку с закрытой дверью, за которой находится та же дымка. Любые попытки войти в конструкцию были провальными, поскольку дверь нельзя открыть любыми способами. Если стоять у краёв крыши, то снизу на востоке можно будет заметить полностью чёрный туннель, который является Пространственным швом (см. Phen_0003) между Консусом и Мендациусом. Также в центре крыши находится вертикально-расположенный Пространственный шов между Дитом и Консусом, который имеет такой-же чёрный цвет.",
        biosphere:"Биосфера в этой Лиминали полностью отсутствует, и из-за этого спутник считается полностью стерильным.",
        structures: "Отсутствуют.",
        tips: "Данный Спутник считается безопасным, но из-за плотного, белого тумана порой бывает сложно что-то увидеть. И это может привести вас к гибели, ведь вы можете пойти к краю Януса-Б и упасть вниз, после чего вы разобьётесь об пол. Чтобы выйти, постарайтесь найти люк. Этот люк ведёт обратно в Консус.",
        hazardClass: "Полностью безжизненный. Безопасный. Вход и выход считается простым."
    },
    en: {
        title: "CONSUS-B",
        description: "Consus-B serves as the roof of the main Consus structure. The roof’s floor is made of dark concrete, while the perimeter is enclosed by red-brick partitions. Beyond these partitions and above the roof lies a «Sky»—a space composed of a pristine, white, plastic-like material. The walls and ceiling of this «Sky» are obscured by a white haze, which mimics the appearance of fog. Near the entry point, there is a brick enclosure with a closed door; the same haze lies beyond it. All attempts to enter this structure have failed, as the door cannot be opened by any means. From the edge of the roof, looking down toward the east, one can see a completely black tunnel—a Spatial Seam (see Phen_0003) connecting Consus and Mendacius. Additionally, in the center of the roof, there is a vertically oriented Spatial Seam between Dis and Consus, which also appears entirely black.",
        biosphere: "The biosphere is completely absent in this Liminality, and for this reason, the satellite is considered entirely sterile.",
        tips: "This satellite is considered safe, but a thick, white fog can sometimes make it difficult to see anything. This could lead to your demise, as you might wander toward the edge of Janus-B and fall off, crashing to the ground below. To leave, try to find a hatch; it leads back to Consus.",
        hazardClass: "Completely lifeless. Safe. Entry and exit are straightforward."
        }
    }
},
{
id: "LIM_0006",
type: "liminalityM",
hazard: "CLASS 2-EGP",
image: "images/Falacia.jpg",
translations: {
ru: {
    title: "МЕНДАЦИУС",
    description: "Мендациус представляет собой масштабную сенсорную иллюзию, маскирующую истинную архитектуру сектора. Первоначально пространство воспринимается странником как образец роскоши: полы из полированного тёмного дерева, бесконечные узорчатые ковры, бежевые стены с жёлтыми узорами и потолочные люстры в виде канделябров с неугасающими свечами. Можно увидеть двери и картины, которые выполнены на высочайшем уровне. Однако при объективном приборном анализе выясняется, что сектор состоит из примитивных коридоров и пустых комнат из серого холодного бетона без дверей, ковров и осветительных приборов (рассеянный свет здесь не имеет видимого источника). Планировка подчиняется неэвклидовой геометрии и состоит из длинных узких проходов, соединяющихся друг с другом либо открывающихся в обширные залы.",
    biosphere: "Большую часть «людей», наблюдаемых в иллюзорных интерьерах сектора, составляют неподвижные или статично расставленные манекены, используемые средой в качестве декораций. Единственным реальным биологическим видом, эндемичным для данной Лиминали, являются безликие мимики Opifex Mendax. Внешне они полностью копируют облик человека, за исключением лица, которое заменено сплошным слоем гладкой кожи. Они ориентируются в пространстве посредством эхолокации, не нуждаются в пище и при контакте со странником настойчиво предлагают ему выпить либо пройти в «Офис Босса». При отказе Opifex Mendax может использовать различные способы манипуляции или-же потянуть странника насильно в «Офис». Изредка можно увидеть и другие организмы, вроде Opifex Conductor или Caecus Contrahens, и они-же имеют свои облики в иллюзорном мире. Кондуиты выглядят опрятными и мускулистыми, а Слепцы изображены как немного обезумевшие люди в чёрных костюмах.",
    structures: "Мендациус известен своими иллюзорными свойствами, заставляющих странников видеть то, что не является действительным. В пример можно привести «Бальные Залы»: огромные пространства со сценой, где поют люди, столами и стульями, а также высоким потолком. Но при более подробном анализе выясняется, что это просто пустые комнаты без всего, о чём говорилось раннее. На месте людей находятся хаотично расположенные манекены серого цвета, у которых вместо ног - колёса, соединённые металлическими балками. Кроме бальных залов, в Мендациусе можно встретить вестибюли, казино, бары - и все они то-же самое, что и бальные залы вне иллюзии. Исключением, однако, является «Офис Босса» - закрытое помещение, в которое никак нельзя войти обычному человеку без сопровождения Opifex Mendax. Именно в этом «Офисе» происходит «Квалификация» (см. Phen_0004), после которого странники становятся этими самыми Opifex Mendax. Ничего кроме этой информации является известным об этом офисе.",
    tips: "При встрече с существами вида Opifex Mendax моментально отказывайтесь от любых предложений и уходите в противоположную сторону. При нападении не бойтесь сопротивляться. Единственным выходом отсюда является продвижение в даль. Проходя всё глубже и глубже в Мендациус, странник постепенно перестанет видеть иллюзии, а на левой поверхности в его поле зрения будут прозрачно проходить титры, в которых упоминается имя человека, который проходит это, как «Главный герой». Странники это замечают редко, а если и замечают это, то считают раздражающим. В конце концов, титры прекратятся, иллюзии уйдут, и вы войдёте в финальную точку в списке основных Лиминалей - Скотос.",
    hazardClass: "Присутствует неэвклидова геометрия, психологическое влияние, а также в фауне только разумные существа, которых можно отнести к хищникам. Опасен. Выход и вход считается простым."
},
en: {
    title: "MENDACIUS",
    description: "To any wanderer, the architecture of Mendacius might initially appear to be the very epitome of beauty. The floor is made of polished, dark-toned wood and covered by a carpet that stretches on for millions of miles. Overhead hang chandeliers—candelabra-style fixtures with candles that never burn out. Occasionally, doors appear, leading into grand ballrooms filled with people. And yet… it all feels artificial. You would be right to think so; in reality, this Liminality consists of nothing more than simple corridors and rooms, constructed entirely from cold, gray concrete. There are no chandeliers on the ceiling—instead, Mendacius is illuminated by a light source that remains unseen. The doors and the carpet are entirely absent. The architecture is defined by narrow corridors that can stretch on for great distances, occasionally branching off into other hallways or opening into vast, intermediate spaces—the very areas that appear as «ballrooms». These spaces are filled with mannequins, which, within the illusion, serve as the «people» mentioned earlier. Amidst all this, however, there is something truly real: a specific type of entity unique to this Liminal space, known as Opifex Imitator. These beings are exact replicas of ordinary humans, with one crucial distinction: they lack a face entirely, the area being replaced by a smooth, unbroken layer of skin. They navigate via echolocation and have no need for sustenance. Upon encountering a human, they may offer a drink or invite the individual to the «Boss’s Office» to undergo «Qualification» (see Phen_0004). The image provided is the one that most closely resembles the interior of the illusion.",
    biosphere: "Most of the «people» observed within the sector’s illusory interiors are, in fact, stationary or statically positioned mannequins, utilized by the environment as set dressing. The only true biological species endemic to this Liminality is the faceless mimic known as *Opifex Mendax*. Outwardly, they are perfect replicas of human beings, save for their faces, which are replaced by a seamless expanse of smooth skin. They navigate their surroundings via echolocation and have no need for sustenance; upon encountering a wanderer, they persistently offer them a drink or insist that they accompany them to the 'Boss’s Office.' When a wanderer refuses, an *Opifex Mendax* may employ various forms of manipulation—or simply drag the individual toward the 'Office' by force. Occasionally, other organisms—such as *Opifex Conductor* or *Caecus Contrahens*—may also be encountered, each manifesting in a specific form within this illusory realm: the 'Conductors' appear as well-groomed, muscular figures, while the Blindmen (*Caecus Contrahens*) take the guise of somewhat deranged individuals dressed in black suits.",
    structures: "Mendacius is known for its illusory properties, which cause wanderers to perceive things that are not actually there. One example is the 'Ballrooms'—vast spaces featuring a stage where people sing, tables and chairs, and high ceilings. Upon closer inspection, however, these turn out to be empty rooms, devoid of any of the aforementioned features. In place of the people, there are gray, chaotically arranged mannequins; instead of legs, they have wheels connected by metal beams. Beyond the ballrooms, one may also encounter lobbies, casinos, and bars—all of which, when stripped of the illusion, are identical to the ballrooms. An exception, however, is the 'Boss’s Office'—a sealed space that an ordinary person cannot enter without being accompanied by an *Opifex Mendax*. It is within this 'Office' that the 'Qualification' (see Phen_0004) takes place, a process after which wanderers themselves become *Opifex Mendax*. Nothing further is known about this office.",
    tips: "Upon encountering creatures of the *Opifex Mendax* species, immediately decline any offers they make and head in the opposite direction. Do not be afraid to resist if attacked. The only way out is to keep moving forward. As a wanderer ventures deeper and deeper into Mendacius, the illusions will gradually fade; meanwhile, translucent credits will appear within the wanderer’s field of vision—specifically on the left side—identifying the person traversing this space as the 'Main Character.' Wanderers rarely notice this, and those who do generally find it annoying. Eventually, the credits will cease, the illusions will vanish, and you will arrive at the final destination among The Main Liminalities: Scotos.",
    hazardClass: "Features non-Euclidean geometry and psychological effects; the local fauna consists exclusively of sentient beings that can be classified as predators. Dangerous. Entry and exit are considered straightforward."
    }
}
},
        {
        id: "LIM_0007",
        type: "liminalityM",
        hazard: "CLASS 0",
        image: "images/Scotos.jpg",
        translations: {
        ru: {
            title: "СКОТОС",
            description: "Скотос является архитектурным близнецом Мендациуса, однако полностью лишён его сенсорных иллюзий и энергетической активности, представляя собой истинный, неосвещённый облик данного типа конструкций. Данная Лиминаль представляет собой бесконечную сеть пустых, холодных коридоров и комнат из голого серого бетона с открытыми прямоугольными проёмами без дверных полотен. В отличие от Мендациуса, в Скотосе полностью отсутствует психологическое воздействие, освещение погружено в абсолютную непроглядную тьму, а пространство подчиняется строгой евклидовой геометрии (см. Глоссарий). Данный сектор замыкает Основной Список Лиминалей НИЗФА.",
            biosphere: "Отсутствует.",
            structures: "Отсутствует.",
            tips: "Выход из Скотоса на данный момент не обнаружен. Категорически не рекомендуется проникать в данную Лиминаль без мощных автономных источников света и запаса провизии. В условиях полной сенсорной депривации и отсутствия ориентиров перемещение по коридорам не даёт тактического преимущества и лишь ускоряет истощение ресурсов.",
            hazardClass: "Безнадёжный."
            },
        en: {
            title: "SCOTOS",
            description: "Scotos is an architectural twin to Mendacius; however, it is entirely devoid of the latter’s sensory illusions and energetic activity, representing the true, unilluminated form of this type of structure. This Liminality consists of an infinite network of empty, cold corridors and rooms made of bare gray concrete, featuring open rectangular apertures in place of doors. Unlike Mendacius, Skotos exerts no psychological influence whatsoever; it is shrouded in absolute, impenetrable darkness, and the space adheres strictly to Euclidean geometry (see Glossary). This sector concludes the NESBFA's Main Liminalities list.",
            biosphere: "None.",
            structures: "None.",
            tips: "No exit from Scotos has been discovered to date. Entering the sector without powerful, independent light sources and a supply of provisions is strictly discouraged. Given the conditions of total sensory deprivation and the complete absence of landmarks, moving through the corridors offers no tactical advantage and only serves to accelerate the depletion of resources.",
            hazardClass: "Hopeless."
            }
      }
},
    {
id: "LIM_0008",
type: "liminalityO",
hazard: "CLASS 2-EG",
image: "images/AHEn-C2EHE.webp",
translations: {
ru: {
    title: "REn-C2HE: «САЛУС»",
    description: "REn-C2HE является первой Лиминалью из категории дополнительных секторов, открытой посредством шлюзовых дверей (см. Phen_0001). Сектор представляет собой заброшенное здание медицинского назначения, лишённое отделки и оборудования, отчего выглядит примитивно и запущенно. Подобно Этернитасу (LIM_0002), пространство здесь подчиняется неевклидовой геометрии (см. Глоссарий), что крайне затрудняет навигацию. В конструкции присутствуют оконные проёмы и лестничные марши, однако дверные полотна полностью отсутствуют. Искусственные осветительные приборы в секторе не обнаружены; единственным источником освещения служат яркие направленные лучи неизвестного происхождения, проникающие снаружи сквозь окна, щели и проломы в стенах и визуально имитирующие солнечный свет. Стены, пол и потолок состоят из бетона. Стены имеют бежевый цвет, а наверху часто у них можно заметить ржавую проволку. Пол имеет тёмно-красный, сероватый оттенок цвета, а также на нём можно встретить архитектурный мусор, а иногда и использованные шприцы. Содержимое шприцов сильно разнится, однако самым частым была кровь группы A или AB, стоячая вода и мочевая кислота. Потолок имеет оттенок цвета похожий на цвет стен, но менее насыщенный и более яркий. Иногда в полу или на потолке можно встретить дыры. Эти дыры могут иметь разный размер и разную глубину: от одного этажа до нескольких сотен этажей. Из-за такой вариативности в глубине падать в дыры не стоит, ведь можно запросто разбиться и умереть. Иногда в коридорах можно встретить и ржавые трубы, которые идут в неизвестном направлении. Известно, что по ним идёт углекислый газ (CO₂), сочетаемый с сероводородом, который рассеивается через оконные проёмы и дыры, не делая данную Лиминаль опаснее. Такие трубы идут через всю Лиминаль REn-C2HE.",
    biosphere: "Полностью отсутствует. В пределах сектора не зафиксировано ни одного представителя флоры, фауны или микроорганизмов. Из-за этого Лиминаль считается полностью стерильной.",
    structures: "К особым структурам REn-C2HE можно отнести комнаты, которые находятся за дверными проёмами. Все эти комнаты имеют примерно 6 оконных проёмов, а также одна нерабочая люстра на потолке. У каждого окна стоит койка с одним матрасом и подушкой, а рядом с койкой всегда располагается тумбочка. У входа также можно заметить элемент декора, похожий на небольшой шкафчик, внутри которого, как и в тумбах, ничего нет. Здесь часто можно найти те-же шприцы, что и вы коридорах, а также есть оборванная одежда и коробки из под лекарств, чьи имена нечитаемы из-за «Дублирования» (см. Phen_0002). Содержимое таких коробок всегда пустое.",
    tips: "При входе в REn-C2HE категорически запрещено поднимать любые шприцы с пола и вкалывать их себе в тело. Всегда смотрите под ноги, ведь вы можете упасть в глубокую яму и разбиться. Есть два известных способа выхода. Если следовать за трубами, то можно прийти к Пространственному шву (см. Phen_0003) между REn-C2HE и Дитом. Другой-же способ выхода встречается почти везде, за исключением некоторых спутников и Лиминалей, а именно «Случайные створки» (см. Phen_0001), способные отправить странников в разные Лиминали, в зависимости от символа на табличке.",
    hazardClass: "Присутствуют хрупкие плоскости, полно ям, а также труб и шприцов с различными субстанциями. Безжизненно. Вход считается простым, выход считается затруднительным. Символ двери: «+»"
},
en: {
    title: "REn-C2HE: «SALUS»",
    description: "REn-C2HE is the first Liminality from the category of supplementary sectors to be accessed via airlock-style doors (see Phen_0001). The sector consists of an abandoned medical facility, stripped of all finishes and equipment, giving it a primitive and dilapidated appearance. Much like Eternitas (LIM_0002), the space follows non-Euclidean geometry (see Glossary), which makes navigation extremely difficult. While the structure includes window openings and staircases, there are no doors anywhere. There is no artificial lighting; the only illumination comes from bright, directional beams of unknown origin that enter through windows, cracks, and holes in the walls, visually mimicking sunlight. The walls, floors, and ceilings are made of concrete. The walls are beige, often featuring rusted wire near the top. The floor is a dark, reddish-gray color and is littered with construction debris—and, occasionally, used syringes. The contents of these syringes vary significantly, though they most commonly contain blood (type A or AB), stagnant water, or uric acid. The ceiling is similar in color to the walls, though lighter and less saturated. Holes of varying sizes and depths—ranging from a single floor to several hundred stories—can sometimes be found in the floors or ceilings. Given this extreme variation in depth, falling into these holes is highly dangerous and can easily be fatal. Rusted pipes, which lead in unknown directions, can also be found in the corridors; it is known that they carry carbon dioxide. (CO₂), combined with hydrogen sulfide, disperses through window openings and holes, without making this Liminality any more dangerous. Such pipes run throughout the entire REn-C2HE Liminality.",
    biosphere: "Completely absent. Not a single representative of flora, fauna, or microorganisms has been detected within the sector. For this reason, Liminal is considered entirely sterile.",
    structures: "Specific structures within REn-C2HE include rooms located beyond doorways. Each of these rooms contains approximately six window openings, as well as a non-functional chandelier on the ceiling. Beside each window, there is a cot equipped with a mattress and a pillow, accompanied by a bedside table. Near the entrance, one can also find a decorative element resembling a small cabinet; like the bedside tables, these are always empty. Items such as the syringes found in the corridors are frequently encountered here, along with tattered clothing and medicine boxes—the labels of which are illegible due to «Duplication» (see Phen_0002). These boxes are invariably empty.",
    tips: "Upon entering REn-C2HE, it is strictly forbidden to pick up any syringes found on the floor or to inject their contents into your body. Always watch where you step; you could fall into a deep pit and be killed. There are two known ways to exit. Following the pipes can lead you to a 'Spatial Seam' (see Phen_0003) located between REn-C2HE and Dit. Another exit method—found in almost all areas, with the exception of certain satellites and Liminals—consists of 'Random Portals' (see Phen_0001); these can transport wanderers to various Liminals, depending on the symbol displayed on the attached plaque.",
    hazardClass: "Contains fragile surfaces, numerous pits, as well as pipes and syringes filled with various substances. Lifeless. Entry is considered easy; exit is considered difficult. Door symbol: «+»"
    }
  }
},
       {
id: "LIM_0009",
type: "liminalityO",
hazard: "CLASS 6.",
image: "images/TherminusAKATheEnd.jpg",
translations: {
ru: {
    title: "LEn-C5HGP: «ТЕРМИНУС»",
    description: "LEn-C5HGP, имеющий кодовое имя «Терминус» и кличку «Ложная надежда» является библиотекой неизвестного размера, в которой, по большей части, отсутствует освещение. Пол в каждой комнате библиотеки покрыт серым ковролином, при ходьбе по которому не происходит никакого шума. Стены состоят из штукатурки и имеют пастельные цвета, подобные тем, что можно найти в Янусе, однако здесь можно встретить и более насыщенные оттенки, в основном, оранжевые и синие. Потолок состоит из целлюлозного утеплителя, под которым находятся балки из прочного металла, которые держат потолок. На этих балках, собственно и располагается освещение, коим являются длинные люминесцентные лампы, издающие тихий гул. У стен можно заметить большое количество деревянных полок, предположительно, состоящих из дерева, похожего на дуб или сосну. На этих самых полках находятся различные книги, которые поддались «Дублированию» (Phen_0002), из-за чего имеют только обложки с искажённым текстом и инициалами авторов. Открыть книги невозможно, так как вместо бумажных страниц там можно увидеть бетон белого цвета, на котором нарисованы линии чёрного цвета. Они выглядят так, как будто их рисовали с помощью засохшего рабочего маркера. Однако были и случаи, когда можно было увидеть открытые книги в пределах Терминуса. Эти самые книги также нельзя пролистнуть, а инициалы и название полностью отсутствуют, но зато можно прочитать сам текст. В тексте присутствует большое количество синтаксических и логических ошибок, а также много странных символов. Эти самые открытые книги можно найти на круглых столиках, состоящих из стекла. Эти столики изредка можно встретить в свободных местах, где нет полок. Также в пределах этой Лиминали можно встретить колонны, на которых развешаны листовки со всякими афишами, а иногда и с бумагами, где написано, что это место продаётся. Продавец, а именно его номер, не указан, ибо его номер замазан, примерно также, как это делается в Янусе. Здесь нет каких-либо дверей, но есть вентиляции и розетки. Розетки здесь работают, и к ним подключены компьютерные терминалы. Сами терминалы имеют пузатые мониторы из девяностых годов XX века, а при включении можно заметить странные обои, которые являются простым красным фоном с чёрным текстом, у которого на белом фоне написано: «。度尺遍普的鳥灰納唐克麥的」理真「為名解了不眾觀為因，的止禁被是子猴的車行自騎看觀，則法睛眼據根», что в переводе выдаёт абсурдный текст про запрет на просмотр обезьяны на велосипеде по закону вселенской серой птицы по имени «Верити» (возможно, это имя здесь является обрывком в памяти странника как шутка или как имя знакомого, однако это не доказано). На рабочем столе можно заметить пару программ, например, «Мой Компьютер», «Корзина» и программа, которая работает как браузер. Этот браузер медленно работает, а также имеет небольшие странности (например, текст выходит за поле поиска, или-же могут быть открыты вкладки, которые нельзя закрыть). В пределах Терминуса работает и неевклидова геометрия, которая работает здесь активнее чем в Этернитасе или Дите. Если человек пойдёт вперёд и пойдёт до конца какой-то комнаты, то повернувшись назад он упрётся в стену или окажется в начале коридора. Рано или поздно любое живое существо, попавшее в Терминус, начнёт видеть так-называемую «Реальность», которая на деле-же является «Матрицей» (см. Phen_0009), которую сгенерировал мозг создания от отчаяния и безысходности. Создание начнёт верить в то, что придумало так сильно, что забудет о том, что вообще оно было в пределах Фористуры. После нескольких дней видений организм умирает от голода, обезвоживания или-же банального истощения, и в последние секунды жизни «Матрица» уходит, оставляя лишь ту самую библиотеку Терминуса, с которой всё и началось.",
    biosphere: "Полностью отсутствует и не может существовать любая флора и фауна.",
    structures: "Отсутствуют.",
    tips: "Попадание в LEn-C5HGP критически опасно: если «Матрица» (Phen_0009) полностью захватит сознание, спасение станет невозможным. Сразу после входа включите камеру любого цифрового устройства и ориентируйтесь исключительно по её дисплею, так как оптика не подвержена когнитивной иллюзии. Не садитесь за стеклянные столики, не вчитывайтесь в тексты открытых книг и экранов терминалов - немедленно попытайтесь найти выход (если он есть), пока не потеряли связь с реальностью.",
    hazardClass: "Присутствует сильное психологическое влияние, а также неэвклидова геометрия. Жизнь невозможна из-за ранее упомянутого влияния. Вход считается простым, а выход невозможен. Символ двери: «Ω»"
},
en: {
    title: "LEn-C5HGP: «TERMINUS»",
    description: "LEn-C5HGP, codenamed «Terminus» and nicknamed «False Hope», is a library of unknown dimensions that is, for the most part, devoid of lighting. The floor in every room is covered in gray carpeting, which produces no sound when walked upon. The walls are plastered and finished in pastel tones—reminiscent of those found in Janus—though more saturated hues, primarily orange and blue, can also be seen. The ceiling consists of cellulose insulation supported by sturdy metal beams. These beams also house the lighting: long fluorescent tubes that emit a faint, low-pitched hum. Along the walls, there are numerous wooden shelves—likely made of a material resembling oak or pine—holding various books. These books have been affected by «Duplication» (Phen_0002); they consist only of covers featuring distorted text and author initials. It is impossible to open these books, as the pages have been replaced by white concrete marked with black lines—resembling strokes made by a dried-out permanent marker. Occasionally, however, open books have been encountered within Terminus. While these, too, cannot be leafed through—and lack both titles and author initials—the text itself is legible. The content is riddled with syntactic and logical errors, interspersed with a variety of strange symbols. These open books are typically found resting on round, glass-topped tables, which appear sporadically in open spaces where there are no shelves. Furthermore, within this Liminality, one may encounter columns upon which... Flyers and various posters are hung up, sometimes accompanied by notices stating that the property is for sale. The seller’s contact information—specifically their phone number—has been obscured, much like the redactions seen in Janus. There are no doors here, though ventilation ducts and electrical outlets are present. The outlets are functional, powering computer terminals equipped with the bulky, rounded monitors characteristic of the 1990s. Upon startup, the screens display an odd wallpaper: a plain red background featuring black text—which, when translated, reveals an absurd decree prohibiting the viewing of a monkey riding a bicycle, citing the «law of the universal gray bird named 'Verity'» (it is unclear whether this name is a fragment of the wanderer’s own memory—perhaps an inside joke or the name of an acquaintance—though this remains unproven). On the desktop, one can find a few icons, such as «My Computer», the «Recycle Bin», and a web browser. The browser runs sluggishly and exhibits peculiar glitches—for instance, text may spill outside the search bar, or tabs may appear that cannot be closed. Non-Euclidean geometry is also at play within Terminus, manifesting even more intensely than in Eternitas or Dis. If a person walks to the far end of a room and then turns around, they might find themselves facing a solid wall or suddenly appearing back at the start of the corridor. Sooner or later, any living being that enters Terminus begins to perceive what is referred to as «Reality»—which, in truth, is a «Matrix» (see Phen_0009), generated by the creature’s own brain out of despair and hopelessness. The creature begins to believe so strongly in what it has conjured up that it forgets it was ever within the confines of Foristura. After several days of these visions, the organism dies—from starvation, dehydration, or simple exhaustion—and in the final seconds of life, the «Matrix» fades away, leaving behind only the very library of Terminus where it all began.",
    biosphere: "Any flora and fauna are completely absent and cannot exist.",
    structures: "None.",
    tips: "Entering LEn-C5HGP carries extreme lethality: once the «Matrix» (Phen_0009) takes hold, escape becomes impossible. Immediately upon entry, activate a digital camera and navigate strictly via its display, as optical sensors are immune to the cognitive illusion. Do not sit at the glass tables or study the open books and terminal screens. Focus entirely on locating an exit (if there even is one) before losing touch with reality.",
    hazardClass: "There is a strong psychological influence, as well as non-Euclidean geometry. Life is impossible due to the aforementioned influence. Entry is considered simple, while exit is impossible. Door symbol: «Ω»"
    }
  }
},
{
    id: "LIM_0010",
    type: "liminalityO",
    hazard: "CLASS 0",
    image: "images/NoPhotoNormalLiminalis.png",
    translations: {
    ru: {
        title: "HOEN-C0Hn: «ФОРТУНА»",
        description: "HOEN-C0Hn, известный как «Фортуна» и имеющий клички «Винтажный отель» и «Мендациус но настоящий» - это бесконечный отель, стиль которого походит на стиль отеля 30-ых или 40-ых годов XX века. Здесь есть древесный пол из тёмного дуба, бархатные ковры с золотыми узорами, а также стены, на верхней половине которых есть дамасские обои бежевого цвета, а нижняя полностью гладкая, белая поверхность. Между обоями и пустой белой частью присутствует бардюр",
        tips: "Если вы не хотите здесь оставаться, то вы можете попробовать сделать ноуклип. Это единственный известный выход отсюда на данный момент. Он ведёт на Янус.",
        hazardClass: "Безжизненно. Символ двери: «♣»"
    },
    en: {
        title: "HOEN-C0Hn: «FORTUNA»",
        description: "PEn-C0EGHn is an empty, endless complex of pure white, shiny pool tiles. These tiles are found on all surfaces, like the floor or wall. The architecture here is peculiar and quite chaotic: For example, one room may have a staircase on the ceiling, another is filled with columns. You can often see windows on the walls, from which you can see a clear, blue sky, in which the sun or moon is not visible. From these windows comes light, the only light in all of this Liminality. Water can also often be found on the floor. This water has a turquoise color and is crystal clear. Some studies have shown that there is salt in the water, which is considered safe to consume. Sometimes you can find holes in the floor filled with water. These pits can have different sizes, shapes and depths. But there is one feature everywhere: no fences, and the same crystal clear water.",
        tips: "If you don’t want to stay here, you could try to noclip. It’s the only known way out of here at the moment. It leads to Janus.",
        hazardClass: "Lifeless. Door symbol: «♣»"
        }
    }
},
    {
    id: "LIM_0011",
    type: "liminalityO",
    hazard: "CLASS 2-P",
    image: "images/FEn-C2PHSP.jpg",
    translations: {
    ru: {
        title: "FEn-C2PHSP: «Аллея»",
        description: "FEn-C2PHSP состоит из длинного коридора, который извивается по мере продвижения. По бокам коридора находится декор, сильно напоминающий советские здания времён Никиты Хрущёва. Этот декор имеет множество окон и имеет одну дверь на каждые 25 метров. Входить в двери строго запрещено из-за внутренней аномалии, которая заставляет людей испытывать сильное желание войти ещё глубже в эту местность. За окнами находится розовый свет, который как раз составляет большую часть интерьера того, что находится за дверьми. В коридоре также присутствует искусственный снег, который не тает. Иногда в нём появляются ямки, и в них видно пол с шахматным узором. Этот пол считается очень скользким, поэтому наступать на него не рекомендуется. Потолок обклеен обоями, напоминающими светлое, дневное небо с облаками. Каждые 10 метров здесь стоят фонари и скамейки, у которых с двух сторон имеются такие-же искуственные кусты зелёного цвета, посаженные в горшки. Фонари постоянно горят и не издают никаких звуков. Здесь также играет спокойная музыка, источник которой не был найден. Предполагается, что источником этого звука может быть то, что находится за дверью в каждом из декоративных входов в места с розовым светом, однако доказать это нельзя, поскольку из этих мест ещё никто не возвращался.",
        tips: "Игнорируйте двери по бокам коридора. Не пытайтесь сделать ноуклип в попытке выхода из FEn-C2PHSP; это приведёт сильным травмам и имеет высокий риск смерти. Вместо этого, если вам не хочется тут оставаться, то просто идите вперёд. Рано или поздно, вы дойдёте до конца и увидете металлическую дверь. Войдя в неё, вы попадёте в Вевоис",
        hazardClass: "Психологические эффекты. Символ двери: «❄»"
    },
    en: {
        title: "FEn-C2PHSP: «The Alleyway»",
        description: "FEn-C2PHSP consists of a long corridor that winds as it progresses. The sides of the corridor feature decor strongly reminiscent of Soviet-era buildings from the time of Nikita Khrushchev. This decor includes numerous windows, with one door appearing every 25 meters. Entering these doors is strictly prohibited due to an internal anomaly that compels individuals to venture even deeper into the area. Beyond the windows lies a pink light, which also fills much of the interior space behind the doors. The corridor is covered in artificial snow that does not melt. Occasionally, gaps appear in the snow, revealing a checkered floor underneath; this surface is extremely slippery, and stepping on it is not advised. The ceiling is covered in wallpaper depicting a bright, daytime sky with clouds. Every 10 meters, there are lampposts and benches, flanked by potted artificial green bushes. The lampposts remain constantly lit and emit no sound. A calm, ambient music also plays, though its source has never been identified. It is hypothesized that the sound may originate from the spaces behind the doors—the areas bathed in pink light—but this cannot be proven, as no one who has entered these spaces has ever returned.",
        tips: "Ignore the doors along the sides of the corridor. Do not attempt to noclip your way out of FEn-C2PHSP; doing so will result in severe injuries and carries a high risk of death. Instead, if you do not wish to remain here, simply keep moving forward. Sooner or later, you will reach the end and see a metal door. Passing through it will take you to Vejovis.",
        hazardClass: "Psychological effects. Door symbol: «❄»"
        }
    }
},
      {
    id: "LIM_0012",
    type: "liminalityO",
    hazard: "CLASS 2-P",
    image: "images/PHS-C2PHEP.jpg",
    translations: {
    ru: {
        title: "PHS-C2PHEP: «Диссоциация»",
        description: "PHS-C2PHEP представляет из себя маленький, уютный домик, выполненный в милом стиле. Стены дома покрашены либо в белый, либо в ярко-розовый цвет, обвешаны игрушками и всякими другими аксессуарами, связанными с японской поп-культурой. В доме есть 2 этажа. На первом находится кухня, туалет и гостиная. Все эти комнаты выполнены в милом стиле, имеют много плакатов и игрушек. Посуда на кухне стеклянная и имеет белый цвет. Она идеально чиста, как и вся эта Лиминаль. Второй этаж имеет две спальни, а также ещё один туалет. Одна спальня большая и вход в неё находится с краю. Другая поменьше и находится по середине этажа. В туалетах работают все системы, идёт вода и можно стирать вещи. В гостинной много сидушек… То, что было описано ранее, это то, что пытается воссоздать мозг, находясь здесь. Каждый попавший сюда странник ловит диссоциацию, как-будто после сильной психологической травмы. На деле-же дом архитектурно идентичен иллюзии, но он заброшен. Тут нет света, игрушек, плакатов. Вместо этого тут выбиты стёкла, разбросаны бутылки алкоголя, а в большой спальне можно найти кровь неизвестного происхождения. Но, неважно, находишься ли ты в диссоциации или нет, есть одна иллюзия, которая никогда не уходит. Некоторые странники зовут её «Мистер Кит»: высокий, тощий гуманоид чёрного цвета, иногда испарающийся в пространстве. Эта иллюзия будет постоянно ходить сзади вас. Не подпускайте близко. Не смотря на то, что это иллюзия, последствия при контакте будут очень даже реальны. Вы уйдёте в ещё более сильную диссоциацию, получите травму так и физическую, так и ментальную. И так будет снова и снова, пока от тебя ни останется ничего, кроме глубоких ран, синяков и большого объёма крови.",
        tips: "Попытайтесь выйти из дома. Может быть, вы куда-нибудь попадёте",
        hazardClass: "Психологические эффекты, безжизненно. Символ двери: «୨୧»"
    },
    en: {
        title: "PHS-C2PHEP: «Dissocialization»",
        description: "PHS-C2PHEP is a small, cozy house designed in a «cute» aesthetic. Its walls—painted either white or bright pink—are adorned with toys and various accessories linked to Japanese pop culture. The house consists of two floors: the ground floor contains a kitchen, a restroom, and a living room, all decorated in that same cute style and filled with posters and toys. The kitchenware, made of white glass, is spotlessly clean—much like everything else in this Liminality. The second floor houses two bedrooms and another restroom; one bedroom is large and located at the edge of the floor, while the smaller one is situated in the center. The plumbing in the restrooms is fully functional—water runs, and it is even possible to do laundry. The living room is furnished with plenty of seating... However, what has been described so far is merely a construct of the mind—an attempt by the brain to make sense of its surroundings. Every wanderer who arrives here experiences a profound sense of dissociation, akin to the state following severe psychological trauma. In reality, the house is architecturally identical to the illusion, but it is abandoned. There are no lights, toys, or posters; instead, the windows are shattered, empty alcohol bottles lie scattered about, and in the larger bedroom, one can find traces of blood of unknown origin. Yet, regardless of whether or not you are experiencing dissociation, one particular illusion remains constant. Some wanderers call it «Mr. Kit.»: A tall, black, skinny humanoid figure that sometimes disappears in space. This entity will constantly follow right behind you—do not let it get too close. Even though it is an illusion, the consequences of physical contact are all too real: you will fall into an even deeper state of dissociation and suffer both physical and mental trauma. And this will happen again and again, until nothing is left of you but deep wounds, bruises, and a large amount of blood.",
        tips: "Try exiting the house. Maybe, you will get somewhere.",
        hazardClass: "Psychological effects, lifeless. Door symbol: «୨୧»"
        }
    }
},
          {
    id: "LIM_0013",
    type: "liminalityO",
    hazard: "CLASS 4-GP",
    image: "images/IMs-c0RryjoHn.jpg",
    translations: {
    ru: {
        title: "IMs-C0rryjoHn: «Воскресенье»",
        description: "Эта Лиминаль представляет собой Почти-что бесконечное скопление комнат, в которых изобРажены разные ситуации, изОбражённые в виде СТранИчек комикса. Стены в каждой коМнатЕ являются голубыми, имеют сиНие плинтусы, а также у них не видно потолка. Некоторые комнаты могут иметь другие оттенки стен, например, жёлтые или красные. В почти каждой такой комнате присутствуют картонные фигуры подобия персонажей Джима Дэвиса из комиксов о коте Гарфилде, которые изображают разные ситуации. Комнаты менЯются вне взора, и если ты хоть на секунду отвернёшься, то комната смениться. Некоторые комнаты изображают очень странные, порой абсурДные, до Жути сюрреалистичные ситуации. При этОм всём, тут присутствует абсолютная тишина, где Нельзя услышать даже свой собственный топот или дыхание, даже если ты попытаешься вслушаться. На фото изображён экземпляр одной редкой комнаты.",
        tips: "Если вас сводят с ума эти комнаты, в которых отсутствует какая-либо частица жизни, то попытайтесь открыть какие-нибудь двери в комнатах. Они все ведут в FEn-C2PHSP",
        hazardClass: "Психологические эффекты, безжизненно. Символ двери: «☕︎»"
    },
    en: {
        title: "IMs-C0rryjoHn: «Sunday»",
        description: "This Liminality consists of a near-Infinite collection of rooMS, each depicting variOus scenaRios pResented in the stYle of comic book panels. The walls in every room are light blue with dark blue baseboards, and the ceilings are nowhere to be seen. Some rooms may feature walls in different shades, such as yellow or red. Almost every room contains cardboard cutouts resembling characters from Jim Davis’s *Garfield* comics, arranged to depict variOus situatioNs. The rooms shift whenever they are out of sight; if you look away for even a second, the room will change. Some of these spaces depict highly bizarre, occasionally absurd, and unsettlingly surreal scenarios. Throughout it all, there is an absolute silence—so profound that you cannot hear your own footsteps or even your own breathing, no matter how hard you strain to listen. The photograph shows an example of one such rare room.",
        tips: "If these rooms are driving you crazy, in which any particle of life is missing, then try to open some doors in the rooms. They all lead to FEn-C2PHSP",
        hazardClass: "Psychological effects, lifeless. Door symbol: «☕︎»"
        }
    }
},
        {
    id: "LIM_0014",
    type: "liminalityO",
    hazard: "CLASS N/A",
    image: "images/NoPhotoNormalLiminalis.png",
    translations: {
    ru: {
        title: "UEn-C5HA: «Замешемаптеримышления»",
        description: "Каждый, кто заходил в границы UEn-C5HA начинал стремительно терять память, терять осознанность, терять себя. Можем ли мы винить себя в собственной любопытности? Порой это так хочется сделать, но так трудно. А есть ли оно вообще?",
        tips: "Что можно сделать в помощь, если человек потеряет себя? Возможно ли оно всё? Что это? Я...",
        hazardClass: "При попадении в Лиминаль появляется тяжёлая деменция. Символ двери: «ε»"
    },
    en: {
        title: "UEn-C5HA: «Postaweneconfusion»",
        description: "Anyone who entered the boundaries of UEn-C5HA began to rapidly lose their memory, their awareness, and their very self. Can we blame ourselves for our own curiosity? Sometimes one truly wants to, yet it is so difficult. And does such a thing as «blame» even exist at all?",
        tips: "What can be done to help if a person loses themselves? Is any of this even possible? What is it? I...",
        hazardClass: "Anyone entering this Liminality gets severe dementia. Door symbol: «ε»"
        }
    }
},
    {
    id: "LIM_0015",
    type: "liminalityO",
    hazard: "CLASS 3-EP",
    image: "images/Party that never Was =).jpg",
    translations: {
    ru: {
        title: "FUN-C3HEP: «Вечеринка, Которой не Было.»",
        description: "FUN-C3HEP, также известный как «Вечеринка, Которой не Было» или просто «Веселье» - это комплекс, состоящий из комнат для вечеринок. Стены большинства таких комнат имеют разные цвета, а иногда могут иметь цвет, который может быть виден только через гаджеты (такие цвета являются серыми для человеческого глаза). Пол таких комнат состоит из плиток, а иногда имеет ламинат, имеющий древесный узор. На потолке висят лампы, которые никогда не угасают, и вечно сияют, освещая пространство FUN-C3HEP. Здесь можно найти и мебель с декором, как например, столы и стулья, украшенные для какого-то праздника, шары, гирлянды и тп. Здесь можно найти и двери. Они все имеют белый цвет и ведут либо в коридоры, либо в другие комнаты. При этом всём, здесь отсутствует какой-либо шум: тут нет ни шума ламп, ни праздничной музыки. Даже если вы попытаетесь лопнуть шарик, то вы всё равно ничего не услышите. Но, в один момент, уходя в глубины FUN-C3HEP, вы начнёте замечать странных манекенов, одетых в бежевую одежду, и на голове которых есть картонные пакеты, с жёстко-нарисованной красным маркером улыбкой. Эти манекены собираются в кучи, и являются безопасными, пока вы на них смотрите, и они-же издают единственный шум во всей этой Лиминали: тихий, искажённый смех. Как только вы перестанете смотреть на них, манекены сменят позицию и окажутся ближе к вам. Точно неизвестно, что происходит с теми, кто не смотрел на них слишком долго.",
        tips: "Не пытайтесь заходить слишком глубоко. При встрече с аномальными манекенами рекомендуется покинуть место, не прерывая зрительного контакта. Здесь есть три выхода. Если вы спуститесь через люк в полу, то вы окажитесь в пределах UEn-C5HA, однако из-за свойств данной Лиминали данный выход не советуется. Вторым-же выходом является дверь «Запасного выхода». Войдя в неё, вы войдёте в просторы Вевоиса. Третий выход - ноуклип. Сделав его, вы войдёте в COm-C0HN.",
        hazardClass: "Агрессивная окружающая среда, Психологическое воздействие. Символ двери: «=)»"
    },
    en: {
        title: "FUN-C3HEP: «The Party That Never Was»",
        description: "FUN-C3HEP, also known as «The Party That Never Was» or simply «The Fun», is a complex consisting of various party rooms. The walls in most of these rooms are brightly colored; some even feature hues visible only through electronic devices—appearing as shades of gray to the naked eye. The floors are covered in either tiles or wood-patterned laminate. The ceilings are lined with lamps that never dim, casting a perpetual glow over the entire FUN-C3HEP space. The area is furnished with tables and chairs—all decorated for a celebration—along with balloons, garlands, and similar festive items. There are also doors, all painted white, which lead either into corridors or into other rooms. Despite the festive setting, the space is completely silent; there is no hum from the lights, nor is there any party music. Even if you were to pop a balloon, you would hear absolutely nothing. However, as you venture deeper into FUN-C3HEP, you may begin to encounter strange mannequins dressed in beige clothing. Each one wears a cardboard bag over its head, featuring a crude, red-marker-drawn smile. These mannequins tend to gather in clusters; they remain harmless as long as you keep your eyes on them. They are also the only source of sound in this Liminality: a faint, distorted laughter. The moment you look away, the mannequins will shift their positions, appearing closer to you than before. It is not entirely clear what happens to those who fail to keep their gaze fixed upon them for too long.",
        tips: "Do not attempt to venture too deep. If you encounter anomalous mannequins, it is recommended that you leave the area without breaking eye contact. There are three exits here. Descending through the floor hatch will take you into UEn-C5HA; however, due to the properties of this Liminal, this exit is not advised. A second exit is the «Emergency Exit» door; passing through it will lead you into the expanse of Vejovis. The third exit is a noclip. Performing one will take you into COm-C0HN.",
        hazardClass: "Hostile enviorment, Psychological impact. Door symbol: «=)»"
        }
    }
},
    {
    id: "LIM_0015-A",
    type: "satellite",
    hazard: "CLASS 0",
    image: "images/The REAL FUN =))).webp",
    translations: {
    ru: {
        title: "FUN-C3HEP-A: «РЕАЛЬНОЕ веселье»",
        description: "FUN-C3HEP-A является разрушенной копией своей основной Лиминали. Стены здесь серые, а цвет виден только через камеру или гаджеты, плитки что на потолке, что на полу - монотонны. Большинство ламп, найденных здесь, являются разбитыми и нерабочими. Некоторые лампы работают, но это встретить можно крайне редко. На потолке висят шары, внутри которых грязная вода. Лужы этой воды, кстати, иногда можно увидеть на полу и столах со стульями, немалая часть которых тоже считается сломанной. Размер данного спутника считается неопределённым, но предполагается, что он гораздо меньше основного FUN-C3HEP. Тут даже отсутствуют манекены, найденные в основной Лиминали, как и выход. Информация об этом спутнике дошла до НЗФА только потому что была низкая связь и пару доказательств существования. Сейчас ведутся исследования.",
        tips: "Ты ничего не сможешь сделать. В конце концов, люк не зря считается ловушкой.",
        hazardClass: "Безнадёжный."
    },
    en: {
        title: "FUN-C3HEP-A: «The REAL fun»",
        description: "FUN-C3HEP-A is a ruined copy of its primary Liminality. The walls here are gray—with color visible only through a camera or other electronic devices—and the tiles on both the ceiling and the floor are monotonous. Most of the lamps found here are broken and non-functional; it is extremely rare to encounter one that still works. Spheres containing dirty water hang from the ceiling. Puddles of this water can occasionally be found on the floor, as well as on tables and chairs—many of which are also broken. The size of this satellite is indeterminate, though it is presumed to be significantly smaller than the original FUN-C3HEP. Notably, the mannequins present in the primary Liminal space are absent here, and there is no visible exit. The NBFA only learned of this satellite due to a weak, intermittent connection and a few pieces of evidence confirming its existence. Research is currently underway.",
        tips: "You can't do anything at this point. The trapdoor really is a trap door, after all.",
        hazardClass: "Hopeless."
        }
    }
},
    {
    id: "LIM_0016",
    type: "liminalityO",
    hazard: "CLASS 0",
    image: "images/COm-C0HN.jpg",
    translations: {
    ru: {
        title: "COm-C0HN: «Растяжка»",
        description: "COm-C0HN представляет из себя комплкс из коридоров, которые постелены красными, бархатными коврами, а также оснащены пластиковыми, белыми стенами, и отражающими потолками. Каждые 10 метров будут мелкие лампы, которые находятся на потолке. Они издают тихий гул, и иногда моргают. Слева и справа находятся двери, ведущие в обширные комнаты с бежевыми стенами и коврами, а также плиточными потолками с люминесцентными лампами, которые издают тихий гулл. На каждом терминале присутствует браузер, а также доступная сеть, у которой есть пароль. Пароль этот, на данный момент, является неизвестным. В браузере нет доступных сайтов, а вместо этого есть странные символы на синем фоне и куча грустных смайликов «=(». В таких комнатах есть много компьютерных терминалов, бумаги, а также ручек, в которых нет чернил. Кроме них, здесь также находят и манекенов, идентичных тем, что есть на Мендациусе. Были ещё и рапорты о том, что были принтеры, в которых была паразитическая краска (см. Org_Kin1_SpecB-1), но никаких доказательств этому нет. Площадь этой Лиминали оценивается в 14 на 60 км², что делает COm-C0HN довольно небольшим. Если зайти в самые глубины данной лиминали, то вы попадёте в недостроенную часть, где модно найти милькающие лампы, деревянные балки, а также стены и потолочные плитки. Здесь отсутствуют манекены и терминалы.",
        tips: "Чтобы отсюда выйти, вы можете попробовать найти выходы с табличкой выхода, или сделать ноуклип. Двери ведут в FUN-C3HEP, а ноуклип ведёт в Этернитас.",
        hazardClass: "Безжизненный. Символ двери: «=(»"
    },
    en: {
        title: "COm-C0HN: «Streching»",
        description: "COm-C0HN consists of a complex of corridors lined with red velvet carpeting, featuring white plastic walls and reflective ceilings. Small ceiling-mounted lamps are spaced every 10 meters; they emit a faint hum and occasionally flicker. Doors on either side lead into expansive rooms with beige walls and carpeting, as well as tiled ceilings equipped with fluorescent lights that also produce a low, humming sound. Each computer terminal provides access to a web browser and a network that requires a password—a password which, at present, remains unknown. The browser displays no accessible websites; instead, it shows strange symbols against a blue background, accompanied by numerous sad emoticons: «=(». These rooms contain many computer terminals, stacks of paper, and pens devoid of ink. Also present are mannequins identical to those found in Mendacius. There have been reports of printers containing a parasitic ink (see Org_Kin1_SpecB-1), though no evidence exists to support this. The area of ​​this Liminal space is estimated at 14 by 60 km², making COm-C0HN relatively small. Venturing into the deepest parts of this space leads to an unfinished section, characterized by flickering lights, exposed wooden beams, and incomplete wall and ceiling tiling. Mannequins and computer terminals are absent in this area.",
        tips: "To leave this place, you can try to find exits marked with an «EXIT» sign, or use noclip. The doors lead to FUN-C3HEP, while noclip leads to Eternitas.",
        hazardClass: "Lifeless. Door symbol: «=(»"
        }
    }
},
     {
    id: "LIM_0017",
    type: "liminalityO",
    hazard: "CLASS 0",
    image: "images/VBFEn-C1PHP.jpeg",
    translations: {
    ru: {
        title: "VBFEn-C1PHP: «Ночной Бор»",
        description: "VBFEn-C1PHP, известный как «Ночной Бор» или «Глубинные Леса» представляет из себя плоское пространство, пол которого состоит из искусственной травы. Каждые 3-5 метров здесь стоят сосновые деревья, высотой достигающих потолка. Потолок находится на высоте 460,25 метров и состоит из материала, поглащающего 99,9% света. Из аналогичного материала состоят и стены. Площадь этой Лиминали равна примерно 8000 км². И при этом везде отсутствует свет. Кроме того, по всей Лиминали исходит странное чириканье, от которого исходит сильное эхо. Точный источник не был найден.",
        tips: "Держитесь у стен. Рано или поздно, вы найдёте щель.",
        hazardClass: "Безжизненный. Символ двери: «𖠰»"
    },
    en: {
        title: "VBFEn-C1PHP: «Nighttime Pine-Forest»",
        description: "VBFEn-C1PHP, known as «Night Pine» or «Deep Forests», is a flat expanse with a floor covered in artificial grass. Every 3–5 meters, pine trees stand, reaching all the way to the ceiling. The ceiling is located at a height of 460.25 meters and is composed of a material that absorbs 99.9% of light; the walls are made of the same substance. This Liminality covers an area of ​​approximately 8,000 km², and it is entirely devoid of light. Furthermore, a strange chirping sound, which echoes intensely, can be heard throughout Liminality. Its exact source has not been found.",
        tips: "Stick to the walls. Sooner or later, you’ll find a gap.",
        hazardClass: "Lifeless. Door symbol: «𖠰»"
        }
    }
},
       {
    id: "LIM_0018",
    type: "liminalityO",
    hazard: "CLASS 3-EP",
    image: "images/TSHarlem-C4PHP.webp",
    translations: {
    ru: {
        title: "СТАНЦИЯ МЕЛРАГ",
        description: "Станция Мелраг представляет из себя вокзал, площадь которого равна 51000 м² (51 км²). По всему вокзалу можно встретить металлические балки, которые держат крышу и не дают ей упасть. За потолком вокзала находится ослепительный, белый свет. Из этого-же света состоят и стены. Рельсы, которые видны на вокзале, не имеют определённого расстояния, поскольку за пределы вокзала выйти невозможно никаким способом, кроме одного единственного. Этим способом является так-называемый «Поезд-А». Этот поезд выглядит так, как будто он был сделан в 30-ых годах, и внутри можно увидеть обои, которые идентичны обоям Януса. Освещение в вагонах Поезда-А имеет тёплый-оранжевый оттенок, а также от него-же (а именно от ламп) исходит тихий гул, параллельно играющий с радио, по которому крутят джазовую музыку 30-ых или 40-ых годов 20-ого века. Поезд приезжает каждый час, а куда уезжает - неизвестно, поскольку никто не смог получить связь, будучи в поезде. Были и рапорты от странников с пошатанной психикой, в которых говорилось, что поезд ведёт в «Весенние Холмы». Это остаётся недоказанным и по сей день. Кроме того, бродя по вокзалу, вы сможете увидеть множество странных, безликих существ, одетых в одежду моды тех-же времён, что и музыка на радио. И среди них можно встретить одно особое существо, известное как «Кондуит», «Джентельмен» или-же просто «Смотритель». Этот подвид Opifex Imitator имеет лицо, у которого присутствует вечный, широкий оскал. Они все одеты в одежду охраников, машинистов, и даже швейцаров. Этот подвид является действительно пассивным и просто наблюдает за странниками, попавшими на вокзал. Бывали и редкие случаи нахождения так-называемых Homo Melancholicus, которые выходили из вагонов, уходя в случайные точки вокзала. Они опасны тем, что могут вызвать экзистенциальный кризис, играя с разумом смотрящего на них странника. А после кризиса наступает моральное выгорание, после которого есть вероятность сделать самоубийство. К слову, именно из-за Синих Людей эта Лиминаль обладает классом 3-EP.",
        tips: "Не заходите в поезд. Не смотрите на Синих людей. Просто идите к выходу, и вы войдёте в Мендациус.",
        hazardClass: "Агрессивная окружающая среда, психологическое влияние. Символ двери: «TH𝔼 MELRꜲH §TATIꚘNN»"
    },
    en: {
        title: "THE MELRAH STATION",
        description: "The Melrah Station is a train station covering an area of 51,000 m² (51 km²). Throughout the station, metal beams can be found, supporting the roof and preventing it from collapsing. A blinding white light radiates from the ceiling of the station. The walls are also composed of this light. The tracks visible within the station are indefinite, as there is no way to leave the station except through the so-called «A-Train». This train looks as if it was built in the 1930s, and the wallpaper inside is identical to that of Janus. The lighting in the cars of Train A has a warm orange hue, and a quiet hum emanates from the lamps, which also plays jazz music from the 1930s or 1940s. The train arrives every hour, but its destination is unknown, as no one was able to establish contact while on the train. There have even been reports from mentally unstable travelers claiming the train leads to «Spring Hills». This remains unproven to this day. Furthermore, as you wander the station, you'll encounter numerous strange, faceless creatures dressed in the same period fashion as the music on the radio. Among them, you might encounter one special creature known as the «Conduit», the «Gentleman», or simply the «Overseer». This subspecies of Opifex Imitator has a face with a wide, perpetual grin. They are all dressed as guards, train drivers, and even doormen. This subspecies is truly passive, simply observing travelers arriving at the station. There have also been rare instances of so-called Homo Melancholicus emerging from the train cars and wandering off to random spots around the station. They are dangerous because they can trigger an existential crisis by playing tricks on the minds of those watching them. After the crisis, moral burnout sets in, leading to the possibility of suicide. Incidentally, it is because of the Blue Men that this Liminality is classified as a 3-EP.",
        tips: "Don't get on the train. Don't look at the Blue People. Just head to the exit, and you'll enter Mendacius.",
        hazardClass: "Hostile Enviorment, psychological impact. Door symbol: «TH𝔼 MELRꜲH §TATIꚘNN»"
        }
    }
},
    {
    id: "LIM_0019",
    type: "liminalityO",
    hazard: "CLASS 5-P",
    image: "images/OSENEn-C5PHP.jpg",
    translations: {
    ru: {
        title: "OSENEn-C5PHP: «После Смены»",
        description: "OSENEn-C5PHP очень сильно похож на Консус, но в отличии от него здесь нет определённой площади, а также здесь очень темно. Этажи здесь идут вниз и вверх бесконечно, а окна почти-что отсутствуют, но всё-же иногда есть. Их можно найти в тех местах, где много объёма, и там видно бесконечную пустоту, идущую и вверх, и вниз. Обычно, такие отверстия имеют квадратную форму с площадью 80 м². За окном видно сильный ливень. Окна открыть никак нельзя, из-за чего и воду нельзя достать. Что уж говорить о самом интерьере, то он очень пустой. В некоторых комнатах отсутствуют стены, а в некоторых может быть только один стул на 180-260 метров. И при этом тут везде выключенный свет, который нельзя включить ввиду отсутствия переключателей. Иногда можно увидеть и рычаги пожарной тревоги, которые ничего не делают. Ещё есть и зелёные таблички выхода, которые загоняют странников ещё глубже в пространство OSENEn-C5PHP. Что также отличает эту Лиминаль от Консуса, так это наличие абстрактных картин, в которых отсутствует смысл, а смотря на них ещё покажется, что и душа тоже. Можно найти и винтовые лестницы, в которых можно легко навернуться из-за тьмы. Если ещё говорить про комнаты, то иногда можно встретить и комнаты, которые имеют рабочие места: столы, стулья, компьютерные терминалы, отключенные от розеток, телефоны, мусорные вёдра, забитые бумагой с бесмысленными рисунками и надписями, и настольными лампами, которые также отключены, а некоторые и вовсе побиты и сломаны. Двери здесь выглядят абсолютно естественно, что является довольно странным для Фористуры с её искажениями мебели и других объектов. И если ещё упомянуть отличия от Консуса, то к ним можно отнести один очень опасный феномен, именуемый «Кризисом Бесконечности». Это явление присутствует и в некоторых Лиминалях, связанных с эстетикой 30-ых или 40-ых годов, и там тоже присутствует данный феномен из-за Homo Melancholicus. Тут-же, странник начнёт выгорать от усталости, монотонности комнат, а также паранойи из-за тьмы. Если говорить про стадии этого явления кратко, то можно сказать так: сначала человек получит экзистенциальный кризис из-за особых мыслей, которые настигнут его за время прибывания. Позже, у странника будет паранойя, усталость и сонливость. В конце концов, спустя какое-то время, будет 3 исхода: либо-же странник умрёт от голода, обезвоживания или ещё каких-то других естественных причин, либо-же он сделает самоубийство из-за потери смысла жизни, или-же он «Отчаится» и сойдёт с ума (см. Phen_0008 для более подробного объяснения этого явления. И см. Phen_0006 для более подробной информации о Выгорании).",
        tips: "Это конец.",
        hazardClass: "Сильное психологическое влияние, ментальное выгорание, безнадёжность. Символ двери: «EXIIIT»"
    },
    en: {
        title: "OSENEn-C5PHP: «Post-Shift»",
        description: "OSENEn-C5PHP bears a striking resemblance to Consus; however, unlike the latter, it lacks a defined spatial extent and is shrouded in near-total darkness. The levels extend infinitely both upward and downward. Windows are rare, though they do occasionally appear—typically in areas with significant open volume—revealing an infinite void that stretches endlessly in both directions. These apertures are generally square, measuring 80 square meters in area, and look out onto a torrential downpour. The windows cannot be opened, making it impossible to access the water outside. The interior itself is remarkably barren; some rooms lack walls entirely, while others might contain nothing more than a single chair in a space spanning 180 to 260 meters. Throughout the environment, the lights are switched off, and there are no visible switches to turn them on. One may occasionally encounter fire alarm levers, though they serve no function. There are also green exit signs, which only serve to lure wanderers deeper into the expanse of OSENEn-C5PHP. Another feature distinguishing this Liminality from Consus is the presence of abstract paintings—works devoid of any discernible meaning, which seem to strip away one’s very soul upon observation. Spiral staircases can also be found, though the pervasive darkness makes them treacherous to navigate. Some rooms appear to be workspaces, containing desks, chairs, and computer terminals—all unplugged—along with telephones and wastebaskets overflowing with paper covered in nonsensical drawings and scribbles. There are also desk lamps, likewise disconnected from power, some of which are shattered or broken. The doors here appear entirely natural—a curious detail, given that Foristura is otherwise characterized by the distorted, warped forms of its furniture and objects. To mention further differences from Consus, one must include a highly dangerous phenomenon known as the «Infinity Crisis». This phenomenon also appears in certain Liminal spaces—specifically those evoking the aesthetics of the 1930s or 1940s—where it is likewise linked to the presence of *Homo Melancholicus*. In this context, a wanderer will begin to suffer from burnout, driven by exhaustion, the monotony of the rooms, and paranoia fueled by the surrounding darkness. Briefly, the progression of this phenomenon is as follows: the individual first experiences an existential crisis, triggered by specific, intrusive thoughts that arise during their stay. This is followed by the onset of paranoia, fatigue, and drowsiness. Ultimately, after some time, one of three outcomes occurs: the wanderer may perish from starvation, dehydration, or other natural causes; they may commit suicide, having lost all sense of purpose; or they may succumb to «Despair» and descend into madness (see Phen_0008 for a more detailed explanation of this phenomenon, and Phen_0006 for further information regarding Burnout).",
        tips: "It's the end.",
        hazardClass: "Severe psychological impact, mental burnout, hopelessness. Door symbol: «EXIIIT»"
        }
    }
},
    {
    id: "LIM_0020",
    type: "liminalityO",
    hazard: "CLASS 0",
    image: "images/NoPhotoNormalLiminalis.png",
    translations: {
    ru: {
        title: "ROEn-C0HN: «Колонны»",
        description: "ROEn-C0HN представляет из себя бесконечное пространство, у которого не видно стен. Здесь есть плиточный потолок и пол, которые выглядят чисто. каждые 5 метров вы сможете увидеть бело-синиие, тонкие колонны. Здесь есть только шум от люминесцентных ламп, который никогда не прекращается.",
        tips: "Чтобы выйти отсюда, сделайте ноуклип. Сделав его, вы попадёте в Этернитас",
        hazardClass: "Безжизненный. Символ двери: «✱»"
    },
    en: {
        title: "ROEn-C0HN: «The Pillars»",
        description: "ROEn-C0HN is an infinite space with no visible walls. Both the ceiling and the floor consist of tiles and appear clean. Every 5 meters, you can see slender white-and-blue columns. The only sound present is the incessant, never-ending hum of fluorescent lights.",
        tips: "If you want to leave this place, you can try noclipping. By doing it, you will enter Eternitas",
        hazardClass: "Lifeless. Door symbol: «✱»"
        }
    }
},
    {
    id: "LIM_0021",
    type: "liminalityO",
    hazard: "CLASS 3-EP",
    image: "images/Motion.jpg",
    translations: {
    ru: {
        title: "HSTEn-C3HEP: «Ложь»",
        description: "HSTEn-C2HEP, известный как «Ложь» - очень большое пространство площадью в 400 миллионов миль². Всё это пространство занято абсолютно одинаковыми домами, построенными в линейки с расстоянием в 30 метров. Здесь также есть холмы и деревья, а сам пол похож на траву, хоть ею и не является. Вместо неба здесь потолок, на котором есть огромная люстра, которая действует как солнце на этой Лиминали. В дома можно войти, и внутри вы увидете 3 этажа, из которых заполнены, обычно, только второй и первые этажи. На первом этаже есть гараж, в котором есть кучи полок, в которых нет никаких вещей. На первом этаже есть гостиная, на которой есть диван, стул, стол и телевизор с помехами. Иногда на месте этих телевизоров поселяются Паразиты, именуемые Cancer televisificus, которые используют телевизоры как и панцыри для своего хрупкого тела, так и как приманку, чтобы привлекать новых жертв. Эта Лиминаль уникальна тем, что на ней есть подобие дневного цикла: цикл этот здесь длится всего 6 часов: день и ночь длятся 3 часа. Днём всё спокойно, иногда можно услышать искажённую музыку, играющую где-то на фоне. Ночью-же, музыка затихает, а «Солнце» угасает. Странник, оставшийся на улице в это время, начинает испытывать сильную паранойю и слышать голоса в голове, а также были случаи галлюцинаций в виде гуманоидов, агрессивно идущих и пытающихся покалечить странника.",
        tips: "На данный момент идёт расследование в целях найти выход отсюда.",
        hazardClass: "Психологическое влияние, агрессивная окружающая среда. Символ двери: «🏠︎»"
    },
    en: {
        title: "HSTEn-C3HEP: «The Falsehood»",
        description: "HSTEn-C2HEP, known as «The Falsehood», is an expansive space covering 400 million square miles. The entire area is filled with identical houses, arranged in rows spaced 30 meters apart. The landscape features hills and trees, and the ground resembles grass—though it is not actually grass. Overhead, instead of a sky, there is a ceiling dominated by a massive chandelier that functions as the «Sun» for this Liminality. The houses can be entered; each has three floors, though typically only the first and second are occupied. The ground floor contains a garage lined with empty shelving units, as well as a living room furnished with a sofa, a chair, a table, and a television displaying static. Occasionally, these televisions are inhabited by parasites known as *Cancer televisificus*, which use the sets both as protective shells for their fragile bodies and as lures to attract new victims. This Liminality is unique in that it features a pseudo-day/night cycle: a full cycle lasts only 6 hours, with 3 hours of «day» and 3 hours of «night». During the day, everything is calm, though distorted music can sometimes be heard playing in the background. At night, the music fades, and the «Sun» dims. Wanderers caught outside during this time begin to experience intense paranoia and hear voices in their heads; there have also been reports of hallucinations involving humanoids that approach aggressively, attempting to maim the wanderer.",
        tips: "An investigation is currently underway to find a way out of here.",
        hazardClass: "Psychological impact, hostile enviorment. Door symbol: «🏠︎»"
        }
    }
},
     {
    id: "LIM_0022",
    type: "liminalityO",
    hazard: "CLASS 0",
    image: "images/MM-C0HN.jpg",
    translations: {
    ru: {
        title: "MM-C0HN: «Полис»",
        description: "MM-C0HN является попыткой воссоздать торговый центр архитектурно. Всего здесь 4 этажа, и каждый из них является полностью пустым. Первый этаж является парковкой, в которой отсутствуют какие-либо рисунки, а колонны иногда проходят сквозь потолок или стены. Здесь есть и выход, ведущий во тьму. В центре парковки находится эскалатор, ведущий на второй этаж. Второй этаж имеет блестящие, тёмные коридоры, по бокам которых закрытые магазины и зоны, сдающиеся в аренду. В центре этажа находится лавка с мороженым, которая полностью пуста. Рядом с ней есть эскалаторы, ведущие на третий и четвёртые этажи. На потолке четвёртого этажа видно отверстие, из которого исходит свет. За окном видно голубое небо. На третьем этаже все ларьки также закрыты и там отсутствует свет. На четвёртом есть 5 открытых ларьков, в которых ничего нет.",
        tips: "На данный момент идёт расследование в целях найти выход отсюда.",
        hazardClass: "Безжизненный. Символ двери: «𖦹»"
    },
    en: {
        title: "MM-C0HN: «Polis»",
        description: "MM-C0HN is an architectural recreation of a shopping mall. It consists of four floors, all of which are completely empty. The first floor is a parking garage; it features no markings, and some of the support columns pass directly through the ceiling or walls. There is also an exit that leads into darkness. In the center of the parking area, an escalator leads up to the second floor. The second floor contains sleek, dark corridors lined with closed storefronts and spaces available for lease. In the middle of this floor sits an ice cream kiosk—completely empty. Nearby, escalators lead to the third and fourth floors. On the fourth floor, there is an opening in the ceiling from which light streams in; beyond the windows, a blue sky is visible. On the third floor, all the stalls are closed and the area is unlit. On the fourth floor, there are five open stalls, all of which are entirely vacant.",
        tips: "An investigation is currently underway to find a way out of here.",
        hazardClass: "Lifeless. Door symbol: «𖦹»"
        }
    }
},
    {
    id: "LIM_0023",
    type: "liminalityO",
    hazard: "CLASS 3-E",
    image: "images/WHEn-C2HEP.jpg",
    translations: {
    ru: {
        title: "WHEn-C2HEP: «Сибирское Шоссе»",
        description: "WHEn-C2HEP, также известное как «Сибирское Шоссе» представляет из себя заснеженную дорогу, которая бесконечно стирается в даль. По обе стороны дороги есть сосновые деревья, уходящие в такую-же даль, в какую уходит и дорога. Перед лесом находятся металлические отбойники, тянущиеся на миллионы миль. Они ограждают основную дорогу, по которой идут странники, и которая состоит из покрашенного асфальта. На «Небе», которое на деле-же является плиточным потолком, рассположены лампы, которые издалека выглядят как звёзды. Под ними - облачный слой, где собираются все облака и не дают посмотреть на потолок. Температура здесь равна -35℃, из-за чего здесь полно снега и очень просто замёрзнуть неподготовленному страннику. Проходя по дороге, вы не найдёте ни один фонарный столб, который помог бы сориентироваться. Вместо них тут есть редкие, дублированные (см. Phen_0002) знаки, которые часто сносит во время бурь. Здесь иногда происходят снежные бури, во время которых можно замёрзнуть. Эти бури длятся примерно день или два. Проходя по дороге, вы рано или поздно начнёте видеть пустые избушки из сосны, в которых есть отопление, свет и уют. Кды и воды там нет, а вместо этого только дублированные аналоги, которые несъедобны. В списке такой «дублированной» еды есть сливочное масло, молоко, серый хлеб, гречневая крупа и майонез. А если говорить про комнаты, то в таких избушках, обычно, находится всего 3 комнаты: спальня, туалет и основная комната, в которой совмещены кухня и гостиная с прихожей. В туалете не работают унитазы и раковины, что говорит об отсутствии канализации или её аналога здесь. ",
        tips: "На данный момент идёт расследование в целях найти выход отсюда.",
        hazardClass: "Опасные природные явления, безжизненный. Символ двери: «⛐»"
    },
    en: {
        title: "MM-C0HN: «The Siberian Highway»",
        description: "WHEn-C2HEP, also known as the «Siberian Highway», is a snow-covered road that stretches endlessly into the distance. On both sides of the road, pine trees extend just as far as the road itself. Metal guardrails, running for millions of miles, line the main thoroughfare—a path paved with asphalt. The «sky», which is, in reality, a tiled ceiling is dotted with lights that, from a distance, resemble stars. Beneath this lies a layer of clouds that obscures the ceiling from view. With a temperature of -35°C, the area is blanketed in snow, making it easy for an ill-prepared traveler to freeze. There are no lampposts along the road to aid in navigation; instead, one finds occasional, «duplicated» signs(see Phen_0002). These replicas that are frequently swept away during storms. Snowstorms occur here from time to time, posing a serious risk of freezing to death; these storms typically last for a day or two. As you travel along the road, you will eventually come across empty pine-wood cabins that offer heating, light, and a sense of coziness. However, there is no genuine food or water to be found; instead, there are only «duplicated» versions—replicas that are entirely inedible. These «duplicated» items include butter, milk, grey bread, buckwheat, and mayonnaise. As for the layout, these cabins generally consist of three rooms: a bedroom, a restroom, and a main living area that combines a kitchen, a lounge, and an entryway. The toilets and sinks in the restroom are non-functional, indicating a complete absence of a sewage system or any equivalent infrastructure.",
        tips: "An investigation is currently underway to find a way out of here.",
        hazardClass: "Dangerous natural disasters, lifeless. Door symbol: «⛐»"
        }
    }
},
     {
    id: "LIM_0024",
    type: "liminalityO",
    hazard: "CLASS 3-P",
    image: "images/VPs-C3PHP.jpg",
    translations: {
    ru: {
        title: "Пустотный Парк",
        description: "Пустотный Парк представляет собой обрывок какой-то Лиминали площадью в 10 км². В парке есть тротуарные дорожки, которые ведут в разные места, как например, дубликат места (см. Phen_0002), где могли тренировать собак, или детскую площадку. по бокам дорог стоят сосны и уличные фонари, большинство из которых просто тускло освещает место. Сосны достигают 60 метров в высоту и образуют маленькие леса, в которых очень темно. В центре парка находится большая, объёмная табличка на которой написано «I LOVE MY HOME», но с сильными искажениями. У краёв находится ограждение, за которым находится что-то, что похоже на сборище звёзд у одной галактики с обрывками других неизвестных нам Лиминалей. Согласно отчётам, странники, которые стоят около краёв Пустотного Парка начинают чувствовать умиротворение и спокойствие, которое заставляет их засыпать на земле. Кроме того, это единственная Лиминаль по-мимо станции Мелраг которая имеет своё название, которое не было придумано участниками НЗФА.",
        tips: "Если вы хотите отсюда выйти, то вы можете попробовать уснуть у края Пустотного Парка. Когда вы проснётесь, вы уже будете в Консусе.",
        hazardClass: "Опасные природные явления, безжизненный. Символ двери: «◇ !WellCom∃ to Th∃ VꚘid Paaɾk!! ◇»"
    },
    en: {
        title: "The Void Park",
        description: "The Void Park is a 10 km² fragment of a Liminality. The park features paved walkways leading to various locations—such as a replica of another site (see Phen_0002) that may have once served as a dog-training area, or a children's playground. The paths are lined with pine trees and streetlights, most of which cast only a faint, dim glow. The pine trees reach heights of up to 60 meters, forming small, deeply shadowed groves. In the center of the park stands a large, three-dimensional sign that reads «I LOVE MY HOME», though the text is heavily distorted. Along the edges, there is a perimeter fence; beyond it lies a vista resembling a galactic star cluster, interspersed with fragments of other, unidentified Liminalities. According to reports, wanderers who stand near the edges of Void Park begin to experience a sense of peace and tranquility so profound that it causes them to fall asleep on the ground. Furthermore, this is the only Liminality aside from Melrag Station that possesses a name not coined by members of the NESBFA.",
        tips: "If you want to leave this place, you can try falling asleep near the edge of The Void Park. When you wake up, you will be in Consus.",
        hazardClass: "Dangerous natural disasters, lifeless. Door symbol: «◇ !WellCom∃ to Th∃ VꚘid Paaɾk!! ◇»"
        }
    }
},
     {
    id: "LIM_0026",
    type: "liminalityO",
    hazard: "CLASS 0",
    image: "images/GSs-C0HN.jpg",
    translations: {
    ru: {
        title: "GSs-C0HN: «Купидитас»",
        description: "GSs-C0HN является продуктовым магазином, чей размер оценивается в примерно 10 км² в длине и ширине. Высота данной Лиминали оценивается в 2.2 или 2.5 метра. Стены состоят из бетона и имеют ярко-зелёный окрас, а также обставлены полками с «продуктами», пол состоит из бетонных плиток, которые имеют бежевый цвет, и потолок, который имеет абсолютно чистые, белые плитки, с раскиданными лампами в случайных местах. Лампы не жужжат и стабильно работают примерно 12 часов. Всё пространство GSs-C0HN обставлено полками, которые держат расстояние в 1.3 метра. Зачастую, они состоят из серого металла или дерева, напоминающего обычный дуб. Металлические полки обставлены разными «Продуктами», которые на деле-же являются несъедобными и состоят из картона, хоть и бывают редкие исключения, когда материя состоит из подобия хлеба, который горький на вкус. Деревянные полки засыпанные хлебобулочными изделиями, которые состоят из ваты, используемой для мебели. Вся эта продукция - последствие «Дублирования» (см. Phen_0002) и является полезной, максимум, в декоре. На стенах можно найти белые, еле видные колонки, из которых исходит сильно искажённая из-за «Дублирования» музыка, чем-то похожая на гавайскую. Иногда из этих колонок исходит и реклама, которая накладывается и образует неслушабельную какафонию, которая длится примерно 30 секунд, прежде чем вернуть музыку. Кроме полок, здесь можно встретить и подсобные помещения, доступные через редкие «служебные» двери. Пространство внутри таких помещений состоит из серого бетона, а также имеет сильные сходства с Вевоисом из-за коридорности помещения и наличия труб на потолке с лампами на стенах. Там-же можно  найти и перевозки с коробками, внутри которых ничего нет. На коробках есть непонятрные символы, которые, вероятно, тоже являются последствием «дублирования». Из-за такого большого количества дублированных объектов предполагается, что сама Лиминаль GSs-C0HN является попыткой воссоздать продуктовый магазин, сидбно схожий с магазинами «Пятёрочка» или «Верный». Здесь также есть подобие дневного цикла, где день и ночь длятся по 12 часов. Ночью выключается весь свет и перестаёт играть музыка. Можно услышать какие-то шорохи, источником которых могут быть какие-нибудь насекомые, вроде Pediculi Tectorii или Blatta Limitis, поскольку после ночи на некоторых полках можно найти личинки. Полагается ещё и наличие Mus Aeger, которые могут питаться тараканами и вшами.",
        tips: "Вы можете попробовать выйти отсюда двумя способами. Первый способ через подсобные помещения. Войдя в них, вы можете поискать дверь с табличкой выхода. Она-же приведёт вас в Вевоис. Второй выход - ноуклип через кассы. Сделав его, вы попадёте в Скотос. Выход не рекомендуется из-за безнадёжности данной Лиминали.",
        hazardClass: "Безжизненный. Символ двери: «5»"
    },
    en: {
        title: "ROEn-C0HN: «Cupiditas»",
        description: "GSs-C0HN is a grocery store-like space, estimated to span approximately 10 km² in length and width. The ceiling height is roughly 2.2 to 2.5 meters. The walls are made of concrete and painted a bright green; they are lined with shelves stocked with «products». The floor consists of beige concrete tiles, while the ceiling features pristine white tiles interspersed with light fixtures placed at random intervals. These lights do not hum and remain functional for about 12 hours at a time. The entire space is filled with shelving units spaced 1.3 meters apart, constructed from either gray metal or wood resembling common oak. The metal shelves hold various «products», which are, in reality, inedible cardboard—though, on rare occasions, some items may consist of a substance resembling bread, which tastes bitter. The wooden shelves are piled with baked goods made from the type of cotton batting used in furniture upholstery. All these items are the result of «Duplication» (see Phen_0002) and are, at best, only useful as decorations. Faint, white speakers can be found on the walls, emitting music that is heavily distorted by the «Duplication» process—reminiscent, perhaps, of Hawaiian-style music. Occasionally, advertisements also play through these speakers; they overlap with the music to create an unlistenable cacophony, which lasts for about 30 seconds before the music returns. In addition to the shelving, there are utility areas accessible through occasional «service» doors. The space within these areas consists of gray concrete and bears a strong resemblance to Vejovis, characterized by its corridor-like layout, pipes running along the ceiling, and lamps mounted on the walls. One can also find transport carts containing boxes, though the boxes themselves are empty. They are marked with cryptic symbols—likely another consequence of the «duplication» phenomenon. Given the sheer volume of duplicated objects, it is hypothesized that this particular Liminality, GSs-C0HN, is an attempt to recreate a grocery store, bearing a striking resemblance to chains such as Pyaterochka or Verny. The space also features a simulated day-night cycle, with each phase lasting 12 hours. At night, all lights turn off, and the ambient music ceases. Faint rustling sounds can be heard—possibly caused by insects such as *Pediculi Tectorii* or *Blatta Limitis*—as larvae are occasionally discovered on the shelves after the night cycle. It is also believed that *Mus Aeger* may be present, feeding on the cockroaches and lice.",
        tips: "There are two ways you can try to leave this place. The first is through the utility areas; once inside, look for a door marked with an «EXIT» sign. This will lead you to Vejovis. The second way is to noclip through the checkout counters, which will take you to Skotos. Leaving is not recommended, however, due to the hopeless nature of this particular Liminality.",
        hazardClass: "Lifeless. Door symbol: «5»"
        }
    }
},
    {
    id: "這裡的主要港口有哪些？",
    type: "liminalityO",
    hazard: "無訊號",
    image: "images/NoSignalLiminalis.png",
    translations: {
    ru: {
        title: "無訊號",
        description: "RS_C5PHP это маленькая комнатка с бежевыми стенами, бетонным полом и потолком. На потолке есть одна лампа, освещающая всю комнату. У стен есть плинтусы, а также тут есть дверь. За дверью находится полностью чёрное пространство, в котором ████████████████████████████████████████████████████████████████ ",
        tips: "？脫逃能己自為認你麼什為",
        hazardClass: "𓂀"
    },
    en: {
        title: "無訊號",
        description: "RS_C5PHP is a small room with beige walls, concrete floor and ceiling. There is one lamp on the ceiling that illuminates the entire room. The walls have skirting boards and there is also a door. Behind the door there is a completely black space in which ███████████████████████ ████████████████████████",
        tips: "為什麼你認為自己能逃脫？",
        hazardClass: "𓂀"
        }
    }
},
      {
    id: "ORG_KIN4_SPECB-01",
    type: "entity",
    hazard: "CLASS 0",
    image: "images/Stalker.jpg",
    translations: {
    ru: {
    title: "OBSERVATOR OBSCURUS (Преследователи)",
    description: "«Преследователи» представляют из себя темнокожих гуманоидов, рост которых порой достигает четырёх метров. У данных существ отсутствует рот, уши и нос, однако присутствуют огромные, светящиеся в темноте глаза. Эти существа собираются стайками и наблюдают за всеми живыми организмами из тёмных проёмов, вроде проходов в тёмные комнаты или тёмных уголков «лесов» (подобных лесу VBFEn-C1PHP). Они перемещаются довольно быстро из-за мелкого веса, который, согласно исследованиям, оценивается примерно в 40-60 кг. Они перемещаются скольжением, но не как Слепцы, которые передвигаются по стенам (см. ORG_KIN4_SPECB-06), а просто скользят по полу. Хотя точных доказательств нет, но были рапорты от странников о том, что они издавали странное, тихое чириканье. При прямом зрительном контакте, Преследователи попытаются уйти в самое тёмное место в комнате, и уже там, с помощью каких-нибудь проходов, «Смываются» в темноте. Следование за ними бессмысленно. Вероятно, Преследователям также не нужна еда или вода.",
    tips: "Постарайтесь не вступать с ними в физический контакт.",
    hazardClass: "Пассивны."

    },
    en: {
    title: "OBSERVATOR OBSCURUS (The Pursuers)",
    description: "«The Pursuers» are dark-skinned humanoids that can reach heights of up to four meters. These creatures lack mouths, ears, and noses, but possess enormous eyes that glow in the dark. They gather in small groups and observe living organisms from dark recesses—such as the entryways to unlit rooms or the shadowy corners of «forests» (like the one designated VBFEn-C1PHP). Despite their size, they move quite rapidly, owing to their low body mass, which research estimates to be approximately 40–60 kg. They move by gliding—not along the walls, as the Blindmen do (see ORG_KIN4_SPECB-06), but rather by sliding across the floor. Although there is no definitive proof, wanderers have reported hearing them emit strange, quiet chirping sounds. If direct eye contact is made, a Pursuer will attempt to retreat to the darkest part of the room and then vanish into the shadows, likely by slipping through some sort of passage. Following them is futile. It is also probable that Pursuers have no need for food or water.",
    tips: "Try to avoid physical contact with them.",
    hazardClass: "Passive."

    }
  }
},
     {
    id: "ORG_KIN4_SPECB-02",
    type: "entity",
    hazard: "CLASS 2",
    image: "images/Electrophagues.jpg",
    translations: {
    ru: {
    title: "ELECTROFAGUS MIMICUS (Электрофаги)",
    description: "Электрофаги представляют из себя мелких, красных существ, тело которых состоит из туловища, головы, «Панцыря» и множества щупалец. На брюхе расположено примерно 100-200 таких длинных тентаклей, длинной в 2 метра, которые держатся за трещины в стенах. Они встают животом на эти трещины, держась щупальцами, а также фиксируют позицию панцыря, после чего он закрепляется у них через слизь, которую выделяет Электрофаг. Панцырем, обычно, является старая розетка, найденная где-то в пределах Фористуры среди какой-нибудь кучи мусора. Через этот панцырь существо получает все вещества, которые ему нужны для жизни, а именно ультрафиолет и тепло. Они заставляют панцырь работать через специальные клетки в спине, и после чего панцырь начинает поглащать ультрафиолет и насыщать Электрофага. Если кто-то потревожит его и попытается выдернуть, то Электрофаг это почувствует через панцырь и сделает удар током, обычно, не привышающий 50-90 вольт. Это отпугивающий удар. Если-же существо не отстанет и всё равно продолжит делать то, что делало до этого, то Электрофаг ударит уже ударом в 160-220 вольт, что может быть смертельно опасно, но не для всех. Слепцы (см. ORG_KIN4_SPECB-06) имеют иммунитет к току, из-за чего Электрофаги становятся абсолютно беспомощными и их быстро сжирают Слепцы, после долгих и жестоких попыток вытащить Электрофагов из стены. Согласно обследованиям, сырая плоть Электрофагов насыщена солями и продуктами электролиза, из-за чего на вкус Электрофаги ощущаются как «смесь недожаренной баранины и креветок» с металлическим привкусом. Есть их сырое мясо не рекомендуется, поскольку есть высокий риск отравления. Пьют Электрофаги жидкость из стен, которая иногда стекает по щелям. Обычно, к этим жидкостям относят воду и некоторые другие жидкие вещества. Электрофаги стараются пить аккуратно, чтобы ни одна капля жидкости незатронула панцырь, ведь тогда бы сущность погибла бы от короткого замыкания и возгорания. Вокруг Электрофагов находится много помёта белого или бежевого цвета. Им они также отмечают территорию. Он сильно пахнет сероводородом и поэтому отталкивает большинство живых организмов.",
    tips: "Если вы встретили Элеткрофага, то вам советуется идти дальше так, как будто вы ничего не видели. Если-же вы решились подойти и потрогать Электрофага, то лучше вам отказаться делать это голыми из-за риска получения удара током и ожогов. Вместо этого, возьмите перчатки, затем акуратно возьмитесь за боковые стороны розетки и резко вырывайте Электрофага. После этого вы можете взять его за брюхо и унести к себе, а потом сорвать и панцырь, чтобы сварить или пожарить мясо.",
    hazardClass: "Не нападают первыми. Атакуют при угрозе."

    },
    en: {
    title: "ELECTROFAGUS MIMICUS (Electrophagues)",
    description: "Electrophages are small, red creatures whose bodies consist of a torso, a head, a «shell», and a multitude of tentacles. On their underside, they possess roughly 100–200 long tentacles—each about two meters in length—which they use to grip cracks in walls. They position themselves with their bellies against these fissures, anchoring themselves with their tentacles while also securing the «shell» in place using a mucus they secrete. The shell is typically an old electrical outlet, scavenged from a pile of trash somewhere within Foristura. Through this shell, the creature absorbs the essential elements it needs to survive: ultraviolet radiation and heat. Using specialized cells located on its back, the Electrophage activates the shell, causing it to absorb ultraviolet light and nourish the creature. If something disturbs an Electrophage and attempts to pull it free, the creature senses this through the shell and delivers an electric shock—usually between 50 and 90 volts—intended as a deterrent. If the intruder persists, the Electrophage will deliver a much stronger shock of 160–220 volts; while potentially lethal, this is not fatal to everyone. Blindmen (see ORG_KIN4_SPECB-06), for instance, are immune to electricity. Consequently, Electrophages are left completely defenseless against them, and after a prolonged and brutal struggle to pry them from the wall, the Blindmen invariably devour them. According to examinations, the raw flesh of Electrophagi is saturated with salts and electrolysis byproducts, giving it a taste described as a «mixture of undercooked mutton and shrimp» with a metallic aftertaste. Consuming their raw meat is not recommended, as it carries a high risk of poisoning. Electrophagi obtain fluids from walls, often lapping up liquids that trickle down through cracks—typically water or other similar substances. They drink with great care, ensuring that not a single drop touches their carapace; otherwise, the creature would perish due to a short circuit and subsequent combustion. The areas surrounding Electrophagi are often littered with white or beige-colored excrement, which they also use to mark their territory. This waste emits a strong odor of hydrogen sulfide, which serves to repel most other living organisms.",
    tips: "If you encounter an Electrophage, it is best to simply keep walking as if you hadn’t seen anything at all. If, however, you decide to approach and touch it, do not do so with your bare hands—you risk receiving an electric shock or suffering burns. Instead, put on some gloves, carefully grip the sides of the «socket» (the Electrophage’s outer shell), and pull it out with a sharp, sudden motion. Once you’ve done this, you can hold it by its underbelly and carry it away; you can then remove its shell to boil or fry the meat inside.",
    hazardClass: "Doesn't strikes first. Attacks when threatened."

    }
  }
},
     {
    id: "ORG_KIN4_SPECB-03",
    type: "entity",
    hazard: "CLASS 2",
    image: "images/Hermit.jpg",
    translations: {
    ru: {
    title: "ELECTROFAGUS ERMITA (Электрофаг-Отшельник)",
    description: "Электрофаг-Отшельник мало чем отличается от обычного Электрофага, если его оставить без панцыря. Размер у него тот-же, щупалец чуть больше, примерно 115-340 штук размером в 2 метра, и крепится он за потолок. На панцыре у него полукруглый кусок металла, в основном, незаржавевшего железа, который нагревается и даёт Электрофагу-Отшельнику тепло, которое нужно для его выживания. Если под ним пройдёт какая-то сущность, то Электрофаг-Отшельник просто упадёт на неё и раздавит весом своего пластыря, а позже вернётся наверх, оставив гнилой труп под собой как предупреждающий знак для всех хищников, вроде Слепцов или Отчаявшихся. И при этом что при падении, что при подымании обратно, Электрофаг-отшельник продолжает поглащать тепло и ультрафиолет, получаемый через лампы и их свет. Как уже можно понять, большинство ведут отшельнический образ жизни, в отличии от тх собратьев Electrofagus Mimicus, которые могут собираться в стайках и защищаться вместе. Вместо этого, Электрофаги-Отшельники находятся в далеке друг от друга и собираются вместе только во время спаривания, чтобы завести потомство.",
    tips: "Если вы увидели неестественный кусок трубы с будто-бы «лужей крови», то вам советуется обойти эту трубу сторой, чтобы не быть раздавленным под давлением панцыря Электрофага-Отшельника. Не пытайтесь его сорвать с той поверхности, где он находится.",
    hazardClass: "Не нападают первыми. Атакуют при возможной угрозе."

    },
    en: {
    title: "ELECTROFAGUS ERMITA (Hermit Electrofagues)",
    description: "The Hermit Electrophage (*Electrophagus eremita*) differs little from the common Electrophage when stripped of its protective shell. It is similar in size, though it possesses a greater number of tentacles—roughly 115 to 340, each about 2 meters long—and it anchors itself to the ceiling. Attached to its shell is a semicircular piece of metal—typically unrusted iron—which heats up, providing the Hermit Electrophage with the warmth essential for its survival. Should an entity pass beneath it, the Hermit Electrophage will drop down, crushing the creature under the weight of its armored plating. It then returns to the ceiling, leaving a decaying corpse behind as a warning to other predators, such as the Blindmen or the Desperate. Throughout both its descent and its ascent, the Hermit Electrophage continues to absorb heat and ultraviolet radiation from nearby lamps and their light. As the name suggests, most lead a solitary existence—unlike their kin, *Electrophagus mimicus*, which may gather in small groups for mutual defense. Instead, Hermit Electrophages remain far apart from one another, coming together only to mate and produce offspring.",
    tips: "If you come across an odd-looking piece of pipe with what appears to be a «pool of blood» right below it, it is best to give it a wide berth—otherwise, you risk being crushed by the shell of an Electrophage Hermit Crab. Do not attempt to pry it off the surface it is attached to.",
    hazardClass: "Doesn't strikes first. Attacks when a possible treat is nearby."

    }
  }
},
     {
    id: "ORG_KIN4_SPECB-04",
    type: "entity",
    hazard: "CLASS 5",
    image: "images/Deversorium.jpg",
    translations: {
    ru: {
    title: "OPIFEX IMITATOR DEVERSORIUM (Рабочие Мендациуса)",
    description: "Opifex Imitator Deversorium, также известные как «Рабочие Мендациуса», когда-то, были обычными людьми, но из-за феномена 4 (см. Phen_0004), они стали безликими, одетыми в отельную форму тварями, которые предлагают случайным вошедшим странникам войти в «Офис Босса». В иллюзии Мендациуса их можно описать как красивых, белокожих женщин и мужчин, одетых в красную униформу и не имеющих лица. На деже-же, они не носят никакой одежды. имеют любой цвет кожи и также не имеют лица. Не смотря на отсутствие лица, они могут прекрасно видеть, слышать и говорить. Дышать, есть и пить им не нужно. Почти все экземпляры этого вида обладают острым умом, который есть далеко не у каждого вида организмов в пределах Фористуры. Это всё потому что, как уже было сказано раннее, это были странники, которые поддались воздействию «Квалификации» и теперь обречены на веки вечные блуждать по бетонным коридорам Мендациуса, преукрашенным фальшивыми стенами, ковром и потолочными канделяврами",
    tips: "Если вы встретите одного из Opifex Imitator Deversorium и он-же предложит вам выпить или пойти в «Офис Босса» на переговоры - отказывайтесь и немедленно уходите. Если за вами продолжат следовать - бегите. Никогда не входите в служебные двери Мендациуса.",
    hazardClass: "Хитрые, опасные."

    },
    en: {
    title: "OPIFEX IMITATOR DEVERSORIUM (Mendacius Employees)",
    description: "*Opifex Imitator Deversorium*—also known as «Mendacius’s Workers» were once ordinary humans. Due to «Phenomenon 4» (see Phen_0004), they have been transformed into faceless entities clad in hotel uniforms, who invite unsuspecting wanderers to enter the «Boss’s Office». Within the illusion of Mendacius, they appear as attractive, fair-skinned men and women dressed in red uniforms, yet they lack any facial features. In their true, underlying state, they wear no clothing, possess a variety of skin tones, and are likewise faceless. Despite this lack of a face, they are fully capable of seeing, hearing, and speaking. They have no need to breathe, eat, or drink. Almost all specimens of this type possess a sharp intellect—a trait not found in every species within Foristura. This is because, as previously mentioned, they were once wanderers who succumbed to the effects of «Qualification». Now, they are doomed to wander forever through the concrete corridors of Mendacius—corridors adorned with false walls, carpeting, and ceiling-mounted candelabra.",
    tips: "If you encounter one of the Opifex Imitator Deversorium and they offer to have a drink with you or invite you to the «Boss’s Office» for negotiations—decline and leave immediately. If they continue to follow you, run. Never enter any of Mendacius’s service doors.",
    hazardClass: "Cunning, dangerous."

    }
  }
},
      {
    id: "ORG_KIN4_SPECB-05",
    type: "entity",
    hazard: "CLASS 0",
    image: "images/NoImageFoundJazzTheme.gif",
    translations: {
    ru: {
    title: "OPIFEX IMITATOR CONDUCTOR (Кондуиты)",
    description: "«Кондуиты», «Джентельмены Мелрага» или-же просто «Смотрители» является организмами рода Opifex Imitator, которые не были созданы с помощью «Квалификации» (см. Phen_0004). Рост Кондуитов достигает 230 см, а вес у них примерно в районе от 70 до 120 кг. У них присутствуют тонкие, длинные конечности. На руках у них есть пальцы, которые иногда являются дублированными (см. Phen_0002), а на ногах просто стопа. Лицо у них имеет длинный оскал, полностью заполненный зубами, а также пустые, бездушные глаза, у которых есть широкие зрачки чёрного цвета. У них отсутствуют уши, но при этом они всё равно прекрасно слышат, что является интересным. Их можно встретить у поездов Станции Мелраг, где они бродят и смотрят за порядком, чтобы не случилось никаких травм. С ними можно коммуницировать, и из-за этого мы узнали многого о Opifex Imitator Conductor. Как например, они часто идут в Мендациус для «Переговоров», о содержании которых никто не говорит. Им не нужна еда и вода, а также сон, ведь они ходят беспрерывно 24/7 и не спят, оставаясь спокойными. Нарушение правил ведёт за собой силовую реакцию, при которой у нарушителя порядка может быть сломана челюсть.",
    tips: "Не нарушайте порядок.",
    hazardClass: "Пассивен."

    },
    en: {
    title: "OPIFEX IMITATOR CONDUCTOR (The Conduits)",
    description: "«Conduits», also known as «Melrah’s Gentlemen» or simply «Overseers», are organisms of the genus *Opifex imitator* that were not created through the «Qualification» process (see Phen_0004). Conduits reach a height of up to 230 cm and weigh approximately 70 to 120 kg. They possess long, slender limbs; their hands feature fingers—sometimes duplicated (see Phen_0002)—while their feet are simple, undifferentiated structures. Their faces are dominated by an elongated, tooth-filled grin, and they have hollow, soulless eyes with wide, black pupils. Although they lack external ears, they possess an acute sense of hearing—a notable trait. They are frequently encountered near the trains at Merlah Station, where they patrol to maintain order and prevent injuries. It is possible to communicate with them, which has allowed us to learn a great deal about the *Opifex imitator* Conduits. For instance, they often travel to Mendacius for «negotiations», the details of which remain undisclosed. They have no need for food, water, or sleep; they remain calm while patrolling continuously, 24 hours a day, 7 days a week. Violating the rules triggers a forceful response, which may result in the offender’s jaw being broken.",
    tips: "Do not disrupt the order.",
    hazardClass: "Passive."

    }
  }
},
    {
    id: "ORG_KIN4_SPECB-06",
    type: "entity",
    hazard: "CLASS 5",
    image: "images/Duller.jpg",
    translations: {
    ru: {
    title: "CAECUS CONTRAHENS (Слепцы)",
    description: "Также именуемые странниками как «Серости», Слепцы являются агрессивным видом, строение тела которых сильно схоже с человеческим. У них отсутствуют пальцы ног и рук, как и сами ладони с пятками, а также глаза. Вместо глаз, у Слепцов присутствует слой кожи. У них ещё есть рот, заполненный примерно пятидесятью зубами (25 на верх и низ). Кожа у них имеет серый оттенок, отчего Слепцы и получили кличку «Серости». Их основным способом перемещения является скольжение по стенам. Скользят они довольно быстро, из-за чего убежать от них очень трудно. Ещё они ориентируются по эхолокации и запаху, поскольку у них ещё есть и нос, через который они дышат. Они вдыхают кислород или углекислый газ. Внутри, они уничтожают углекислый газ, выдыхая кислород. Неизвестно точно, как это происходит. Слепцы являются и плотоядными хищниками, которые охотятся в одиночку. В основном, они охотятся на Крыс, Электрофагов, а также на заблудших странников. Гораздо более редкой пищей для них яявляются Натюрморты и эволюционировавшие виды домашних животных в пределах Фористуры. Пьют они воду, хотя и довольно редко. Они также почти-что не выделяют пота.",
    tips: "При встрече со Слепцами советуется задержать дыхание и бесшумно покинуть помещение, в котором вы сейчас находитесь. Использовать зажигалки и скрящие приборы рядом с ними запрещено из-за возможности возгорания от кислорода. При погоне советуется спрятаться в очень узких местах и запереться. При этом нужно это сделать так, чтобы вас не смогли достать. Спустя какое-то время, вы сможете выйти.",
    hazardClass: "Агрессивный"

    },
    en: {
    title: "CAECUS CONTRAHENS (The Blindmen)",
    description: "Also referred to by wanderers as «The Dullers», Blinds are an aggressive species with a body structure very similar to that of a human. They lack fingers and toes, as well as the palms and heels themselves, as well as eyes. Instead of eyes, Blinds have a layer of skin. They also have a mouth filled with about fifty teeth (25 top and bottom). Their skin has a gray tint, which is why the Blindmen received the nickname «Dullers». Their main method of movement is sliding along walls. They glide quite quickly, making it very difficult to escape from them. They also navigate by echolocation and smell, since they also have a nose through which they breathe. They inhale oxygen or carbon dioxide. Inside, they destroy carbon dioxide by exhaling oxygen. It is not known exactly how this happens. Blindmen are also carnivorous predators that hunt alone. They mainly hunt Rats, Electrophages, and lost wanderers. Much rarer food for them are Still Lifes and evolved species of domestic animals within the Foristura. They drink water, although quite rarely. They also hardly produce any sweat.",
    tips: "If you encounter the Blindmen, it is advised to hold your breath and leave the room you are currently in as quietly as possible. The use of lighters or any devices that produce sparks is prohibited in their vicinity, as it could cause a fire from oxygen. If they are pursuing you, try to hide in a very narrow space and lock yourself in—ensuring, of course, that they cannot reach you. After some time has passed, you will be able to come out.",
    hazardClass: "Aggressive"

    }
  }
},
        {
    id: "ORG_KIN4_SPECB-07",
    type: "entity",
    hazard: "CLASS 1-P",
    image: "images/Party=).jpg",
    translations: {
    ru: {
    title: "STATUA FESTI (Кутилы)",
    description: "Кутилы представляют из себя пластиковых манекенов, обычно, одетых в жёлтую одежду и всегда носящие картонные пакеты, на которых грубо нариосвана улыбка красным маркером. Кутилы носят кофты с длинными рукавами, а также штаны такого-же цвета, которые слишком большие для них. Они собираются стайками и, как кажется человеческому глазу, неподвижно стоят у столов и стульев FUN-C3HEP. Но если человек достанет фотоаппарат или телефон и включит камеру, то он увидит, что на деле-же они двигаются и приближаются в сторону него. Поэтому иногда у людей, зашедших глубоко в FUN-C3HEP может быть паранойя, или они могут просто удариться об «воздух»: из-за того, что они чувствуют, что их что-то преследует, или что он во чтото врезался, но они никак не могут этого доказать. На деле-же, хоть Кутилы и преследуют странников, они являются безобидными и не могут нанести странникам вреда, разве что в редких случаях, когда они просто пугают своей неожиданностью. Если подойти слишком близко к Кутиле, то можно будет услышать искажённый смех, который будто-бы насмехается над чем-то. Кутилам не нужны еда, вода или сон, поскольку к них нет оастоящего рта или каких-то органов в принципе для подобных целей. Ходят слухи о том, что они как-то заражают странников какой-то болезнью, после чего эти-же странники становятся Кутилами, однако это недоказано и с высокой вероятностью является ложью.",
    tips: "Постарайтесь всегда носить с собой камеру, чтобы точно знать, где они находятся и не врезаться в одного по случайным обстоятельствам. Оставайтесь спокойными.",
    hazardClass: "Пассивен, но может вызвать психологическое влияние"

    },
    en: {
    title: "STATUA FESTI (The Partygoers)",
    description: "Partygoers, also known as «The Revelers», are plastic mannequins, typically dressed in yellow clothing and always wearing cardboard bags over their heads, upon which a smile has been crudely drawn with a red marker. They wear long-sleeved tops and matching trousers—all of which are far too large for them. They gather in small groups and, to the human eye, appear to stand perfectly still near the tables and chairs found within FUN-C3HEP. However, if a person pulls out a camera or a smartphone and activates the lens, they will see that these entities are actually in motion, closing the distance toward them. Consequently, individuals who venture deep into FUN-C3HEP may develop paranoia or find themselves bumping into «thin air»: the result of sensing that something is pursuing them or colliding with an unseen obstacle, though they have no way to prove it. In reality, while Partygoers do follow wanderers, they are entirely harmless and incapable of inflicting physical injury; the only exception is the shock they might cause by appearing unexpectedly. If one approaches a Partygoer too closely, a distorted, mocking laugh can be heard. Partygoers have no need for food, water, or sleep, as they lack actual mouths or any internal organs capable of such functions. There are rumors suggesting that they infect wanderers with a disease that eventually transforms the victims into Partygoers themselves; however, this remains unproven and is, in all likelihood, false.",
    tips: "Try to always carry a camera with you, so you know exactly where they are and don’t accidentally run into one. Stay calm.",
    hazardClass: "Passive, but can cause psychological impact."

    }
  }
},
    {
    id: "ORG_KIN4_SPECB-08",
    type: "entity",
    hazard: "CLASS 0",
    image: "images/NoPhotoNormalLiminalis.png",
    translations: {
    ru: {
    title: "NATURA MORTUA (Натюрморты)",
    description: "Natura Mortua, также известные как «Натюрморты», являются последствием «дублирования» (см. Phen_0002), когда Фористура пытается дублировать живые организмы с Земли. Снаружи, эти существа выглядят как обычные люди или животные, которые поддались сильным искажениям (например, у одного может быть тройное лицо,или у другого может быть 5 ног). Внутри-же, они полностью состоят из материала, похожего текстурой на бетон и не имеют органов дыхания, пищеварения или кровообращения, из-за чего их можно считать неживыми. Все экземпляры Natura Mortua являются безопасными и не смогут вам навредить, поскольку являются неживыми. И также из-за этого они являются простой добычей для разных хищников, подобных Слепцам. По словам дегустаторов, которые решились попробовать плоть Натюрморта, вкус был похож на «мокрую губку», что говорит о наличии плесени или бактерий.",
    tips: "Отсутствуют",
    hazardClass: "Неживые."

    },
    en: {
    title: "NATURA MORTUA (The Still-lifes)",
    description: "Natura Mortua, also known as «Still Lifes», are the consequences of «duplication» (see Phen_0002), when Foristura attempts to duplicate living organisms from Earth. From the outside, these creatures appear to be ordinary people or animals that have undergone severe distortions (for example, one may have a triple face, or another may have 5 legs). Inside, they consist entirely of a material similar in texture to concrete and do not have respiratory, digestive or circulatory organs, which is why they can be considered inanimate. All Natura Mortua specimens are safe and cannot harm you, since they are non-living. And also because of this, they are easy prey for various predators like the Blindmen. According to tasters who dared to try Still Life's flesh, the taste was like a “wet sponge,” which indicates the presence of mold or bacteria.",
    tips: "N/A",
    hazardClass: "Non-living."

    }
  }
},
{
    id: "ORG_KIN4_SPECB-9",
    type: "entity",
    hazard: "CLASS 4",
    image: "images/wretch.webp",
    translations: {
    ru: {
    title: "HOMO DESPERANS (Отчаявшиеся)",
    description: "отчаявшиеся. существа из грязной, гниющей плоти, последствия отчаянья (см. Phen_0008). обычно достигающие роста в 165-140 см, эти твари, у которых нет ни кожи, ни волос, а иногда и зубов вынуждены бродить по пространству фористуры. они когда-то были такими-же простыми людьми, которым просто не повезло оказаться не в том месте в не то время. сначала они потеряли рассудок. их интеллект опустился до уровня самых примитивных падальщиков, у которых есть всего три цели: есть, спать и размножаться. едят они всё, что попадётся им на глаза. такую злую шутку сыграло с ними оно, отчаянье. они могут есть и мясо, и растительность, и даже то, что наносит им самим вред, как например, бетон или дерево. из-за такого рациона питания, зубы у них острые и адаптированные под питание. всё это сопровождается высоким метаболизмом, который появился из-за больших трат энергии даже на простую ходьбу на четвереньках. сон у них, при этом всём, крайне короткий. он может длиться от десяти минут до трёх часов. и эти измучанные судьбой животные чувствуют себя очень, очень усталыми. размножаются они редко, поскольку толком не могут найти партнёров. когда самец находит самку, начинается самый отвратительный период. он начинает с бешенной скоростью бежать на самку, после чего происходит совокупление. совокупление поведение носит хаотичный, импульсивный характер, обусловленный гормональным сбоем и полным распадом социальных инстинктов. иногда оно сопровождается громкими криками и стонами. большая часть отчаявшихся имеет серьёзные заболевания из-за антисанитарии, разложения их-же тела и бактерий разного рода или сорта. после рассудка, они потеряли оболочку. когда-то, они выглядели как нормальные люди, но теперь у них выдвинута челюсть, почти полностью отсутствует кожа, волосы, порой и зубы. глаза у них крайне мелкие и радиус глахных яблок равен примерно 4-6 мм. сквозь плоть иногда можно увидеть остатки скелета и сгнившие органы, а также вены, в которых есть ранки, из которых течёт кровь. кроме того, отчаявшиеся начинают страдать от гиперсексуальности, острого голода, а также накопительства. из-за голода, если отсутствует абсолютно всё для того, чтобы выжить, то они с бешенными криками начинают набрасываться друг на друга и есть себя и своих сородичей, собираясь в «Убогую Пирамиду», из которой выходят лишь сильнейшие. и так они жили, живут и будут жить.",
    tips: "если вы встретили одного из них, светите в глаза, а затем прячьтесь. не будьте как они.",
    hazardClass: "Нестабилен"

    },
    en: {
    title: "HOMO DESPERANS (The Desperate)",
    description: "the desperate. creatures composed of filthy, rotting flesh—are the manifestations of despair (see Phen_0008). typically standing between 140 and 165 cm tall, these beings—devoid of skin, hair, and occasionally even teeth—are condemned to wander the expanse of Foristura. Once, they were just ordinary people who simply had the misfortune of being in the wrong place at the wrong time. first, they lost their sanity; their intellect regressed to that of the most primitive scavengers, driven by only three objectives: to eat, to sleep, and to reproduce. they consume anything they come across—a cruel trick played upon them by despair itself. their diet includes meat, vegetation, and even substances that cause them physical harm, such as concrete or wood. Consequently, they possess sharp teeth adapted for this consumption. This is compounded by a high metabolic rate, necessitated by the significant energy expenditure required even for basic movement on all fours. Despite this, their periods of sleep are extremely brief, ranging from ten minutes to three hours. these wretched, fate-tormented creatures exist in a state of profound, unrelenting exhaustion. Reproduction is rare, as they struggle to find partners. when a male encounters a female, a truly repulsive sequence begins: he charges toward her at breakneck speed, followed by copulation. copulation is chaotic and impulsive in nature, driven by hormonal imbalance and a complete breakdown of social instincts. At times, it is accompanied by loud cries and moans. most of the desperate suffer from serious illnesses brought on by unsanitary conditions, the decomposition of their own bodies, and various types of bacteria. Along with their sanity, they have lost their physical form. once, they may have looked like ordinary human beings, but now their jaws protrude, and they are largely devoid of skin, hair, and sometimes even teeth. their eyes are extremely small, with a radius of roughly 4–6 mm. through their flesh, one can occasionally glimpse skeletal remains, decaying organs, and veins—often ruptured, leaking blood. furthermore, the desperate ones are plagued by hypersexuality, insatiable hunger, and a compulsive urge to hoard. driven by starvation—when all other means of survival have vanished—they erupt into frenzied screams, lashing out at one another, consuming themselves and their own kind. they gather into what is known as a «Wretched Pyramid», from which only the strongest emerge. thus they have lived, thus they live, and thus they shall continue to live.",
    tips: "if you encounter one of them, shine a light in their eyes, then hide. don’t be like them.",
    hazardClass: "Unstable"

    }
  }
},
    {
    id: "ORG_KIN4_SPECB-10",
    type: "entity",
    hazard: "CLASS 4-P",
    image: "images/NoImageFoundJazzTheme.gif",
    translations: {
    ru: {
    title: "HOMO MELANCHOLICUS (Синие Люди)",
    description: "«Синие люди» представляют из себя гуманоидных существ, имеющих синеватый оттенок кожи и грустную гримасу, а также носящих одежду 30-ых или 40-ых годов. У них отсутствуют глаза и зубы, а на их месте находятся чёрные дыры. Данные существа являются пассивными к странникам и никогда не нападают на них напрямую. Однако, если на них долго смотреть, то человек может в лучшем случае просто расплакаться, а в худшем - привести к «Кризису Бесконечности», который излечим только на первой стадии. (см. Phen_0006). Большинство странников также отмечало в своих рапортах, что эти самые «Синие люди» похожи на их знакомых или на друзей детства, которые выросли. Что тоже примечательно, так это то, как этот организм появляется. Если человек будет долго смотреть в одну точку, ностальгировать и при этом во время ностальгии будет злокачественное воспоминание (развод, расстование, насилие), и при этом это всё будет в Лиминали, где присутствует дублированная джазовая музыка (см. Phen_0002), то начнёт формироваться силлуэт человека, который постепенно начнёт становиться Homo Melancholicus. Когда он полностью сформируется (а это занимает не меньше минуты), тогда он начнёт бесцельно бродить по пространству Лиминали, и при недолгом контакте может вызвать раннее-упомянутый «Кризис Бесконечности».",
    tips: "Не смотрите на них напрямую. Вместо этого, отворачивайтесь или смотрите с помощью бокового зрения.",
    hazardClass: "Пассивны, но, не зная этого, могут вызвать психологическое влияние"

    },
    en: {
    title: "HOMO MELANCHOLICUS (The Blue People)",
    description: "«The Blue People» are humanoid entities with a bluish skin tone and a sorrowful expression, dressed in clothing typical of the 1930s or 1940s. They lack eyes and teeth; in their place are black voids. These entities are passive toward wanderers and never initiate direct attacks. However, staring at them for an extended period can, at best, cause a person to burst into tears, and at worst, trigger an «Infinity Crisis» - a condition that is treatable only in its initial stage (see Phen_0006). Many wanderers have also noted in their reports that these «Blue People» resemble people they know or friends from their childhood who have since grown up. Also noteworthy is the manner in which these organisms manifest: if an individual stares fixedly at a single point while lost in nostalgia—specifically nostalgia tainted by a painful memory (such as a divorce, a breakup, or an act of violence) and this occurs within a Liminality accompanied by a dubbed jazz melody (see Phen_0002), a human silhouette will begin to take shape, gradually transforming into a Homo Melancholicus. Once fully formed (a process taking at least a minute), the entity begins to wander aimlessly through the space of the Liminality; even brief contact with it can trigger the aforementioned «Infinity Crisis».",
    tips: "Do not look directly at them. Instead, turn away or look using your peripheral vision.",
    hazardClass: "Passive, yet, unknowingly, can exert a psychological impact."

    }
  }
},
    {
    id: "ORG_KIN4_SPECB-11",
    type: "entity",
    hazard: "CLASS 2",
    image: "images/DeathRat.webp",
    translations: {
    ru: {
    title: "MUS AEGER (Крысы)",
    description: "Эти крысы ничем не отличаются от обычных крыс, которых можно найти на Земле. Однако, здесь они питаются ИСКЛЮЧИТЕЛЬНО падалью и страдают от очень высокой смертности из-за их мест обитания (Которыми являются Вевойс и Дит). Они своими зубами грызут норы в стенах.",
    tips: "Если вы заметили одну такую стайку крыс, то можете на них посмотреть; Они не агрессивны в сторону странников (за исключением тех случаев, если они больны). Не ешьте их.",
    hazardClass: "Безопасны"

    },
    en: {
    title: "MUS AEGER (Rats)",
    description: "These rats are no different from ordinary rats that can be found on Earth. However, here they feed EXCLUSIVELY on carrion and suffer a very high mortality rate due to their habitats (Which are Vejovis and Dis). They chew holes in the walls with their teeth.",
    tips: "If you notice one such flock of rats, you can look at them; They are not aggressive towards wanderers (unless they are sick). Don't eat them.",
    hazardClass: "Safe"

    }
  }
},
{
id: "Phen_0001",
type: "phenomena",
hazard: "CLASS VARIABLE",
image: "images/DoorRandomBKR.jpg",
translations: {
ru: {
    title: "СЛУЧАЙНЫЕ СТВОРКИ",
    description: "Спонтанная пространственная аномалия, которая выражается в случайном появлении дверей разного вида, материала и предназначения. Это явление, в основном, происходит когда в неэвклидовых Лиминалях (подобных Этернитасу или Диту) перестраивается ландшафт, но в более редких случаях это можно встретить и в эвклидовых Лиминалях в гораздо более мелком объёме. Двери в это время могут появиться где угодно: они могут быть запечатаны в стене, парить посреди комнаты или коридора, или быть наполовину запечатанной в полу. На каждой такой двери есть табличка с символами. Обычно, символика на табличках является сильно искажённой, но некоторые двери имеют более менее понятные символы, вроде ∆ (дельта), Ⅰ (римская однёрка) и т.п. Эти двери ведут в «Остальные» Лиминали: части Фористуры, которые не являются изученными до конца, или вовсе неизвестны (список открытых «Остальных» Лиминалей см. категорию «Остальные Лиминали (lim_num))».",
    tips: "Всегда смотрите на таблички, не входите сразу в дверь. Даже в самых экстренных случаях.",
    hazardClass: "Пространственная аномалия, непредсказуемая."
},
en: {
    title: "RANDOM GATEWAYS",
    description: "A spontaneous spatial anomaly, which is expressed in the random appearance of doors of different types, materials and purposes. This phenomenon mainly occurs when non-Euclidean Liminals (like Eternitas or Dis) undergo landscape restructuring, but in more rare cases it can also be found in Euclidean Liminals in a much smaller volume. Doors at this time can appear anywhere: they can be sealed in a wall, floating in the middle of a room or corridor, or half-sealed in the floor. Each door has a sign with symbols. Usually, the symbolism on the tablets is very distorted, but some doors have more or less understandable symbols, like ∆ (delta), Ⅰ (Roman one-liner), etc. These doors lead to the «Other» Liminalities: parts of Foristura that are not fully explored, or are completely unknown (for a list of acknowledged «Other» Liminalities, see the «Other Liminalities (lim_num)» category)",
    tips: "Always look at the signs and don't walk straight into the door. Even in the most emergency cases.",
    hazardClass: "Spacial anomaly, unpredictable."
    }
  } 
},
   {
id: "Phen_0002",
type: "phenomena",
hazard: "CLASS 0-E",
image: "images/Doubles.jpg",
translations: {
ru: {
    title: "ДУБЛИРОВАНИЕ",
    description: "Данный феномен представляет из себя дублирование объектов с Земли, вроде мебели или табличек. Это явление сильно расспространено в Янусе, а также присутствует в Консусе. Дублированные объекты, находящиеся в Фористуре, могут иметь определённые искажения, вроде дополнительных ножек у стула, неправильные габориты (т.е очень мелкие диваны или гигантские подушки), или, если на объекте есть текст, то он может быть сильно искажён и стать нечитаемым. Это явление затрагивает нетолько физические объекты, но и музыку тоже. Из колонок, обычно найденных в Янусе, может играть искажённая музыка, которая может быть похожа на какую-то музыку, сделанную человеком. Обычно, из колонок играет именно дублированная классическая музыка, но были и другие жанры. Иногда это дублирование бывает хорошим, а ещё в более редких случаях - неотличимым от реальных песен. Такие идеальные дубли можно встретить в Лиминалях, в которых играет джазовая музыка, как например, Станция Мелраг или GMENM-C5GPHGP.",
    tips: "Это явление не является опасным для человека.",
    hazardClass: "Пространственная аномалия."
},
en: {
    title: "DUBBING",
    description: "This phenomenon consists of the duplication of objects from Earth, such as pieces of furniture or signs. It is highly prevalent in Janus and also occurs in Consus. Duplicated objects found in Foristur may exhibit certain distortions—for instance, a chair might have extra legs, or items may have incorrect dimensions (such as extremely small sofas or giant pillows). Furthermore, if an object bears text, it may be so heavily distorted that it becomes illegible. This phenomenon affects not only physical objects but also music. Speakers—commonly found throughout Janus—may play distorted music that bears a resemblance to human-composed pieces. While the music emanating from these speakers is typically a duplicated version of classical compositions, other genres have been observed as well. In some instances, these duplications are of high quality, and in rarer cases, they are entirely indistinguishable from the original songs. Such perfect duplicates can be encountered in certain Liminalities, like The Melrah Station or GMENM-C5GPHGP—where jazz music can be heard playing.",
    tips: "This phenomenon is not dangerous to humans.",
    hazardClass: "Spacial anomaly."
    }
  } 
},
     {
id: "Phen_0003",
type: "phenomena",
hazard: "CLASS 5-G",
image: "images/NoPhotoNormalLiminalis.png",
translations: {
ru: {
    title: "ПРОСТРАНСТВЕННЫЙ ШОВ",
    description: "Пространственный шов это физический феномен наложения двух и более бесконечных неэвклидовых Лиминалей. Поскольку пространства Фористуры не имеют чётких внешних границ, их пересечение происходит изнутри путём 'истончения' локальной структуры (например, когда бетонные коридоры Этернитаса плавно замещаются обоями Януса). Зоны швов крайне нестабильны и могут быть смертельными для человека, из-за чего проходить через них не рекомендуется.",
    tips: "Будьте осторожны, если собираетесь проходить через них.",
    hazardClass: "Пространственная аномалия, геометрическая аномалия."
},
en: {
    title: "SPATIAL SEAM",
    description: "A spatial seam is a physical phenomenon involving the overlap of two or more infinite, non-Euclidean Liminalities. Since the spaces within the Foristura lack distinct external boundaries, their intersection occurs from within through a thinning of the local structure—for instance, when the concrete corridors of Eternitas gradually give way to the wallpapered surfaces of Janus. Seam zones are extremely unstable and can be lethal to humans; consequently, traversing them is not recommended.",
    tips: "Be careful if you intend to pass through them.",
    hazardClass: "Spacial anomaly, geometrical anomaly."
    }
  } 
},
     {
id: "Phen_0004",
type: "phenomena",
hazard: "CLASS 5-B",
image: "images/Qualification.jpg",
translations: {
ru: {
    title: "КВАЛИФИКАЦИЯ",
    description: "Квалификация это явление, эксклюзивное только для Мендациуса. Оно связано с видом Opifex Imitator Deversorium - единственными известными обитателями Мендациуса, которые были обычными странниками, зашедшими в эту иллюзию. Всё начинается так: Странник бродит по Мендациусу и поражается его фальшивой красотой. Потом к страннику подходит Opifex Imitator Deversorium и предлагает страннику выпить или пойти «поболтать» в «Офис Босса». Причём, данный вид хоть и имеет кожу вместо лица, у них всё равно остались хорошие речевые навыки и они могут внятно говорить, что странно. Если странник согласится на предложение Рабочего, то тот отведёт его в этот самый «Офис Босса». Никто точно не знает, что происходит внутри офиса (он, кстати, реален и в виде иллюзии, и в самой бетонной реальности). Снаружи можно услышать предсмертные выкрики странника, которые постепенно утихают. Это длится примерно 5-10 минут, и после них из комнаты выходит уже новый Opifex Imitator Deversorium: потерявший самого себя странник, обречённый ходить по иллюзорным коридорам и искать новых жертв, не нуждаясь в еде и воде.",
    tips: "Если вы видите, как странник поддаётся Opifex Imitator Deversorium - немедленно начните его уговаривать остаться. Если-же вы стали избранным, то отказывайтесь от любых встреч. Если вас всё-же взяли - ваша жизнь кончена.",
    hazardClass: "Биологическое явление, безвозвратно."
},
en: {
    title: "QUALIFICATION",
    description: "Qualification is a phenomenon unique to Mendacius. It is associated with the species Opifex Imitator Deversorium - the only known inhabitants of Mendacius, all of whom were once ordinary wanderers who stumbled into this illusion. It begins like this: a wanderer roams through Mendacius, captivated by its deceptive beauty. An Opifex Imitator Deversorium then approaches the wanderer, offering them a drink or inviting them to «have a chat» in the «Boss’s Office.» Although these entities have skin where a face should be, they retain excellent linguistic abilities and can speak quite clearly—a rather unsettling detail. If the wanderer accepts the invitation, the entity leads them to this «Boss’s Office». No one knows exactly what happens inside (the office, incidentally, exists both as an illusion and within the concrete reality). From the outside, one can hear the wanderer’s dying cries, which gradually fade away. This process lasts about 5–10 minutes, after which a new Opifex Imitator Deversorium emerges from the room: the wanderer, having lost their former self, is now doomed to roam the illusory corridors in search of new victims, no longer requiring food or water.",
    tips: "If you see a wanderer succumbing to the Opifex Imitator Deversorium, immediately urge them to stay. If, however, you are chosen yourself, decline any and all encounters. Should you be taken nonetheless—your life is at an end.",
    hazardClass: "Biological anomaly, irreversible."
    }
  } 
},
       {
id: "Phen_0005",
type: "phenomena",
hazard: "CLASS 5-P",
image: "images/NoPhotoNormalLiminalis.png",
translations: {
ru: {
    title: "ХРОМАТИЧЕСКИЙ ФИЛЬТР",
    description: "Хроматический фильтр это ментальный феномен, который искажает восприятие пространства Лиминали страннику, который её видит своими глазами. Для человека, какая-то лиминаль может показаться странной, неестественной, пустой или фальшивой. Чтобы избавиться от такого чувства, он берёт свой гаджет (например, телефон или фотоаппарат) и начинает снимать это место. На камере это место выглядит совсем другим, в отличии от того, что видел человек. Этот феномен является довольно распространённым в пределах Фористуры, из-за чего всегда рекомендуется носить с собой камеру или телефон для съёмки и удостоверения в том, что пространство вокруг вас - реально.",
    tips: "Проверяйте фальшивость реальности через гаджеты.",
    hazardClass: "Ментальная аномалия."
},
en: {
    title: "CHROMATIC FILTER",
    description: "A chromatic filter is a mental phenomenon that distorts a wanderer's perception of a liminal space. To an individual, a given Liminality might appear strange, unnatural, empty, or even fake. To dispel this feeling, the person might use a device—such as a phone or a camera—to capture an image of the location. Through the lens, the space appears entirely different from how it is perceived by the naked eye. This phenomenon is quite common throughout Foristure; consequently, it is always recommended to carry a camera or a phone to take pictures, thereby confirming that the space around you is, in fact, real.",
    tips: "Check if the reality is fake trough gadgets.",
    hazardClass: "Mental anomaly."
    }
  } 
},
       {
id: "Phen_0006",
type: "phenomena",
hazard: "CLASS 5-P",
image: "images/NoPhotoNormalLiminalis.png",
translations: {
ru: {
    title: "КРИЗИС БЕСКОНЕЧНОСТИ",
    description: "Кризис Бесконечности представляет из себя явление, от которого у человека ухудшается ментальное состояние. Обычно, таким феноменом можно заболеть в местах, вызывающих у странников тоску, или-же при контакте с Homo Melancholicus. Начинается всё с небольшой усталости и чувства, что все твои действия - бессмыслены. Это первая стадия Кризиса Бесконечности. Эта стадия длится крайне недолго, примерно 5 часов, после чего, если странник не покинул Лиминаль, наводящую страннику тоску, наступает вторая стадия. Вторая стадия приветствует странников тоской, внутренней пустотой, а также беспомощностью и сильной сонливостью. Начиная с этой точки, никакая точка не может быть оказана страннику, который поддался кризису. Вторая стадия длится 3-3,5 дня, и после неё наступает третья стадия. Третья стадия добавляет в этот коктейль сильную депрессию, паранойю, сильную эмоцианальность и ухудшает прошлые симптомы. Эта стадия остаётся со странником до конца его жизни, которая уже у него совсем недолгая, ведь после двух-пяти дней таких страданий, странник делает одно из трёх действий: либо-же он так и продолжает так жить, пока не умирает от болезней, голода или обезвоживания, либо «Отчаивается» и теряет последние капли человечности, становясь Homo Desperans, который бродит по Лиминали, либо-же выбирает свести концы с концами и совершить самоубийство из-за всей нагрузки.",
    tips: "Почуяв первые симптомы Кризиса Бесконечности, покиньте ту Лиминаль, в которой вы находитесь. Если-же вы останетесь, то вам уже ничего не поможет.",
    hazardClass: "Ментальная аномалия, крайне опасная для человека."
},
en: {
    title: "INFINITY CRISIS",
    description: "The Infinity Crisis is a phenomenon that causes a deterioration in a person's mental state. It is typically contracted in locations that evoke a sense of melancholy in wanderers, or through contact with a Homo Melancholicus. It begins with mild fatigue and the feeling that all one’s actions are meaningless—this is the first stage of the Infinity Crisis. This stage is very brief, lasting only about five hours; if the wanderer does not leave the melancholy-inducing Liminality by then, the second stage begins. The second stage brings with it a profound sense of longing, an internal void, a feeling of helplessness, and intense drowsiness. From this point on, no assistance can be offered to a wanderer who has succumbed to the crisis. The second stage lasts for 3 to 3.5 days, followed by the third stage. This final stage compounds the existing symptoms with severe depression, paranoia, and heightened emotional instability. It remains with the wanderer for the rest of their life—which, in any case, will not be long; after two to five days of such suffering, the wanderer typically faces one of three outcomes: they continue to live in this state until they perish from illness, starvation, or dehydration; they «fall into despair», losing the last vestiges of their humanity to become a Homo Desperans and wander around the Liminality; or, overwhelmed by the burden, they choose to end their own life.",
    tips: "When you sense the first symptoms of the Infinity Crisis, leave the Liminality you are in. If you stay, then nothing will help you.",
    hazardClass: "Mental anomaly, quite dangerous for humans."
    }
  } 
},
           {
id: "Phen_0007",
type: "phenomena",
hazard: "CLASS 4-EGP",
image: "images/Mnemo-Space.jpg",
translations: {
ru: {
    title: "МНЕМО-ПРОСТРАНСТВО",
    description: "Начнём с того, как появляется этот феномен. Сначала человек ложится спать в неэвклидовых Лиминалях. Затем, в один момент, в его голову приходят несколько разных воспоминаний. И уже из этих воспоминаний воссоздаётся карманное измерение, куда попадает спавший странник. Это место изображает воспоминания странника в возрасте от трёх до семнадцати лет, чаще всего, хорошие воспоминания: прогулки по городу, парки атракционов, первый поцелуй, детский сад. Сначала, это самое «мнемо-пространство» является стабильным и никак не меняет свою геометрию и окружение. Но в один случайный момент, когда странник подумает о чём-то другом, на это самое «мнемо-пространство» наложится эта мысль ввиде объёмного места. И вот тогда, это карманное измерение превращается в кашу из непонятных фигур, дублирующихся мест или ещё чего-то такого. В один момент, когда мыслей будет слишком много, у странника отчистится сознание, и он окажется в белой комнате, посреди которой будет только телевизор. На телевизоре показывают новости. Если смотреть с перспективы телевизора, то вы сможете заметить деревянную дверь. Эта дверь - выход из «мнемо-пространства».",
    tips: "Этот феномен не опасен для людей.",
    hazardClass: "Ментальная аномалия, пространственная аномалия, геометрическая аномалия."
},
en: {
    title: "MNEMO-SPACE",
    description: "Let’s begin with how this phenomenon emerges. It starts when an individual falls asleep within the non-Euclidean Liminalities. At some point, various memories surface in the person’s mind. These memories coalesce to form a «pocket dimension» into which the sleeping wanderer is transported. This space manifests the wanderer’s memories—typically positive ones—from between the ages of three and seventeen, such as strolls through a city, visits to amusement parks, a first kiss, or time spent in kindergarten. Initially, this «mnemo-space» remains stable, with its geometry and environment unchanged. However, at an unpredictable moment—triggered whenever the wanderer’s thoughts shift to something else—that new thought is superimposed onto the mnemo-space as a three-dimensional environment. Consequently, the pocket dimension devolves into a chaotic jumble of abstract shapes, duplicated locations, and other surreal anomalies. Eventually, when the influx of thoughts becomes overwhelming, the wanderer’s consciousness is cleared, and they find themselves in a white room containing nothing but a television. The television displays a news broadcast. If one observes from the perspective of the television, a wooden door becomes visible; this door serves as the exit from the mnemo-space..",
    tips: "This phenomenon is not dangerous to humans.",
    hazardClass: "Mental anomaly, spacial anomaly, geometrical anomaly."
    }
  } 
},
      {
id: "Phen_0008",
type: "phenomena",
hazard: "CLASS 6.",
image: "images/desperation..webp",
translations: {
ru: {
    title: "отчаянье.",
    description: "отчаянье. одна из самых худших судеб человека, попавшего в пределы фористуры. когда человеку уже нечего делать, поскольку он живёт в антисанитарии, без еды, воды и нормального сна, начинается отчаянье. сначала у человека уходят остатки рассудка. он становится просто каким-то животным, у которого 3 важные задачи: размножаться, есть и спать. потом у него отходит и физическая оболочка. человеческая кожа начинает отпадать. на теле можно увидеть вены, мышцы, органы. иногда состояние было настолько ужасным, что можно было видеть кости, которые тоже гнили. отпадали зубы, глаза и волосы. гениталии уменьшались в размерах, но при этом повышалось либидо, а также метаболизм, из-за трат энергии. появляется накопительство, иногда каннибализм. человек деградирует. сначала до уровня ребёнка, потом до уровня какого-то простого зверя, падальщика, который не делает вклад в свою экологию. третья стадия это конец. отчаянный может начать бегать на четвереньках, орать громче любого человека, прыгать, ржать без причины. глаза уменьшатся, зубы будут острее. будет видно позвоночник, который ещё хоть как-то держит эту мумию зверька, у которого нет ни эмпатии, ни любви, ни рассудка. за-то есть полное ОТЧАЯНЬЕ.",
    tips: "береги себя. не будь как они.",
    hazardClass: "полный распад человека."
},
en: {
    title: "desperation.",
    description: "despair. one of the worst fates that can befall a person who ends up within the confines of foristure. when an individual is left with no options—living in unsanitary conditions, devoid of food, water, or proper sleep—despair sets in. first, the last vestiges of reason vanish. the person is reduced to little more than an animal, driven by three primary imperatives: to reproduce, to eat, and to sleep. then, the physical shell begins to fail; human skin starts to slough off, revealing veins, muscles, and internal organs. in extreme cases, the decay reaches the bones themselves. teeth, eyes, and hair fall away. the genitals shrink, yet the libido intensifies—fueled by a metabolic surge as the body burns through its remaining energy. hoarding behaviors emerge, sometimes escalating into cannibalism. the individual regresses—first to the level of a child, then to that of a primitive beast, a scavenger that contributes nothing to its ecosystem. the third stage is the end. the desperate soul may begin to run on all fours, shriek with a volume no human could produce, leap about, or bray for no reason. their eyes shrink, and their teeth grow sharper. the spine remains visible, barely holding together this mummified, bestial creature—a being devoid of empathy, love, or reason. all that remains is absolute, total DESPAIR.",
    tips: "take care of yourself. don't be like them.",
    hazardClass: "the complete disintegration of a human being."
    }
  } 
},
      {
id: "Phen_0009",
type: "phenomena",
hazard: "CLASS 5-EGP",
image: "images/NoPhotoNormalLiminalis.png",
translations: {
ru: {
    title: "ГЕНЕРАЦИЯ МАТРИЦЫ",
    description: "Этот феномен заключается в том, что находясь в каких-то определённых Лиминалях (вроде MATRIX-C5EGPHAOTA или LEN-C5PGHGP), вы начнёте представлять то, что вы попали «Домой», на Землю. Вы ниачинаете видеть Землю, не из ваших воспоминаний. Вы начинаете чувствовать то, чего нет, слышать, чего нет. И вы взаимодействуете с этой «Реальностью», думая, что вы дома. Хотя на самом-же деле, тут 2 варианта: если же вы в Лиминали подобной LEN-C5PGHGP, то это значит, что вы скоро сойдёте с ума, или вы уже сумасшедший. Если-же вы в MATRIX-C5EGPHAOTA, то ничего плохого не будет, так как там это обычно. Плохо там настанет тогда, когда вы выйдите из Матрицы и сломаете систему, открыв дверь. (см. ███ ██████████████ ███████████ ███ █████/MATRIX-C5EGPHAOTA).",
    tips: "Сейчас с этим ничего не поделаешь... Если же вы находитесь в зоне действия LEN-C5PGHGP. Если-же вы в MATRIX-C5EGPHAOTA, то просто светите окружение светом.",
    hazardClass: "Ментальная аномалия, сильное искажение реальности."
},
en: {
    title: "MATRIX GENERATION",
    description: "This phenomenon manifests when you find yourself in certain Liminalities (such as MATRIX-C5EGPHAOTA or LEN-C5PGHGP) and begin to perceive yourself as having returned я«Home»—to Earth. You start to see an Earth that does not stem from your actual memories; you begin to sense things that are not there and hear sounds that do not exist. You interact with this «reality», fully believing you are back home. In truth, however, there are two possibilities: if you are in a space like LEN-C5PGHGP, it means you are either on the verge of losing your sanity or have already lost it. If you are in MATRIX-C5EGPHAOTA, there is no immediate danger, as such occurrences are typical there. The situation only becomes dire if you exit the Matrix and disrupt the system by opening a door. (see ███ ██████████████ ███████████ ███ █████/MATRIX-C5EGPHAOTA).",
    tips: "You can't do anything about it now... If you are at LEN-C5PGHGP though. Just flash the enviorment with light in the MATRIX-C5EGPHAOTA.",
    hazardClass: "Mental anomaly, severe reality distortion."
    }
  } 
},
          {
id: "Phen_0010",
type: "phenomena",
hazard: "CLASS 0",
image: "images/ZUHZERO.webp",
translations: {
ru: {
    title: "ДЕХРОМИЗАЦИЯ",
    description: "Странник перестаёт видеть любые цвета, кроме оттенков серого, чёрного и белого. Этот феномен уникален и принадлежит ███ ██████████████ ███████████ ███ █████",
    tips: "Это явление не является опасным для человека.",
    hazardClass: "Зрительная аномалия."
},
en: {
    title: "DECHROMIZATION",
    description: "The Wanderer ceases to perceive any colors other than shades of gray, black, and white. This phenomenon is unique and belongs to ███ ██████████████ ███████████ ███ █████.",
    tips: "This phenomenon is not dangerous to humans.",
    hazardClass: "Visual anomaly."
    }
  } 
}];

const liminalTypes = ["liminalityM", "liminalityO", "satellite"];
let currentLanguage = 'ru';
function changeLanguage(lang) {
    currentLanguage = lang;
    
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const targetedBtn = document.getElementById(`lang-${lang}`);
    if (targetedBtn) targetedBtn.classList.add('active');

    const ui = uiTranslations[lang];
    document.getElementById('ui-title').innerText = ui.title;
    document.getElementById('ui-status').innerText = ui.status;
    document.getElementById('ui-warning').innerText = ui.warning;
    document.getElementById('ui-search-label').innerText = ui.searchLabel;
    document.getElementById('ui-search-input').placeholder = ui.searchPlaceholder;
    document.getElementById('ui-category-label').innerText = ui.categoryLabel;

   const filter = document.getElementById('typeFilter');
    if (filter && filter.options) {
        for (let i = 0; i < filter.options.length; i++) {
            const opt = filter.options[i];
            if (opt.value === 'all') opt.text = ui.catAll;
            if (opt.value === 'liminalityM') opt.text = ui.catMainLevels;
            if (opt.value === 'liminalityO') opt.text = ui.catOtherLevels;
            if (opt.value === 'entity') opt.text = ui.catEntities;
            if (opt.value === 'phenomena') opt.text = ui.catObjects;
            if (opt.value === 'forum') opt.text = ui.catForum;
            if (opt.value === 'satellite') opt.text = ui.catSatellite;
        }
    }

    const footerText = document.getElementById('ui-footer');
    if (footerText) footerText.innerText = ui.footer;

    searchArchive();
    const glossaryBtnEl = document.getElementById('ui-glossary-btn');
if (glossaryBtnEl) glossaryBtnEl.innerText = ui.glossaryBtn;

const glossaryBox = document.getElementById('glossaryContainer');
if (glossaryBox && glossaryBox.style.display === 'block') {
    glossaryBox.innerHTML = `<h2 class="terminal-title" style="margin-bottom: 20px;">${ui.glossaryTitle}</h2>` + ui.glossaryData;
}
}

function displayDatabase(items) {
    const container = document.getElementById('archiveContainer');
    if (!container) return;
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = `<p class="no-results">${uiTranslations[currentLanguage].noResults}</p>`;
        return;
    }

    items.forEach(item => {
        const isDespair = item.id === "Phen_0008" || item.id === "ORG_KIN4_SPECB-9";
        const themeClass = isDespair ? "card-despair" : "";
        const isFunky = item.id === "ORG_KIN4_SPECB-05" || item.id === "ORG_KIN4_SPECB-10" || item.id === "LIM_0018";
        const themeClassJazz = isFunky ? "card-jazz" : "";
        const card = document.createElement('div');
        card.className = `archive-card ${item.type} ${themeClass} ${themeClassJazz}`;
        
        const data = item.translations[currentLanguage];
        const ui = uiTranslations[currentLanguage];
        const imageHtml = item.image ? `<img src="${item.image}" class="item-image" alt="${data.title}">` : '';
        const defaultLabel = currentLanguage === 'ru' ? '[ХАРАКТЕРИСТИКА]' : '[CHARACTERISTIC]';
        const geometryLabel = item.type === 'entity' ? ui.behavior : (data.characteristic ? data.characteristic : defaultLabel);

        const rawHazardClass = data.hazardClass ? data.hazardClass : (currentLanguage === 'ru' ? '[НЕТ ДАННЫХ]' : '[NO DATA]');
        
        const safeCssClass = item.hazard ? item.hazard.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase() : 'unstable';
        const isLiminal = liminalTypes.includes(item.type);

        const biosphereHTML = (isLiminal && data.biosphere)
        ? `<p class="item-desc"><strong>${ui.floraTitle}</strong> ${data.biosphere}</p>`
        : "";

        const extraImagesHTML = (Array.isArray(item.structureImages) && item.structureImages.length > 0)
          ? `<div class="places-gallery">
           ${item.structureImages.map(src => `<img src="${src}" class="item-image" loading="lazy">`).join("")}
         </div>`
      : "";

        const structuresHTML = (isLiminal && data.structures)
        ? `<div class="item-desc">
           <p><strong>${ui.POItitle}</strong> ${data.structures}</p>
           ${extraImagesHTML}
         </div>`
        : "";


        card.innerHTML = `
            <div class="card-header">
                <span class="item-id">${item.id}</span>
                <span class="hazard-badge ${safeCssClass}">${item.hazard}</span>
            </div>
            <h3 class="item-title">${data.title}</h3>
            ${imageHtml}
            
            <div class="inner-stats-box">
                <div><strong>${geometryLabel}:</strong> ${rawHazardClass}</div>
                <div><strong>${ui.archiveStatus}:</strong> ${ui.archiveAvailable}</div>
            </div>

            <p class="item-desc"><strong>${ui.descTitle}</strong> ${data.description}</p>
            ${biosphereHTML}
            ${structuresHTML}
            <div class="item-tips"><strong>${ui.tipsTitle}</strong> ${data.tips}</div>
        `;
        container.appendChild(card);
    });
}



function searchArchive() {
    const searchInput = document.getElementById('ui-search-input');
    const filterSelect = document.getElementById('typeFilter');
    const giscusBox = document.getElementById('giscusBox');
    if (!searchInput || !filterSelect || !giscusBox) return;

    const query = searchInput.value.toLowerCase();
    const typeFilter = filterSelect.value;
    
    if (query === "th3 s3v3n sh4d3s 0f gr3y") {
    // Перенаправляем на секретную страницу
    window.location.href = "shady-grey.html";
    return; // Останавливаем обычный поиск
}

    if (typeFilter === 'forum') {
        document.getElementById('archiveContainer').innerHTML = '';
        if (giscusBox) {
            giscusBox.style.display = 'block';
        }
        return;
    } else {
        if (giscusBox) {
            giscusBox.style.display = 'none';
        }
    }


    // ЕСЛИ ВЫБРАНО ЧТО-ТО ДРУГОЕ: прячем форум и ищем уровни
    giscusBox.style.display = 'none';

    const filtered = backroomsDatabase.filter(item => {
        const data = item.translations[currentLanguage];
        const matchesSearch = data.title.toLowerCase().includes(query) || 
                              data.description.toLowerCase().includes(query) || 
                              item.id.toLowerCase().includes(query);
        
        const matchesFilter = typeFilter === 'all' || item.type === typeFilter;

        return matchesSearch && matchesFilter;
    });

    displayDatabase(filtered);
}

window.onload = () => {
    changeLanguage('ru');
};

let glossaryActive = false;

function toggleGlossary() {
    const container = document.getElementById('archiveContainer');
    const glossaryBox = document.getElementById('glossaryContainer');
    const filterSelect = document.getElementById('typeFilter');
    const searchInput = document.getElementById('ui-search-input');
    const btn = document.getElementById('ui-glossary-btn');
    if (!container || !glossaryBox || !btn) return;

    glossaryActive = !glossaryActive;
    const ui = uiTranslations[currentLanguage];

    if (glossaryActive) {
        // Активируем режим справки
        container.style.display = 'none';
        glossaryBox.style.display = 'block';
        glossaryBox.innerHTML = `<h2 class="terminal-title" style="margin-bottom: 20px;">${ui.glossaryTitle}</h2>` + ui.glossaryData;
        btn.classList.add('active');
        
        // Отключаем на время фильтры и поиск, чтобы не мешали
        if (filterSelect) filterSelect.disabled = true;
        if (searchInput) searchInput.disabled = true;
    }  else {
        glossaryBox.style.display = 'none';
        container.style.display = 'grid'; 
        btn.classList.remove('active');
        
        if (filterSelect) {
            filterSelect.disabled = false;
            filterSelect.value = 'all'; 
        }
        if (searchInput) {
            searchInput.disabled = false;
            searchInput.value = '';    
        }
        
        searchArchive();
    }

}
// Логика полноэкранного дисклеймера
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('disclaimerModal');
    const acceptBtn = document.getElementById('acceptDisclaimerBtn');

    // Если пользователь уже принял дисклеймер в этой вкладке — сразу прячем
    if (sessionStorage.getItem('nesbfa_disclaimer_accepted') === 'true') {
        if (modal) modal.style.display = 'none';
    }

    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            sessionStorage.setItem('nesbfa_disclaimer_accepted', 'true');
            if (modal) modal.style.display = 'none';
        });
    }
});

