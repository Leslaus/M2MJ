// ============================================================
// calculate.js — 所有计算逻辑
// ============================================================

// 荣格八维功能标签（顺序固定，索引 0~7）
const FUNC_LABELS = ['Te', 'Ti', 'Ne', 'Ni', 'Fe', 'Fi', 'Se', 'Si'];

// ============================================================
// 1. 计算每个主维度的完整统计量（均值、标准差、偏度、峰度、状态）
// ============================================================
function computeDimensionStats(dimScores) {
    const groups = {
        'E/I': dimScores.slice(0, 5),
        'S/N': dimScores.slice(5, 10),
        'T/F': dimScores.slice(10, 15),
        'J/P': dimScores.slice(15, 20)
    };

    const result = {};

    for (const group in groups) {
        const scores = groups[group];
        const n = scores.length;

        // 均值
        let sum = 0;
        for (let i = 0; i < n; i++) {
            sum += scores[i];
        }
        const mean = sum / n;

        // 二阶、三阶、四阶中心矩
        let m2 = 0, m3 = 0, m4 = 0;
        for (let i = 0; i < n; i++) {
            const diff = scores[i] - mean;
            m2 += diff * diff;
            m3 += diff * diff * diff;
            m4 += diff * diff * diff * diff;
        }
        m2 /= n;
        m3 /= n;
        m4 /= n;

        const std = Math.sqrt(m2);
        const skew = (std === 0) ? 0 : m3 / (std * std * std);
        const kurt = (std === 0) ? 0 : m4 / (m2 * m2) - 3;

        // 正负共存
        const hasPositive = scores.some(s => s > 0);
        const hasNegative = scores.some(s => s < 0);
        const hasBoth = hasPositive && hasNegative;

        // 状态判定
        let status = '';
        if (Math.abs(mean) < 0.6 && std < 0.6) {
            status = '模糊';
        } else if (std < 0.8 && Math.abs(mean) >= 1.0) {
            status = '凝聚';
        } else if (std >= 1.0 && hasBoth) {
            status = '分裂';
        } else if (kurt > 1.5 && hasBoth) {
            status = '分裂';
        } else if (Math.abs(skew) > 0.8 && hasBoth) {
            status = '分裂';
        } else if (std >= 0.8) {
            status = '分裂';
        } else {
            status = '模糊';
        }

        result[group] = {
            mean: mean,
            std: std,
            skew: skew,
            kurt: kurt,
            status: status
        };
    }

    return result;
}

// ============================================================
// 2. 主计算函数
// ============================================================
function calculateScores() {
    // 初始化
    const dimScores = new Array(20).fill(0);
    const funcScores = new Array(8).fill(0);

    // 遍历所有题目
    for (let i = 0; i < answers.length; i++) {
        const score = answers[i];
        if (score === null) continue;          // 跳过未答

        const meta = questionMeta[i];
        if (!meta) continue;                   // 安全保护

        // ----- 子维度（直接累加原始分数） -----
        dimScores[meta.dimension] += score;

        // ----- 荣格功能（根据正负累加） -----
        if (score > 0) {
            funcScores[meta.rightFunction] += score;
        } else if (score < 0) {
            funcScores[meta.leftFunction] += -score;
        }
        // score === 0 不贡献任何功能
    }

    // 除以固定题数
    for (let d = 0; d < 20; d++) {
        dimScores[d] = dimScores[d] / 4;       // 每个维度4题
    }
    for (let f = 0; f < 8; f++) {
        funcScores[f] = funcScores[f] / 10;    // 每个功能10题
    }

    // 计算统计量和状态
    const dimensionStats = computeDimensionStats(dimScores);

    // 提取简化的状态对象（用于快速访问）
    const status = {};
    for (const group in dimensionStats) {
        status[group] = dimensionStats[group].status;
    }

    // ----- 判定四个字母（E/I, S/N, T/F, J/P） -----
    const eScore = dimScores.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
    const nScore = dimScores.slice(5, 10).reduce((a, b) => a + b, 0) / 5;
    const tScore = dimScores.slice(10, 15).reduce((a, b) => a + b, 0) / 5;
    const jScore = dimScores.slice(15, 20).reduce((a, b) => a + b, 0) / 5;

    const type =
        (eScore > 0 ? 'E' : 'I') +
        (nScore > 0 ? 'N' : 'S') +
        (tScore > 0 ? 'T' : 'F') +
        (jScore > 0 ? 'J' : 'P');

    // 查找中文名称
    const typeInfo = TYPE_DATA[type] || { name: '未知' };
    const typeName = typeInfo.name;

    // ----- 返回完整数据 -----
    return {
        dimensions: dimScores,     // 长度20，每个值范围 -3 ~ +3
        functions: funcScores,     // 长度8，顺序同 FUNC_LABELS，范围 0 ~ 3
        status: status,            // 对象 { 'E/I': '凝聚', 'S/N': '分裂', ... }
        stats: dimensionStats,     // 完整统计量，含均值、标准差、偏度、峰度、状态
        type: type,                // 四个字母
        typeName: typeName         // 中文名称
    };
}