// ============================================================
// 类型数据表
// ============================================================
const TYPE_DATA = {
    'INTJ': { name: '建筑师', figure: '马斯克、尼采' },
    'INTP': { name: '逻辑学家', figure: '爱因斯坦、图灵' },
    'ENTJ': { name: '指挥官', figure: '乔布斯、撒切尔夫人' },
    'ENTP': { name: '辩论家', figure: '达芬奇、马克·吐温' },
    'INFJ': { name: '提倡者', figure: '甘地、马丁·路德·金' },
    'INFP': { name: '调停者', figure: '莎士比亚、梵高' },
    'ENFJ': { name: '主人公', figure: '奥普拉、曼德拉' },
    'ENFP': { name: '竞选者', figure: '罗伯特·唐尼' },
    'ISTJ': { name: '物流师', figure: '乔治·华盛顿、杰夫·贝佐斯' },
    'ISFJ': { name: '守卫者', figure: '特蕾莎修女、凯特王妃' },
    'ESTJ': { name: '总经理', figure: '希拉里·克林顿' },
    'ESFJ': { name: '执政官', figure: '泰勒·斯威夫特' },
    'ISTP': { name: '鉴赏家', figure: '汤姆·克鲁斯、李小龙' },
    'ISFP': { name: '探险家', figure: '莫扎特、高更' },
    'ESTP': { name: '企业家', figure: '迈克尔·乔丹' },
    'ESFP': { name: '表演者', figure: '玛丽莲·梦露' }
};

