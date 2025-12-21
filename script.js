// 菜单数据
const menuData = {
  seasonal: [
    { id: "lichun", name: "立春·疏肝茉莉鲜乳茶", price: 28, description: "枸杞+陈皮+有机燕麦奶", tags: ["低糖低脂", "疏肝"], season: "立春" },
    { id: "yushui", name: "雨水·健脾山药奶茶", price: 26, description: "山药粉+红茶+零卡糖", tags: ["健脾", "温和"], season: "雨水" },
    { id: "qingming", name: "清明·祛湿艾草青提茶", price: 29, description: "艾草汁+青提+荷叶", tags: ["祛湿", "清香"], season: "清明" },
    { id: "xiazhi", name: "夏至·清热杨梅冰茶", price: 27, description: "杨梅+茯苓+绿茶", tags: ["清热", "消暑"], season: "夏至" },
    { id: "liqiu", name: "立秋·润燥银耳雪梨茶", price: 28, description: "银耳+雪梨+白茶", tags: ["润燥", "清润"], season: "立秋" },
    { id: "shuangjiang", name: "霜降·润肺百合茶", price: 26, description: "百合+玉竹+乌龙茶", tags: ["润肺", "温和"], season: "霜降" },
    { id: "dongzhi", name: "冬至·暖宫红枣姜茶", price: 25, description: "红枣+生姜+红糖", tags: ["暖宫", "温补"], season: "冬至" },
    { id: "chunfen", name: "春分·养肝玫瑰花茶", price: 24, description: "玫瑰花+枸杞+蜂蜜", tags: ["养肝", "美容"], season: "春分" },
    { id: "xiaoman", name: "小满·清心薄荷柠檬茶", price: 23, description: "薄荷叶+柠檬+绿茶", tags: ["清心", "提神"], season: "小满" },
    { id: "dashu", name: "大暑·解暑绿豆薏米茶", price: 24, description: "绿豆+薏米+冰糖", tags: ["解暑", "祛湿"], season: "大暑" },
    { id: "bailu", name: "白露·滋阴桂花乌龙", price: 27, description: "桂花+乌龙茶+蜂蜜", tags: ["滋阴", "润燥"], season: "白露" },
    { id: "xiaoxue", name: "小雪·温肾桂圆红枣茶", price: 26, description: "桂圆+红枣+红茶", tags: ["温肾", "补血"], season: "小雪" }
  ],
  regular: {
    light: [
      { id: "zero-cal-fruit", name: "零卡糖水果茶", price: 22, description: "新鲜水果+零卡糖", tags: ["≤100大卡", "轻体"] },
      { id: "oat-grape", name: "燕麦奶青提冻", price: 24, description: "有机燕麦奶+青提", tags: ["≤100大卡", "高纤维"] },
      { id: "kale-tea", name: "羽衣甘蓝鲜萃茶", price: 25, description: "羽衣甘蓝+柠檬+蜂蜜", tags: ["≤100大卡", "高纤维", "轻体"] },
      { id: "cucumber-mint", name: "黄瓜薄荷茶", price: 20, description: "黄瓜+薄荷+绿茶", tags: ["≤80大卡", "轻体"] },
      { id: "grapefruit-oolong", name: "西柚乌龙茶", price: 23, description: "西柚+乌龙茶+零卡糖", tags: ["≤90大卡", "轻体"] },
      { id: "lemon-honey", name: "柠檬蜂蜜绿茶", price: 21, description: "柠檬+蜂蜜+绿茶", tags: ["≤85大卡", "轻体"] },
      { id: "pear-white", name: "雪梨白茶", price: 22, description: "雪梨+白茶+冰糖", tags: ["≤95大卡", "轻体"] }
    ],
    energy: [
      { id: "ginseng-oolong", name: "人参乌龙鲜奶", price: 32, description: "人参+乌龙茶+鲜奶", tags: ["提神", "补气"] },
      { id: "coffee-jasmine", name: "咖啡茉莉茶", price: 28, description: "低因咖啡+茉莉花茶", tags: ["提神", "低因可选"] },
      { id: "matcha-latte", name: "抹茶拿铁", price: 26, description: "日式抹茶+鲜奶", tags: ["提神", "低因"] },
      { id: "guayusa", name: "瓜拉纳能量茶", price: 30, description: "瓜拉纳+绿茶+柠檬", tags: ["提神", "天然"] },
      { id: "black-tea-milk", name: "英式红茶拿铁", price: 24, description: "英式红茶+鲜奶", tags: ["提神", "经典"] },
      { id: "yerba-mate", name: "马黛茶", price: 29, description: "马黛茶叶+柠檬", tags: ["提神", "天然"] }
    ],
    stomach: [
      { id: "millet-milk", name: "小米胚芽奶茶", price: 23, description: "小米+胚芽+鲜奶", tags: ["养胃", "温和"] },
      { id: "chenpi-puer", name: "陈皮普洱鲜乳", price: 27, description: "陈皮+普洱茶+鲜乳", tags: ["养胃", "温和"] },
      { id: "ginger-milk", name: "生姜奶茶", price: 22, description: "生姜+红茶+鲜奶", tags: ["暖胃", "温和"] },
      { id: "hawthorn-tea", name: "山楂消食茶", price: 21, description: "山楂+陈皮+冰糖", tags: ["消食", "温和"] },
      { id: "barley-tea", name: "大麦茶", price: 18, description: "大麦+炒制", tags: ["养胃", "温和"] },
      { id: "sweet-potato", name: "红薯奶茶", price: 24, description: "红薯泥+鲜奶+红茶", tags: ["养胃", "温和"] },
      { id: "lotus-seed", name: "莲子百合茶", price: 25, description: "莲子+百合+冰糖", tags: ["养胃", "温和"] }
    ]
  },
  culture: [
    { id: "seasonal-cup-24", name: "节气定制可降解杯（24款）", price: 15, description: "每款印对应节气插画与养生口诀", tags: ["环保", "限定"] },
    { id: "tea-bag-gift", name: "便携节气茶包礼盒（24包）", price: 128, description: "对应二十四节气，办公室、旅行场景适配", tags: ["礼盒", "便携"] },
    { id: "culture-gift-set", name: "民俗文创套装", price: 198, description: "节气书签+生肖杯垫+养生手账本", tags: ["礼盒", "文创"] },
    { id: "health-manual", name: "节气养生手册", price: 58, description: "含24节气饮食禁忌、穴位按摩图解、茶饮搭配建议", tags: ["书籍", "养生"] },
    { id: "bamboo-straw", name: "环保吸管套装", price: 38, description: "竹制吸管+清洁刷，印品牌LOGO，可重复使用", tags: ["环保", "实用"] },
    { id: "seasonal-blindbox", name: "节气盲盒（季度限量）", price: 88, description: "含随机茶饮券+文创单品+养生小料包", tags: ["限定", "惊喜"] },
    { id: "custom-tumbler", name: "定制保温杯（刻字服务）", price: 168, description: "适配送礼场景", tags: ["定制", "实用"] },
    { id: "folk-decoration", name: "民俗摆件", price: 128, description: "节气主题小雕塑、挂饰，门店陈列+零售两用", tags: ["装饰", "文创"] }
  ],
  combo: [
    { id: "breakfast-combo", name: "节气限定早餐套餐", price: 35, description: "茶饮+全麦枸杞三明治/杂粮桂花糕（7-9点供应）", tags: ["早餐", "通勤"] },
    { id: "fitness-combo", name: "健身专属套餐", price: 42, description: "低卡茶饮（≤80大卡）+高蛋白蛋白棒/无糖坚果（18-20点供应）", tags: ["健身", "低卡"] },
    { id: "family-combo", name: "亲子套餐", price: 58, description: "妈妈款低脂茶饮+宝宝款无糖果蔬茶+附赠儿童节气绘本", tags: ["亲子", "健康"] },
    { id: "corporate-combo", name: "企业定制套餐", price: 888, description: "批量配送装（保温包装）+企业LOGO定制杯，适配商务会议、团建场景", tags: ["企业", "定制"], isCustom: true }
  ]
};

