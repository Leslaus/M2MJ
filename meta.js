const questionMeta = [
  // 子维度0：主动社交（Ti / Fe）→ 1,4
  { dimension: 0, leftFunction: 1, rightFunction: 4 },
  { dimension: 0, leftFunction: 1, rightFunction: 4 },
  { dimension: 0, leftFunction: 1, rightFunction: 4 },
  { dimension: 0, leftFunction: 1, rightFunction: 4 },
  // 子维度1：乐于表达（Ti / Fe）→ 1,4
  { dimension: 1, leftFunction: 1, rightFunction: 4 },
  { dimension: 1, leftFunction: 1, rightFunction: 4 },
  { dimension: 1, leftFunction: 1, rightFunction: 4 },
  { dimension: 1, leftFunction: 1, rightFunction: 4 },
  // 子维度2：合群程度（Te / Fi）→ 0,5
  { dimension: 2, leftFunction: 0, rightFunction: 5 },
  { dimension: 2, leftFunction: 0, rightFunction: 5 },
  { dimension: 2, leftFunction: 0, rightFunction: 5 },
  { dimension: 2, leftFunction: 0, rightFunction: 5 },
  // 子维度3：精力来源（Ni / Se）→ 3,6
  { dimension: 3, leftFunction: 3, rightFunction: 6 },
  { dimension: 3, leftFunction: 3, rightFunction: 6 },
  { dimension: 3, leftFunction: 3, rightFunction: 6 },
  { dimension: 3, leftFunction: 3, rightFunction: 6 },
  // 子维度4：主动/被动（Fi / Te）→ 5,0
  { dimension: 4, leftFunction: 5, rightFunction: 0 },
  { dimension: 4, leftFunction: 5, rightFunction: 0 },
  { dimension: 4, leftFunction: 5, rightFunction: 0 },
  { dimension: 4, leftFunction: 5, rightFunction: 0 },
  // 子维度5：具体/抽象（Ni / Se）→ 3,6
  { dimension: 5, leftFunction: 3, rightFunction: 6 },
  { dimension: 5, leftFunction: 3, rightFunction: 6 },
  { dimension: 5, leftFunction: 3, rightFunction: 6 },
  { dimension: 5, leftFunction: 3, rightFunction: 6 },
  // 子维度6：现实/想象（Se / Ni）→ 6,3
  { dimension: 6, leftFunction: 6, rightFunction: 3 },
  { dimension: 6, leftFunction: 6, rightFunction: 3 },
  { dimension: 6, leftFunction: 6, rightFunction: 3 },
  { dimension: 6, leftFunction: 6, rightFunction: 3 },
  // 子维度7：实用/概念（Si / Ne）→ 7,2
  { dimension: 7, leftFunction: 7, rightFunction: 2 },
  { dimension: 7, leftFunction: 7, rightFunction: 2 },
  { dimension: 7, leftFunction: 7, rightFunction: 2 },
  { dimension: 7, leftFunction: 7, rightFunction: 2 },
  // 子维度8：体验/理论（Fe / Ti）→ 4,1
  { dimension: 8, leftFunction: 4, rightFunction: 1 },
  { dimension: 8, leftFunction: 4, rightFunction: 1 },
  { dimension: 8, leftFunction: 4, rightFunction: 1 },
  { dimension: 8, leftFunction: 4, rightFunction: 1 },
  // 子维度9：传统/新颖（Ne / Si）→ 2,7
  { dimension: 9, leftFunction: 2, rightFunction: 7 },
  { dimension: 9, leftFunction: 2, rightFunction: 7 },
  { dimension: 9, leftFunction: 2, rightFunction: 7 },
  { dimension: 9, leftFunction: 2, rightFunction: 7 },
  // 子维度10：逻辑/共情（Fe / Ti）→ 4,1
  { dimension: 10, leftFunction: 4, rightFunction: 1 },
  { dimension: 10, leftFunction: 4, rightFunction: 1 },
  { dimension: 10, leftFunction: 4, rightFunction: 1 },
  { dimension: 10, leftFunction: 4, rightFunction: 1 },
  // 子维度11：客观/主观（Te / Fi）→ 0,5
  { dimension: 11, leftFunction: 0, rightFunction: 5 },
  { dimension: 11, leftFunction: 0, rightFunction: 5 },
  { dimension: 11, leftFunction: 0, rightFunction: 5 },
  { dimension: 11, leftFunction: 0, rightFunction: 5 },
  // 子维度12：批判/欣赏（Fe/Ti 和 Fi/Te 混合）
  { dimension: 12, leftFunction: 4, rightFunction: 1 },
  { dimension: 12, leftFunction: 4, rightFunction: 1 },
  { dimension: 12, leftFunction: 5, rightFunction: 0 },
  { dimension: 12, leftFunction: 5, rightFunction: 0 },
  // 子维度13：原则/价值（Te/Fi 和 Fi/Te 混合）
  { dimension: 13, leftFunction: 0, rightFunction: 5 },
  { dimension: 13, leftFunction: 0, rightFunction: 5 },
  { dimension: 13, leftFunction: 5, rightFunction: 0 },
  { dimension: 13, leftFunction: 5, rightFunction: 0 },
  // 子维度14：冷静/热情（Si / Ne）→ 7,2
  { dimension: 14, leftFunction: 7, rightFunction: 2 },
  { dimension: 14, leftFunction: 7, rightFunction: 2 },
  { dimension: 14, leftFunction: 7, rightFunction: 2 },
  { dimension: 14, leftFunction: 7, rightFunction: 2 },
  // 子维度15：系统/随意（Te/Fi 和 Ni/Se 混合）【已修正】
  { dimension: 15, leftFunction: 0, rightFunction: 5 },
  { dimension: 15, leftFunction: 0, rightFunction: 5 },
  { dimension: 15, leftFunction: 3, rightFunction: 6 },
  { dimension: 15, leftFunction: 3, rightFunction: 6 },
  // 子维度16：计划/开放（Ne/Si 和 Si/Ne 混合）【已修正】
  { dimension: 16, leftFunction: 2, rightFunction: 7 },
  { dimension: 16, leftFunction: 2, rightFunction: 7 },
  { dimension: 16, leftFunction: 7, rightFunction: 2 },
  { dimension: 16, leftFunction: 7, rightFunction: 2 },
  // 子维度17：早期/压力驱动（Ni / Se）【已修正】
  { dimension: 17, leftFunction: 3, rightFunction: 6 },
  { dimension: 17, leftFunction: 3, rightFunction: 6 },
  { dimension: 17, leftFunction: 3, rightFunction: 6 },
  { dimension: 17, leftFunction: 3, rightFunction: 6 },
  // 子维度18：确定/模糊（Si / Ne）【已修正】
  { dimension: 18, leftFunction: 7, rightFunction: 2 },
  { dimension: 18, leftFunction: 7, rightFunction: 2 },
  { dimension: 18, leftFunction: 7, rightFunction: 2 },
  { dimension: 18, leftFunction: 7, rightFunction: 2 },
  // 子维度19：控制/适应（Fe/Ti 和 Se/Ni 混合）【已修正】
  { dimension: 19, leftFunction: 4, rightFunction: 1 },
  { dimension: 19, leftFunction: 4, rightFunction: 1 },
  { dimension: 19, leftFunction: 6, rightFunction: 3 },
  { dimension: 19, leftFunction: 6, rightFunction: 3 }
];