// ============================================================
// 人物映射表
// ============================================================
const PERSONA_MAP = {
    'ENTJ': {
        'E/I': { '凝聚': '乔布斯', '分裂': '撒切尔夫人', '模糊': '拿破仑' },
        'S/N': { '凝聚': '马斯克', '分裂': '比尔·盖茨', '模糊': '贝佐斯' },
        'T/F': { '凝聚': '康德', '分裂': '尼采', '模糊': '苏格拉底' },
        'J/P': { '凝聚': '奥古斯都', '分裂': '凯撒', '模糊': '马基雅维利' }
    },
    'INTJ': {
        'E/I': { '凝聚': '马斯克', '分裂': '尼采', '模糊': '甘道夫' },
        'S/N': { '凝聚': '霍金', '分裂': '佐助', '模糊': '神秘博士' },
        'T/F': { '凝聚': '柏拉图', '分裂': '汉尼拔', '模糊': '尤达' },
        'J/P': { '凝聚': '奥本海默', '分裂': '蝙蝠侠', '模糊': '奇异博士' }
    },
    'ENTP': {
        'E/I': { '凝聚': '达芬奇', '分裂': '马克·吐温', '模糊': '小丑' },
        'S/N': { '凝聚': '钢铁侠', '分裂': '杰克·斯派洛', '模糊': '爱因斯坦' },
        'T/F': { '凝聚': '伏尔泰', '分裂': '王尔德', '模糊': '苏格拉底' },
        'J/P': { '凝聚': '富兰克林', '分裂': '凯撒', '模糊': '马可·波罗' }
    },
    'INTP': {
        'E/I': { '凝聚': '爱因斯坦', '分裂': '图灵', '模糊': '达尔文' },
        'S/N': { '凝聚': '牛顿', '分裂': '居里夫人', '模糊': '特斯拉' },
        'T/F': { '凝聚': '笛卡尔', '分裂': '尼采', '模糊': '罗素' },
        'J/P': { '凝聚': '康德', '分裂': '庄周', '模糊': '伽利略' }
    },
    'ENFJ': {
        'E/I': { '凝聚': '奥巴马', '分裂': '曼德拉', '模糊': '甘地' },
        'S/N': { '凝聚': '马丁·路德·金', '分裂': '特蕾莎修女', '模糊': '达赖喇嘛' },
        'T/F': { '凝聚': '罗杰斯', '分裂': '奥普拉', '模糊': '莎士比亚' },
        'J/P': { '凝聚': '邓布利多', '分裂': '约翰·列侬', '模糊': '孔子' }
    },
    'INFJ': {
        'E/I': { '凝聚': '甘地', '分裂': '马丁·路德·金', '模糊': '曼德拉' },
        'S/N': { '凝聚': '荣格', '分裂': '陀思妥耶夫斯基', '模糊': '赫尔曼·黑塞' },
        'T/F': { '凝聚': '特蕾莎修女', '分裂': '莎士比亚', '模糊': '托尔斯泰' },
        'J/P': { '凝聚': '圣雄甘地', '分裂': '尼采', '模糊': '卢梭' }
    },
    'ENFP': {
        'E/I': { '凝聚': '罗伯特·唐尼', '分裂': '罗宾·威廉姆斯', '模糊': '小罗伯特·唐尼' },
        'S/N': { '凝聚': '蜘蛛侠', '分裂': '威尔·史密斯', '模糊': '爱迪生' },
        'T/F': { '凝聚': '泰戈尔', '分裂': '王尔德', '模糊': '惠特曼' },
        'J/P': { '凝聚': '莫扎特', '分裂': '猫王', '模糊': '鲍勃·迪伦' }
    },
    'INFP': {
        'E/I': { '凝聚': '莎士比亚', '分裂': '梵高', '模糊': '卡夫卡' },
        'S/N': { '凝聚': '弗洛伊德', '分裂': '卢娜', '模糊': '佛罗多' },
        'T/F': { '凝聚': '纪伯伦', '分裂': '三毛', '模糊': '村上春树' },
        'J/P': { '凝聚': '海子', '分裂': '顾城', '模糊': '聂鲁达' }
    },
    'ISTJ': {
        'E/I': { '凝聚': '乔治·华盛顿', '分裂': '斯内普', '模糊': '艾德·史塔克' },
        'S/N': { '凝聚': '杰夫·贝佐斯', '分裂': '赫敏', '模糊': '尤达' },
        'T/F': { '凝聚': '康德', '分裂': '希拉里·克林顿', '模糊': '甘地' },
        'J/P': { '凝聚': '奥古斯都', '分裂': '凯撒', '模糊': '梅林' }
    },
    'ISFJ': {
        'E/I': { '凝聚': '特蕾莎修女', '分裂': '凯特王妃', '模糊': '山姆·甘姆吉' },
        'S/N': { '凝聚': '莫莉·韦斯莱', '分裂': '赫敏', '模糊': '简·爱' },
        'T/F': { '凝聚': '雨果', '分裂': '狄更斯', '模糊': '托尔斯泰' },
        'J/P': { '凝聚': '艾米莉·勃朗特', '分裂': '简·奥斯汀', '模糊': '弗吉尼亚·伍尔夫' }
    },
    'ESTJ': {
        'E/I': { '凝聚': '希拉里·克林顿', '分裂': '约翰·洛克菲勒', '模糊': '赫敏' },
        'S/N': { '凝聚': '史坦尼斯', '分裂': '曹操', '模糊': '梅林' },
        'T/F': { '凝聚': '凯撒', '分裂': '拿破仑', '模糊': '林肯' },
        'J/P': { '凝聚': '摩根', '分裂': '巴菲特', '模糊': '洛克菲勒' }
    },
    'ESFJ': {
        'E/I': { '凝聚': '泰勒·斯威夫特', '分裂': '比尔·克林顿', '模糊': '莫莉·韦斯莱' },
        'S/N': { '凝聚': '佩吉·卡特', '分裂': '简·奥斯汀', '模糊': '海伦·凯勒' },
        'T/F': { '凝聚': '罗斯福', '分裂': '戴安娜王妃', '模糊': '梅琳达·盖茨' },
        'J/P': { '凝聚': '维多利亚女王', '分裂': '伊丽莎白一世', '模糊': '玛格丽特·撒切尔' }
    },
    'ISTP': {
        'E/I': { '凝聚': '李小龙', '分裂': '汤姆·克鲁斯', '模糊': '金刚狼' },
        'S/N': { '凝聚': '约翰·威克', '分裂': '欧比旺', '模糊': '梅尔·吉布森' },
        'T/F': { '凝聚': '斯巴达克斯', '分裂': '角斗士', '模糊': '薛定谔' },
        'J/P': { '凝聚': '福尔摩斯', '分裂': '詹姆斯·邦德', '模糊': '印第安纳·琼斯' }
    },
    'ISFP': {
        'E/I': { '凝聚': '莫扎特', '分裂': '高更', '模糊': '阿丽塔' },
        'S/N': { '凝聚': '玛丽·安托瓦内特', '分裂': '梵高', '模糊': '娜塔莉·波特曼' },
        'T/F': { '凝聚': '肖邦', '分裂': '舒伯特', '模糊': '德彪西' },
        'J/P': { '凝聚': '可可·香奈儿', '分裂': '奥黛丽·赫本', '模糊': '玛丽莲·梦露' }
    },
    'ESTP': {
        'E/I': { '凝聚': '迈克尔·乔丹', '分裂': '特朗普', '模糊': '欧比旺' },
        'S/N': { '凝聚': '詹姆斯·邦德', '分裂': '杰克船长', '模糊': '阿汤哥' },
        'T/F': { '凝聚': '凯撒', '分裂': '拿破仑', '模糊': '丘吉尔' },
        'J/P': { '凝聚': '哥伦布', '分裂': '马可·波罗', '模糊': '麦哲伦' }
    },
    'ESFP': {
        'E/I': { '凝聚': '玛丽莲·梦露', '分裂': '猫王', '模糊': '杰克船长' },
        'S/N': { '凝聚': '小叮当', '分裂': '邓布利多', '模糊': '罗宾·威廉姆斯' },
        'T/F': { '凝聚': '莫扎特', '分裂': '猫王', '模糊': '麦当娜' },
        'J/P': { '凝聚': '拉里·金', '分裂': '艾伦·德杰尼勒斯', '模糊': '奥普拉' }
    }
};

// ============================================================
// 辅助函数
// ============================================================
function getPersona(type, dimension, status) {
    try {
        const name = PERSONA_MAP[type]?.[dimension]?.[status];
        if (name) return name;
    } catch (e) {}
    return TYPE_DATA[type]?.figure || '—';
}

function getMeanNote(mean) {
    const absMean = Math.abs(mean);
    if (absMean >= 1.5) return '整体平均分显著偏高，存在强烈的方向倾向';
    if (absMean >= 1.0) return '整体平均分偏高，有明确的方向倾向';
    if (absMean >= 0.6) return '整体平均分中等，存在一定方向性但不强烈';
    return '整体平均分接近0，无压倒性方向';
}