const sugarOptions = ["全糖", "半糖", "少糖", "无糖"];
const iceOptions = ["正常冰", "少冰", "去冰"];

const order = [];
let currentCategory = "seasonal";

const menuContent = document.getElementById("menu-content");
const orderList = document.getElementById("order-list");
const totalPriceEl = document.getElementById("order-total-price");
const submitBtn = document.getElementById("submit-order");
const clearBtn = document.getElementById("clear-order");
const tabButtons = document.querySelectorAll(".tab-btn");

// 创建选择框
function createSelect(options, name) {
  const select = document.createElement("select");
  select.name = name;
  options.forEach(opt => {
    const option = document.createElement("option");
    option.value = opt;
    option.textContent = opt;
    select.appendChild(option);
  });
  return select;
}

// 渲染菜单
function renderMenu() {
  menuContent.innerHTML = "";
  
  if (currentCategory === "seasonal") {
    renderSeasonalMenu();
  } else if (currentCategory === "regular") {
    renderRegularMenu();
  } else if (currentCategory === "culture") {
    renderCultureMenu();
  } else if (currentCategory === "combo") {
    renderComboMenu();
  }
}

// 渲染节气限定菜单
function renderSeasonalMenu() {
  const grid = document.createElement("div");
  grid.className = "menu-grid";
  
  menuData.seasonal.forEach(item => {
    grid.appendChild(createMenuCard(item, true));
  });
  
  menuContent.appendChild(grid);
}