function getOverallTendency(mean, left, right) {
    if (mean > 0.3) return `偏向右侧（${right}）`;
    if (mean < -0.3) return `偏向左侧（${left}）`;
    return '无明显倾向（接近中性）';
}

function getDimensionTagline(group, status, left, right) {
    const map = {
        'E/I': {
            '凝聚': '你的社交模式是一条平稳的河流，而非涨落不定的潮汐。',
            '分裂': '你既是聚光灯下的演说家，也是幕后的沉思者——两种身份，同一个人。',
            '模糊': '你在社交与独处之间流动，尚未确定岸在哪边。'
        },
        'S/N': {
            '凝聚': '你看世界的方式是连续的，而非碎片化的。',
            '分裂': '你既能看见森林，也不时被树木绊倒——你是个进退两难的观察者。',
            '模糊': '你的感知如同一台尚未对焦的相机——既能捕捉全景，也能定格细节，但还没确定哪种方式是你的“默认焦距”。'
        },
        'T/F': {
            '凝聚': '你的判断如手术刀——精准，但不总是温暖。',
            '分裂': '你同时听见“正确的答案”和“温柔的答案”——它们在你内部并行存在。',
            '模糊': '你在理智与共情之间游走，尚未决定哪条路是你的“主场”。'
        },
        'J/P': {
            '凝聚': '你的生活有一条清晰的骨架——计划是你的锚，秩序是你的语言。',
            '分裂': '你同时信仰秩序和混沌——有时精确如钟表，有时自由如爵士。',
            '模糊': '你的节奏尚未定型——既不完全依赖计划，也不完全依赖即兴。'
        }
    };
    return map[group]?.[status] || `${group} 的认知底色正在成形。`;
}

function generateAxisHTML(scores) {
    // 为每个点生成圆点和标签
    const dots = scores.map(score => {
        const pos = ((score + 3) / 6) * 100;
        const label = score > 0 ? `+${score.toFixed(1)}` : score.toFixed(1);
        return `
            <div style="position:absolute; left:${pos}%; top:50%; transform:translate(-50%, -50%); text-align:center;">
                <div style="font-size:0.65rem; color:#3D3A38; font-weight:600; margin-bottom:2px;">${label}</div>
                <div style="width:14px; height:14px; border-radius:50%; background:var(--color-primary, #8BA89A); border:2px solid white; box-shadow:0 2px 4px rgba(0,0,0,0.15); margin:0 auto;"></div>
            </div>
        `;
    }).join('');

    return `
        <div style="position:relative; height:60px; margin:8px 0 4px 0; background:#f0ebe5; border-radius:40px; box-shadow:inset 0 2px 4px rgba(0,0,0,0.05);">
            <div style="position:absolute; left:0%; top:50%; transform:translateY(-50%); font-size:0.7rem; color:#6B6560; font-weight:500;">-3</div>
            <div style="position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); font-size:0.7rem; color:#6B6560; font-weight:500;">0</div>
            <div style="position:absolute; right:0%; top:50%; transform:translateY(-50%); font-size:0.7rem; color:#6B6560; font-weight:500;">+3</div>
            ${dots}
        </div>
        <div style="display:flex; justify-content:space-around; font-size:0.7rem; color:#9a8f85; margin-top:2px;">
            <span>左侧倾向</span>
            <span>中性</span>
            <span>右侧倾向</span>
        </div>
    `;
}