// 渲染常规低脂菜单
function renderRegularMenu() {
  const container = document.createElement("div");
  
  // 轻体系列
  const lightSection = createCategorySection("轻体系列（≤100大卡/杯）", menuData.regular.light);
  container.appendChild(lightSection);
  
  // 提神系列
  const energySection = createCategorySection("提神系列（适配加班、学习场景）", menuData.regular.energy);
  container.appendChild(energySection);
  
  // 养胃系列
  const stomachSection = createCategorySection("养胃系列（温和不刺激）", menuData.regular.stomach);
  container.appendChild(stomachSection);
  
  menuContent.appendChild(container);
}

// 创建分类区块
function createCategorySection(title, items) {
  const section = document.createElement("div");
  section.className = "category-section";
  
  const titleEl = document.createElement("h3");
  titleEl.className = "category-title";
  titleEl.textContent = title;
  section.appendChild(titleEl);
  
  const grid = document.createElement("div");
  grid.className = "menu-grid";
  
  items.forEach(item => {
    grid.appendChild(createMenuCard(item, true));
  });
  
  section.appendChild(grid);
  return section;
}

// 渲染文创周边菜单
function renderCultureMenu() {
  const grid = document.createElement("div");
  grid.className = "menu-grid";
  
  menuData.culture.forEach(item => {
    grid.appendChild(createMenuCard(item, false));
  });
  
  menuContent.appendChild(grid);
}

// 渲染增值组合菜单
function renderComboMenu() {
  const grid = document.createElement("div");
  grid.className = "menu-grid";
  
  menuData.combo.forEach(item => {
    grid.appendChild(createMenuCard(item, false));
  });
  
  menuContent.appendChild(grid);
}

// 创建菜单卡片
function createMenuCard(item, showOptions = true) {
  const card = document.createElement("div");
  card.className = "menu-card";

  const title = document.createElement("h3");
  title.innerHTML = `${item.name} <span class="price">¥${item.price}</span>`;
  card.appendChild(title);

  if (item.description) {
    const desc = document.createElement("div");
    desc.className = "description";
    desc.textContent = item.description;
    card.appendChild(desc);
  }

  if (item.tags && item.tags.length > 0) {
    const tagsContainer = document.createElement("div");
    tagsContainer.className = "tags";
    item.tags.forEach(tag => {
      const tagEl = document.createElement("span");
      tagEl.className = "tag";
      tagEl.textContent = tag;
      tagsContainer.appendChild(tagEl);
    });
    card.appendChild(tagsContainer);
  }

  if (showOptions && !item.isCustom) {
    const optionsWrap = document.createElement("div");
    optionsWrap.className = "options";

    const sugarLabel = document.createElement("label");
    sugarLabel.textContent = "甜度";
    const sugarSelect = createSelect(sugarOptions, "sugar");
    sugarLabel.appendChild(sugarSelect);

    const iceLabel = document.createElement("label");
    iceLabel.textContent = "冰量";
    const iceSelect = createSelect(iceOptions, "ice");
    iceLabel.appendChild(iceSelect);

    const qtyLabel = document.createElement("label");
    qtyLabel.textContent = "数量";
    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.value = "1";
    qtyInput.inputMode = "numeric";
    qtyLabel.appendChild(qtyInput);

    optionsWrap.append(sugarLabel, iceLabel, qtyLabel);
    card.appendChild(optionsWrap);

    const addBtn = document.createElement("button");
    addBtn.className = "btn primary";
    addBtn.textContent = "加入订单";
    addBtn.addEventListener("click", () => {
      const quantity = Math.max(1, parseInt(qtyInput.value || "1", 10));
      addToOrder(item, {
        sugar: sugarSelect.value,
        ice: iceSelect.value,
        quantity
      });
      qtyInput.value = "1";
    });
    card.appendChild(addBtn);
  } else {
    // 文创和套餐类，添加数量选择和加入订单按钮（不需要甜度冰量）
    const qtyWrap = document.createElement("div");
    qtyWrap.className = "options";
    qtyWrap.style.gridTemplateColumns = "1fr";

    const qtyLabel = document.createElement("label");
    qtyLabel.textContent = "数量";
    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.value = "1";
    qtyInput.inputMode = "numeric";
    qtyLabel.appendChild(qtyInput);
    qtyWrap.appendChild(qtyLabel);

    card.appendChild(qtyWrap);

    const addBtn = document.createElement("button");
    addBtn.className = "btn primary";
    addBtn.textContent = item.isCustom ? "联系定制" : "加入订单";
    addBtn.addEventListener("click", () => {
      if (item.isCustom) {
        alert("企业定制套餐请联系客服：400-XXX-XXXX");
        return;
      }
      const quantity = Math.max(1, parseInt(qtyInput.value || "1", 10));
      addToOrder(item, {
        sugar: "无",
        ice: "无",
        quantity
      });
      qtyInput.value = "1";
    });
    card.appendChild(addBtn);
  }

  return card;
}