function getMergedNarrative(group, status, left, right, type) {
    let persona = '';
    try {
        persona = PERSONA_MAP[type]?.[group]?.[status] || '';
    } catch (e) {}

    const map = {
        'E/I': {
            '凝聚': (p) => `你的社交能量稳定地落在 <strong>${right}</strong> 侧。${p ? `就像 <strong>${p}</strong>，` : ''}你不需要在“社交发力”和“社交蓄力”之间反复切换——你的节奏是统一的，无论在什么场合，你呈现的都是同一种状态。这种一致性让你在人际交往中拥有清晰的定位，但也意味着你可能在需要切换模式时感到笨拙。如果有意识地练习“在合适的时候收起锋芒，在合适的时候释放能量”，你会发现自己不仅稳定，而且灵活。`,
            '分裂': (p) => `你的社交能量像潮汐一样涨落。${p ? `这让人想起 <strong>${p}</strong>——` : ''}你时而向外辐射、掌控全场，时而向内收敛、深度独处。这两种状态都是真实的你，只是它们在不同的场合被唤醒。你的挑战不是“选哪一边”，而是学会辨识：什么场合适合哪一种模式。找到这两种状态的节奏，比试图消灭其中一方更为有效。`,
            '模糊': (p) => `你的社交模式尚未固定在某一侧。${p ? `像 <strong>${p}</strong> 在不同舞台上的角色切换，` : ''}你不完全靠社交充电，也不完全靠独处恢复——你在两者之间流动。这让你拥有极强的环境感知力，但也可能让你在需要“稳定的自我形象”时感到困惑。你可以把这种状态看作“社交灵活性”的训练期——在不同场景中尝试不同的模式，记录哪些让你感到自然、哪些让你消耗。`
        },
        'S/N': {
            '凝聚': (p) => `你的感知方式有一条稳定的轨道。${p ? `就像 <strong>${p}</strong>，` : ''}你几乎本能地优先注意 <strong>${right === 'N' ? '模式、趋势和尚未发生的可能性' : '细节、事实和正在发生的具体事物'}</strong>。这种一致性让你在 <strong>${right === 'N' ? '战略预判' : '精准执行'}</strong> 上拥有天然的流畅感，但也可能让你 ${right === 'N' ? '偶尔忽略眼前需要处理的具体细节' : '偶尔错过背后可能存在的隐藏关联'}。你有意识地补充另一侧的视角——比如在决策前强制问一句“我还遗漏了什么”——就能让自己的判断更加完整。`,
            '分裂': (p) => `你的感知系统在两种模式之间来回切换。${p ? `这就像 <strong>${p}</strong>——` : ''}你既能像下棋一样看到三步之后的格局，也能像工匠一样专注于眼前的材质和结构。你的挑战不是“选一个”，而是“让它们各司其职”——在探索新领域时启用直觉，在执行具体任务时启用实感。当你在一种模式中卡住时，主动切换到另一种模式，往往会带来意想不到的突破。`,
            '模糊': (p) => `你的感知方式尚未形成稳定的偏好。${p ? `像 <strong>${p}</strong> 那样，` : ''}你对抽象关联和具体经验都保持开放，尚未确定自己的“主场”。这不是缺陷，而是你的感知系统还在采集数据的阶段。你可以有意识地给自己设计实验：比如在一个月里，刻意使用直觉来应对所有信息，再下一个月，刻意使用实感来应对所有信息。记录哪一段让你更顺畅、更满足。`
        },
        'T/F': {
            '凝聚': (p) => `你的决策方式有一条清晰的内部轨道。${p ? `就像 <strong>${p}</strong>，` : ''}当你面对判断时，你几乎总是优先启动 <strong>${right === 'T' ? '逻辑分析、证据评估和因果链条' : '共情价值、人际影响和内心感受'}</strong>。你很少在“该不该做”和“大家感觉如何”之间反复纠结。这种一致性让你在需要 <strong>${right === 'T' ? '客观判断' : '人际协调'}</strong> 的场合显得极其可靠，但也可能让你 ${right === 'T' ? '偶尔忽略了决策中的人际温度' : '在需要冷酷分析时显得犹豫'}。你可以为自己设定一个“第二视角开关”——在做完一个判断后，主动问自己：“如果我用另一种方式看这件事，会看到什么？”这不会削弱你的优势，反而会让你的判断更加完整。`,
            '分裂': (p) => `你的内部同时住着一位法官和一位诗人。${p ? `这就像 <strong>${p}</strong> 身上的矛盾——` : ''}法官要求你冷静分析、追求最优解，诗人提醒你照顾感受、维护连接。你在同一个议题上可以同时看到“正确的答案”和“温暖的答案”。这不是缺陷，而是你拥有双重判断路径的证据。你的成长方向不是消灭其中一种声音，而是学会在什么时候让哪一种声音主导。`,
            '模糊': (p) => `你的决策方式尚未形成固定的模式。${p ? `像 <strong>${p}</strong> 那样，` : ''}你有时依赖逻辑，有时依赖共情，尚未确定哪一种更接近你的本能。这种模糊让你在决策时显得开放而包容，但也可能让你在需要快速判断时感到犹豫。你可以通过回顾自己过去的重要决策来寻找线索——那些让你感到“对”的决策，往往藏着你的真实偏好。`
        },
        'J/P': {
            '凝聚': (p) => `你的生活节奏有一条清晰的骨架。${p ? `就像 <strong>${p}</strong>，` : ''}你几乎总是倾向于 <strong>${right === 'J' ? '提前规划、有序推进、让事情按预期发展' : '灵活应对、即兴发挥、让事情自然展开'}</strong>。你很少在“要不要做计划”之间犹豫，因为你的默认模式是 <strong>${right === 'J' ? '让一切有章可循' : '让一切保持开放'}</strong>。这种一致性让你在需要 <strong>${right === 'J' ? '稳定交付' : '快速适应'}</strong> 的场景中表现得极其自然。你可以在不影响核心优势的前提下，偶尔让自己接触另一侧的生活方式——比如在周末尝试一次完全没有计划的出行。这是一种“弹性训练”，不是改变你的本性，而是扩大你的适应范围。`,
            '分裂': (p) => `你同时信仰秩序和混沌。${p ? `这就像 <strong>${p}</strong>——` : ''}你有时极度渴望把一切安排得井井有条、按计划推进，仿佛只有秩序才能给你安全感；而另一些时候，你又彻底放弃控制，任由事情随波逐流。你的成长不是让两者和解，而是让它们成为同一个工具箱里的不同工具：用秩序来驾驭需要长期投入的事，用灵活来应对需要快速响应的事。`,
            '模糊': (p) => `你的生活节奏尚未成型。${p ? `像 <strong>${p}</strong> 那样，` : ''}你既不完全依赖计划，也不完全依赖即兴——你可能在某些领域（如工作）表现出规划意识，而在另一些领域（如生活）表现出随性放任。这种分化不是问题，而是你的适应力在起作用。你可以通过观察自己在哪些领域感到最顺畅来找到自己的天然倾向，然后有意识地将那种节奏应用到其他领域。`
        }
    };

    const template = map[group]?.[status];
    if (!template) return `你的 ${group} 处于 ${status} 状态。`;
    return template(persona);
}