// 添加到订单
function addToOrder(item, config) {
  const existing = order.find(
    o => o.id === item.id && o.sugar === config.sugar && o.ice === config.ice
  );

  if (existing) {
    existing.quantity += config.quantity;
  } else {
    order.push({ ...item, sugar: config.sugar, ice: config.ice, quantity: config.quantity });
  }

  renderOrder();
}

// 从订单移除
function removeFromOrder(index) {
  order.splice(index, 1);
  renderOrder();
}

// 更新数量
function updateQuantity(index, quantity) {
  const qty = Math.max(1, quantity);
  order[index].quantity = qty;
  renderOrder(false);
}

// 渲染订单
function renderOrder(showEmpty = true) {
  orderList.innerHTML = "";

  if (order.length === 0) {
    if (showEmpty) {
      const empty = document.createElement("div");
      empty.className = "order-empty";
      empty.textContent = "还没有添加任何商品哦~";
      orderList.appendChild(empty);
    }
    updateTotal();
    return;
  }

  order.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "order-row";

    const name = document.createElement("div");
    name.textContent = item.name;
    name.style.fontWeight = "600";

    const config = document.createElement("div");
    config.className = "order-config";
    if (item.sugar === "无" && item.ice === "无") {
      config.textContent = "无需配置";
    } else {
      config.textContent = `${item.sugar} ｜ ${item.ice}`;
    }

    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.value = item.quantity;
    qtyInput.inputMode = "numeric";
    qtyInput.style.width = "100%";
    qtyInput.style.padding = "6px";
    qtyInput.style.border = "2px solid rgba(124, 216, 125, 0.4)";
    qtyInput.style.borderRadius = "8px";
    qtyInput.addEventListener("change", e => {
      updateQuantity(idx, parseInt(e.target.value || "1", 10));
    });

    const subtotal = document.createElement("div");
    subtotal.textContent = `¥${item.price * item.quantity}`;
    subtotal.style.fontWeight = "600";
    subtotal.style.color = "var(--green-primary)";

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn ghost";
    removeBtn.textContent = "移除";
    removeBtn.style.padding = "6px 12px";
    removeBtn.style.fontSize = "12px";
    removeBtn.addEventListener("click", () => removeFromOrder(idx));

    row.append(name, config, qtyInput, subtotal, removeBtn);
    orderList.appendChild(row);
  });

  updateTotal();
}

// 更新总价
function updateTotal() {
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalPriceEl.textContent = `¥${total}`;
}

// 提交订单
function submitOrder() {
  if (order.length === 0) {
    alert("请先添加商品到订单哦！");
    return;
  }
  const details = order
    .map(item => {
      const config = item.sugar === "无" && item.ice === "无" ? "" : `（${item.sugar} / ${item.ice}）`;
      return `${item.name} x${item.quantity}${config}`;
    })
    .join("\n");
  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0);
  alert(`✅ 已提交订单：\n\n${details}\n\n💰 总价：¥${total}\n\n感谢您的订购！`);
}

// 清空订单
function clearOrder() {
  if (order.length === 0) return;
  if (confirm("确定要清空订单吗？")) {
    order.length = 0;
    renderOrder();
  }
}

// 绑定标签切换事件
function bindTabs() {
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      renderMenu();
    });
  });
}

// 绑定按钮事件
function bindActions() {
  submitBtn.addEventListener("click", submitOrder);
  clearBtn.addEventListener("click", clearOrder);
}

// 初始化
function init() {
  bindTabs();
  renderMenu();
  renderOrder();
  bindActions();
}

document.addEventListener("DOMContentLoaded", init);