function getJungianExplanation(group, status, funcScores) {
    const labels = ['Te', 'Ti', 'Ne', 'Ni', 'Fe', 'Fi', 'Se', 'Si'];
    const s = {};
    labels.forEach((l, i) => s[l] = funcScores[i]);

    const explanations = {
        'E/I': {
            '凝聚': (s) => {
                const high = s.Te > s.Ti ? 'Te' : 'Ti';
                const low = s.Te > s.Ti ? 'Ti' : 'Te';
                return `你的 E/I 高度凝聚，主要归因于 <strong>${high}（${s[high]}分）</strong> 的稳定主导。你在对外输出判断时几乎总是启用 <strong>${high}</strong>，而较少使用 ${low}。这种一致性让你在社交和决策中风格鲜明，但也可能让你在需要 <strong>${low}</strong> 的场合感到不够灵活。你可以在不破坏核心优势的前提下，偶尔有意识地启用另一侧的功能来增加适应性。`;
            },
            '分裂': (s) => {
                return `你的 E/I 分裂，根源在于外倾功能（<strong>Te ${s.Te}分</strong>、Fe ${s.Fe}分）与内倾功能（<strong>Ti ${s.Ti}分</strong>、Fi ${s.Fi}分）之间存在明显的张力。你既拥有极强的外倾判断功能（<strong>Te</strong>），能够果断组织外部世界，又拥有较高的内倾理性（<strong>Ti</strong>），喜欢在内部推演逻辑。这两种功能在你内部互相争夺主导权，使得你在社交和决策时时而外向、时而内向。你的挑战不是选边站，而是学会在不同场景中灵活调用：需要快速推进时启用 <strong>Te</strong>，需要深思熟虑时启用 <strong>Ti</strong>。`;
            },
            '模糊': (s) => {
                return `你的 E/I 尚未定型，表现为外倾功能（<strong>Te ${s.Te}分</strong>、Fe ${s.Fe}分）和内倾功能（<strong>Ti ${s.Ti}分</strong>、Fi ${s.Fi}分）都未形成压倒性优势。你既不完全依赖外倾判断，也不完全依赖内倾判断，这可能意味着你的判断功能仍在发育中，或者你更倾向于根据情境灵活切换。建议你在未来留意自己在哪些场合感到最自然——那里藏着你的真实偏好。`;
            }
        },
        'S/N': {
            '凝聚': (s) => {
                if (s.Ni > s.Ne && s.Ni > s.Se && s.Ni > s.Si) {
                    return `你的 S/N 高度凝聚在 N 侧，主要由 <strong>Ni（${s.Ni}分）</strong> 主导。你习惯深度感知模式和未来趋势，而不太依赖即时感官经验（Se ${s.Se}分）。这种直觉模式让你拥有战略远见，但也可能让你忽略眼前的细节。你可以有意识地调用 Se 或 Si 来补充感知，但不要怀疑你的直觉天赋。`;
                } else if (s.Ne > s.Ni) {
                    return `你的 S/N 凝聚在 N 侧，主要由 <strong>Ne（${s.Ne}分）</strong> 驱动。你擅长发散联想、探索多种可能性，而不是停留在单一经验上。你的信息获取方式充满了好奇心和开放性，但可能缺乏 Ni 那样的聚焦。你可以尝试在发散后花时间收敛，以平衡两种直觉。`;
                } else {
                    return `你的 S/N 凝聚在 S 侧，说明你更依赖具体经验和即时的感官信息（Se/Si），而不是抽象的直觉推测。你的感知风格务实、可靠，适合需要精确执行的任务。适当关注直觉层面的信号，可以帮助你发现更多可能性。`;
                }
            },
            '分裂': (s) => {
                return `你的 S/N 分裂，源于 <strong>Ni（${s.Ni}分）</strong> 与 <strong>Ne（${s.Ne}分）</strong>、Se（${s.Se}分）或 Si（${s.Si}分）之间的拉扯。你既有深度聚焦的直觉（Ni），也有发散的探索欲（Ne），还残留一些对具体经验的依赖（Se/Si）。这种多方拉扯让你既能看见森林，也不时被树木绊倒。建议你根据任务性质选择主导模式：探索新领域时启用 Ne，深度钻研时启用 Ni，执行具体任务时启用 Se/Si。`;
            },
            '模糊': (s) => {
                return `你的 S/N 尚未形成明确偏好，表现为直觉功能（<strong>Ni ${s.Ni}分</strong>、Ne ${s.Ne}分）和实感功能（Se ${s.Se}分、Si ${s.Si}分）都未显著高出对方。你可能尚未找到让自己最舒服的信息处理方式。建议你尝试在不同的任务中分别使用直觉和实感，记录哪一方让你感到更自然、更高效。你的感知偏好可能正在等待被“用”出来。`;
            }
        },
        'T/F': {
            '凝聚': (s) => {
                if (s.Te > s.Fe && s.Te > s.Fi) {
                    return `你的 T/F 凝聚在 T 侧，由 <strong>Te（${s.Te}分）</strong> 强势主导，<strong>Ti（${s.Ti}分）</strong> 辅助。你在决策时优先调用逻辑分析和外部客观标准，几乎不受情感因素干扰。这种决策风格让你在需要判断的场合显得极其可靠，但也可能让人觉得你不够温暖。你可以在重大决策后，有意识地用 Fi 或 Fe 来评估一下人际影响，让决策更周全。`;
                } else if (s.Ti > s.Te) {
                    return `你的 T/F 凝聚在 T 侧，但主导的是 <strong>Ti（${s.Ti}分）</strong>，而非 Te。你习惯于内部推演逻辑链条，追求自洽，而不是追求外部效率。这种思考方式让你在分析和研究上极具深度，但可能让你在需要快速行动时显得犹豫。你可以尝试在内部逻辑完善后，启用 Te 来加速落地。`;
                } else {
                    return `你的 T/F 凝聚在 F 侧，说明你在决策时优先考虑情感价值和人际关系（Fe/Fi）。你的判断方式充满人情味，能够照顾到多方感受，但在需要冷酷分析时可能显得不足。你可以有意识地引入 T 功能来平衡，尤其是在涉及重大利益的场合。`;
                }
            },
            '分裂': (s) => {
                return `你的 T/F 分裂，体现在 <strong>Te（${s.Te}分）</strong> 与 <strong>Fi（${s.Fi}分）</strong> 或 Fe（${s.Fe}分）的冲突上。你既有极强的逻辑判断（Te），又有不可忽视的情感考量（Fi/Fe）。这种冲突让你在决策时既冷静又敏感，有时会陷入“理性正确但感觉不对”或“感觉对了但逻辑不通”的困境。建议你根据决策的性质选择主导功能：技术性问题用 T，人际关系问题用 F，两者冲突时可以先冷静分析再共情，最后再做决定。`;
            },
            '模糊': (s) => {
                return `你的 T/F 尚未形成明确偏好，表现为理性判断（Te/Ti）和情感判断（Fe/Fi）之间的分数差距不大。你可能仍在探索哪种方式让自己更舒服，或者你擅长根据情境灵活切换。这种模糊让你在决策时显得开放，但也可能让你在需要快速判断时犹豫。你可以通过回顾过去的重要决策来寻找规律——那些让你感到“对”的决策，往往藏着你的真实偏好。`;
            }
        },
        'J/P': {
            '凝聚': (s) => {
                if (s.Te > s.Fe && s.Ni > s.Ne) {
                    return `你的 J/P 凝聚在 J 侧，主要由 <strong>Te（${s.Te}分）</strong> 和 <strong>Ni（${s.Ni}分）</strong> 驱动。你习惯通过外倾判断来组织外部世界，同时依靠内倾直觉来规划未来。这种组合让你既高效又有远见，是典型的执行者+战略家模式。你可以在需要灵活性的场合，有意识地引入 Pe（Ne/Se）来增加适应力。`;
                } else {
                    return `你的 J/P 凝聚在 J 侧，说明你倾向于有序、计划和控制。你的生活节奏稳定，不喜欢频繁变动。这种一致性让你能够稳步推进长期目标，但也可能让你在面对突发变化时感到不适。你可以尝试在小事上接受随机性，锻炼自己的灵活度。`;
                }
            },
            '分裂': (s) => {
                return `你的 J/P 分裂，体现在 <strong>Te（${s.Te}分）</strong> 与 Pe（<strong>Ne ${s.Ne}分</strong>、Se ${s.Se}分）之间的张力。你既渴望用计划掌控生活（J），又向往即兴和探索（P）。这种内在冲突让你时而像严谨的规划师，时而像自由的冒险家。建议你为不同的生活领域分配不同的模式：工作领域采用 J 模式以保证效率，休闲或创意领域采用 P 模式以保持灵感。`;
            },
            '模糊': (s) => {
                return `你的 J/P 尚未形成明确倾向，表现为 J 功能（Te/Fe）和 P 功能（Ne/Se）的分数差距不大。你既不完全依赖计划，也不完全依赖即兴，可能在不同领域表现出不同的偏好。这种模糊让你拥有高度的弹性，但也可能让你在需要稳定节奏时感到迷茫。你可以通过观察自己在压力下的自然反应来发现真实偏好——压力下你倾向于控制（J）还是放任（P）？`;
            }
        }
    };

    const template = explanations[group]?.[status];
    if (!template) return '该维度的荣格功能分析尚未配置。';

    return template(s);
}

function generateSummary(status, typeName) {
    const groups = ['E/I', 'S/N', 'T/F', 'J/P'];
    const statuses = groups.map(g => status[g]);

    if (statuses.includes('分裂')) {
        const splitGroup = groups[statuses.indexOf('分裂')];
        const cohesiveGroup = groups.find((g, i) => statuses[i] === '凝聚');
        return `你的 <strong>${splitGroup}</strong> 存在分裂，但 <strong>${cohesiveGroup}</strong> 极为凝聚——你是一个在认知上兼具张力和定力的 <strong>${typeName}</strong>。`;
    } else if (statuses.includes('模糊') && !statuses.includes('分裂')) {
        const fuzzyGroup = groups[statuses.indexOf('模糊')];
        const cohesiveGroup = groups.find((g, i) => statuses[i] === '凝聚');
        return `你的 <strong>${fuzzyGroup}</strong> 尚未定型，但 <strong>${cohesiveGroup}</strong> 高度稳定——你是一个在核心认知上清晰、在边缘领域保持开放的 <strong>${typeName}</strong>。`;
    } else {
        return `你的四个维度高度一致，认知结构极为稳定——你是一个典型的 <strong>${typeName}</strong>。`;
    }
}

// ============================================================
// 主渲染函数
// ============================================================
function renderReport(data) {
    const container = document.getElementById('result-container');
    const typeInfo = TYPE_DATA[data.type] || { name: '未知', figure: '—' };
    const summary = generateSummary(data.status, typeInfo.name);

    const groups = ['E/I', 'S/N', 'T/F', 'J/P'];
    const groupNames = {
        'E/I': '精力来源',
        'S/N': '信息获取',
        'T/F': '决策方式',
        'J/P': '生活态度'
    };
    const letterPairs = {
        'E/I': ['I', 'E'],
        'S/N': ['S', 'N'],
        'T/F': ['F', 'T'],
        'J/P': ['P', 'J']
    };
    const indexMap = {
        'E/I': [0,1,2,3,4],
        'S/N': [5,6,7,8,9],
        'T/F': [10,11,12,13,14],
        'J/P': [15,16,17,18,19]
    };

    const subNames = [
        '主动发起 vs 被动接纳', '善于表达 vs 内敛含蓄',
        '乐于合群 vs 喜欢独处', '精力充沛 vs 深思熟虑',
        '热情洋溢 vs 安静沉稳', '具体实在 vs 抽象思维',
        '现实求真 vs 富于想象', '讲究实际 vs 概念导向',
        '重视经验 vs 探索理论', '遵循传统 vs 追求原创',
        '逻辑分析 vs 感同身受', '合理公正 vs 富于同情',
        '好问探究 vs 通融迁就', '批判质疑 vs 欣然接纳',
        '强硬坚定 vs 温和体贴', '系统条理 vs 随遇而安',
        '计划周详 vs 开放灵活', '尽早开始 vs 压力驱动',
        '日程导向 vs 随机应变', '有条不紊 vs 顺其自然'
    ];

    const dimensionHTML = groups.map(group => {
        const stats = data.stats[group];
        const status = stats.status;
        const [left, right] = letterPairs[group];
        const mean = stats.mean;
        const tendency = getOverallTendency(mean, left, right);
        const tagline = getDimensionTagline(group, status, left, right);
        const narrative = getMergedNarrative(group, status, left, right, data.type);
        const jungian = getJungianExplanation(group, status, data.functions);

        const idxs = indexMap[group];
        const subScores = idxs.map(i => data.dimensions[i]);

        const tableRows = subScores.map((score, idx) => {
            let interpretation = '';
            if (score >= 2.0) interpretation = '明显偏向右侧';
            else if (score >= 0.5) interpretation = '轻微偏向右侧';
            else if (score > -0.5) interpretation = '无明显倾向';
            else if (score > -2.0) interpretation = '轻微偏向左侧';
            else interpretation = '明显偏向左侧';
            const scoreClass = score > 0.5 ? 'score-positive' : (score < -0.5 ? 'score-negative' : 'score-neutral');
            return `
                <tr>
                    <td>${subNames[idxs[idx]]}</td>
                    <td class="${scoreClass}"><strong>${score > 0 ? '+' : ''}${score.toFixed(1)}</strong></td>
                    <td>${interpretation}</td>
                </tr>
            `;
        }).join('');

        const axisHTML = generateAxisHTML(subScores);

        return `
            <div class="report-dimension">
                <div class="dimension-header">
                    <h3 class="dimension-title">维度 ${group}（${groupNames[group]}）</h3>
                    <span class="dimension-status">—— 状态：<strong>${status}</strong></span>
                </div>
                <div class="dimension-tagline">“${tagline}”</div>
                <div class="dimension-tendency"><strong>整体倾向：</strong>${tendency}</div>

                <h4>子维度分布示意图</h4>
                ${axisHTML}

                <h4>子维度详细数据</h4>
                <div class="report-table-wrap">
                    <table class="report-table">
                        <thead><tr><th>子维度</th><th>得分</th><th>倾向解读</th></tr></thead>
                        <tbody>${tableRows}</tbody>
                    </table>
                </div>
                <p class="sub">正分代表右侧（<strong>${right}</strong>），负分代表左侧（<strong>${left}</strong>）</p>

                <h4>内部涨落分析</h4>
                <ul class="report-stats">
                    <li><span class="stat-label">一阶涨落（均值 μ）：</span><span class="stat-value"><strong>${stats.mean.toFixed(3)}</strong></span> <span class="stat-note">— ${getMeanNote(stats.mean)}</span></li>
                    <li><span class="stat-label">二阶涨落（标准差 σ）：</span><span class="stat-value"><strong>${stats.std.toFixed(3)}</strong></span> <span class="stat-note">— 离散程度，大于1.0表示内部存在显著拉扯</span></li>
                    <li><span class="stat-label">三阶涨落（偏度）：</span><span class="stat-value"><strong>${stats.skew.toFixed(3)}</strong></span> <span class="stat-note">— 分布对称性，正偏表示右侧极端值居多</span></li>
                    <li><span class="stat-label">四阶涨落（峰度）：</span><span class="stat-value"><strong>${stats.kurt.toFixed(3)}</strong></span> <span class="stat-note">— 分布尾部形态，正值表示存在极端离群点</span></li>
                </ul>
                <p class="sub">判定依据：凝聚（标准差＜0.8且均值绝对值≥1.0）｜分裂（标准差≥1.0且正负共存）｜模糊（均值绝对值＜0.6且标准差＜0.6）</p>

                <h4>状态解读</h4>
                <div class="report-interp">
                    ${narrative}
                </div>

                <h4>荣格八维功能解释</h4>
                <div class="report-interp">
                    ${jungian}
                </div>
                <div class="report-footnote">注：荣格八维解释的是你的认知功能偏好，而非能力。得分高代表你更倾向于使用该功能，得分低代表你更倾向于不使用它。</div>
            </div>
        `;
    }).join('');

    const personaDisplay = groups.map(g => {
        const status = data.status[g];
        const name = getPersona(data.type, g, status);
        return `${g}（${status}）：${name}`;
    }).join(' ｜ ');

    const maxFunc = Math.max(...data.functions);
    const minFunc = Math.min(...data.functions);
    const maxIdx = data.functions.indexOf(maxFunc);
    const minIdx = data.functions.indexOf(minFunc);

    const statusValues = groups.map(g => data.status[g]);
    const cohesiveGroups = groups.filter((g, i) => statusValues[i] === '凝聚');
    const splitGroups = groups.filter((g, i) => statusValues[i] === '分裂');
    const fuzzyGroups = groups.filter((g, i) => statusValues[i] === '模糊');

    let overallDesc = '';
    if (splitGroups.length === 0 && fuzzyGroups.length === 0) {
        overallDesc = `你的认知结构呈完全稳定模式——在 <strong>${cohesiveGroups.join('、')}</strong> 维度高度凝聚，四个维度均为凝聚状态。这意味着你是一位认知结构极为稳固的 <strong>${typeInfo.name}</strong>。`;
    } else if (splitGroups.length > 0 && fuzzyGroups.length > 0) {
        overallDesc = `你的认知结构呈混合模式——在 <strong>${cohesiveGroups.join('、')}</strong> 高度凝聚，但在 <strong>${splitGroups.join('、')}</strong> 存在分裂，在 <strong>${fuzzyGroups.join('、')}</strong> 尚未定型。这通常意味着你是一位在核心领域坚定、在边缘领域保持弹性的 <strong>${typeInfo.name}</strong>。`;
    } else if (splitGroups.length > 0) {
        overallDesc = `你的认知结构呈张力模式——在 <strong>${cohesiveGroups.join('、')}</strong> 高度凝聚，但在 <strong>${splitGroups.join('、')}</strong> 存在分裂。这通常意味着你是一位在核心认知上清晰、但在特定维度上存在内在张力的 <strong>${typeInfo.name}</strong>。`;
    } else {
        overallDesc = `你的认知结构呈探索模式——在 <strong>${cohesiveGroups.join('、')}</strong> 高度凝聚，但在 <strong>${fuzzyGroups.join('、')}</strong> 尚未定型。这通常意味着你是一位在核心领域坚定、在边缘领域保持开放的 <strong>${typeInfo.name}</strong>。`;
    }

    const portraitText = `
        你的认知结构存在清晰的“核心—边缘”格局。在核心层，判断系统高度凝聚——<strong>逻辑是第一语言，计划是默认动作</strong>。在边缘层，感知和社交系统尚未统一——信息获取在两种模式间摆动，社交方式因场合而异。这种结构让你在<strong>判断上稳定，在感知上开放；在执行上果断，在社交上灵活</strong>。你不是试图在所有维度上保持一致的人——你在核心处保持清晰，在边缘处允许未完成。
    `;

    container.innerHTML = `
        <div class="report-container">

            <!-- 总览卡 -->
            <div class="report-card report-overview">
                <h2>测评报告</h2>
                <p><strong>基础类型：</strong> <span class="type-badge">${data.type}</span>（${typeInfo.name}）</p>
                <p class="status-line"><strong>结构状态码：</strong>${groups.map(g => `${g} - ${data.status[g]}（${getPersona(data.type, g, data.status[g])}）`).join(' ｜ ')}</p>
                <p><strong>一句话摘要：</strong>${summary}</p>
            </div>

            <!-- 荣格八维 -->
            <div class="report-card">
                <h3>荣格八维功能总览</h3>
                <ul class="report-func-grid">
                    ${FUNC_LABELS.map((label, i) => `
                        <li><span class="func-label">${label}</span><span class="func-score"><strong>${data.functions[i].toFixed(1)}</strong> / 30</span></li>
                    `).join('')}
                </ul>
                <p>你的最强功能为 <span class="report-highlight"><strong>${FUNC_LABELS[maxIdx]}（${maxFunc.toFixed(1)}/30）</strong></span>，最弱功能为 <span class="report-highlight"><strong>${FUNC_LABELS[minIdx]}（${minFunc.toFixed(1)}/30）</strong></span>。</p>
            </div>

            <!-- 四个维度 -->
            ${dimensionHTML}

            <!-- 底部汇总 -->
            <div class="report-summary">
                <h3 style="margin: 0 0 8px 0;">综合汇总</h3>
                <p><strong>整体性描述：</strong>${overallDesc}</p>
                <div class="summary-portrait">
                    ${portraitText.split('\n').map(p => `<p>${p.trim()}</p>`).join('')}
                </div>
                <div class="report-footer">
                    © 2026 M2MJ — MBTI Step II Modified by Jingus
                </div>
            </div>

        </div>
    `;
}