"use strict";

const STORAGE_KEY = "sportss_data_v1";
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};

const foodRows = [
  ["تفاح","فواكه","فاكهة طازجة",52,"🍎","piece",180],["موز","فواكه","فاكهة طازجة",89,"🍌","piece",120],["برتقال","فواكه","فاكهة طازجة",47,"🍊","piece",180],["فراولة","فواكه","فاكهة طازجة",32,"🍓","gram",100],["عنب","فواكه","فاكهة طازجة",69,"🍇","gram",100],["بطيخ","فواكه","فاكهة طازجة",30,"🍉","slice",250],["تمر","فواكه","تمر طازج",282,"🌴","piece",20],["خوخ","فواكه","فاكهة طازجة",39,"🍑","piece",150],["كيوي","فواكه","فاكهة طازجة",61,"🥝","piece",75],["أناناس","فواكه","فاكهة طازجة",50,"🍍","slice",150],["مانجو","فواكه","فاكهة طازجة",60,"🥭","piece",200],["رمان","فواكه","فاكهة طازجة",83,"🍎","piece",200],
  ["خيار","خضروات","خضار طازج",15,"🥒","gram",100],["طماطم","خضروات","خضار طازج",18,"🍅","piece",150],["جزر","خضروات","خضار طازج",41,"🥕","piece",60],["بطاطس","خضروات","مسلوقة",87,"🥔","piece",150],["بروكلي","خضروات","مطبوخ",35,"🥦","cup",100],["خس","خضروات","خضار طازج",15,"🥬","gram",100],["فلفل رومي","خضروات","خضار طازج",31,"🫑","piece",120],["سبانخ","خضروات","خضار طازج",23,"🥬","cup",30],["ذرة","خضروات","مسوقة",96,"🌽","cup",130],["كوسا","خضروات","مطبوخة",20,"🥒","gram",100],["باذنجان","خضروات","مشوي",35,"🍆","slice",100],["قرنبيط","خضروات","مطبوخ",25,"🥦","cup",100],
  ["صدر دجاج مشوي","لحوم ودواجن","دجاج مشوي بدون جلد",165,"🍗","gram",100],["دجاج مقلّی","لحوم ودواجن","دجاج مقلي",246,"🍗","gram",100],["لحم غنم","لحوم ودواجن","لحم مطبوخ",294,"🥩","gram",100],["لحم بقري قليل الدهن","لحوم ودواجن","لحم مطبوخ",250,"🥩","gram",100],["كفتة مشوية","لحوم ودواجن","لحم مشوي",265,"🍢","piece",70],["سجق","لحوم ودواجن","مطبوخ",301,"🌭","piece",50],
  ["بيض مسلوق","بيض ومشتقاته","بيض مسلوق",155,"🥚","piece",50],["بيض مقلي","بيض ومشتقاته","بيض بكمية زيت معتدلة",196,"🍳","piece",50],["بياض بيض","بيض ومشتقاته","بياض مسلوق",52,"🥚","piece",33],["أومليت جبن","بيض ومشتقاته","بيض وجبن",210,"🍳","serving",180],
  ["تونة بالماء","أسماك ومأكولات بحرية","تونة محفوظة بالماء",116,"🐟","can",100],["سمك سلمون مشوي","أسماك ومأكولات بحرية","سمك مطبوخ",208,"🐟","piece",150],["سمك دنيس مشوي","أسماك ومأكولات بحرية","سمك مطبوخ",168,"🐟","piece",150],["روبيان مشوي","أسماك ومأكولات بحرية","روبيان مطبوخ",99,"🦐","gram",100],
  ["عدس مطبوخ","بقوليات ومكسرات","عدس مطبوخ",116,"🫘","cup",200],["حمص مطبوخ","بقوليات ومكسرات","حمص مطبوخ",164,"🫘","cup",150],["فاصوليا بيضاء","بقوليات ومكسرات","فاصوليا مطبوخة",127,"🫘","cup",150],["فول مدمس","بقوليات ومكسرات","فول مطبوخ",135,"🫘","bowl",200],["لوز","بقوليات ومكسرات","لوز غير مملح",579,"🥜","gram",100],["جوز","بقوليات ومكسرات","جوز نيء",654,"🥜","piece",7],["فستق","بقوليات ومكسرات","فستق غير مملح",562,"🥜","gram",100],["فول سوداني","بقوليات ومكسرات","فول سوداني محمص",567,"🥜","gram",100],
  ["أرز أبيض مطبوخ","حبوب ونشويات","أرز مطبوخ",130,"🍚","cup",150],["أرز بني مطبوخ","حبوب ونشويات","أرز مطبوخ",123,"🍚","cup",150],["معكرونة مطبوخة","حبوب ونشويات","معكرونة مسلوقة",158,"🍝","cup",140],["شوفان مطبوخ","حبوب ونشويات","شوفان بالحليب الخفيف",71,"🥣","bowl",250],["برغل مطبوخ","حبوب ونشويات","برغل مطبوخ",83,"🌾","cup",150],["كسكس مطبوخ","حبوب ونشويات","كسكس مطبوخ",112,"🌾","cup",150],["بطاطا حلوة","حبوب ونشويات","بطاطا مشوية",90,"🍠","piece",130],
  ["خبز أبيض","مخبوزات","خبز أبيض",265,"🍞","slice",30],["خبز قمح كامل","مخبوزات","خبز كامل الحبوب",247,"🍞","slice",30],["خبز عربي","مخبوزات","قرص خبز عربي",275,"🫓","piece",60],["خبز توست","مخبوزات","شريحة توست",260,"🍞","slice",25],["خبز شباتي","مخبوزات","خبز مسطح",300,"🫓","piece",80],["كروسان","مخبوزات","مخبوز بالزبدة",406,"🥐","piece",57],["فطيرة جبن","مخبوزات","فطيرة جبن مخبوزة",305,"🥧","piece",100],["قرص فلافل","مخبوزات","فلافل مقلية",333,"🧆","piece",30],["فطيرة سبانخ","مخبوزات","فطيرة مخبوزة",260,"🥧","piece",100],
  ["حليب قليل الدسم","ألبان ومنتجاتها","حليب منخفض الدسم",46,"🥛","cup",240],["زبادي طبيعي","ألبان ومنتجاتها","زبادي طبيعي",61,"🥣","cup",200],["لبن زبادي يوناني","ألبان ومنتجاتها","زبادي يوناني",59,"🥛","cup",170],["جبن أبيض","ألبان ومنتجاتها","جبن قليل الدسم",156,"🧀","slice",30],["جبن شيدر","ألبان ومنتجاتها","جبنة شيدر",403,"🧀","slice",25],["جبنة مثلثات","ألبان ومنتجاتها","جبنة مطروقة",230,"🧀","piece",16],["كريمة طبخ","ألبان ومنتجاتها","كريمة خفيفة",150,"🥛","gram",100],
  ["زبدة فول سوداني","أخرى ومقبلات","زبدة مع الفول السوداني",588,"🥜","spoon",20],["عسل","أخرى ومقبلات","عسل طبيعي",304,"🍯","spoon",21],["طحينة","أخرى ومقبلات","طحينة سمسم",595,"🥣","spoon",20],["شوكولاتة داكنة","حلويات ومقبلات","شوكولاتة داكنة",598,"🍫","piece",10],["تمر محشي لوز","حلويات ومقبلات","تمر ولوز",290,"🌴","piece",25],["كنافة جبن","حلويات ومقبلات","حلوى شرقية",350,"🍰","piece",150],
  ["بيتزا مارغريتا","وجبات سريعة","شريحة بيتزا",285,"🍕","slice",120],["برجر لحم","وجبات سريعة","برجر لحم مع خبز",295,"🍔","piece",200],["دجاج مقلي أصابع","وجبات سريعة","قطع دجاج مقلية",320,"🍗","piece",40],["بطاطس مقلية","وجبات سريعة","بطاطس مقلية",312,"🍟","bowl",150],["ساندويتش شاورما دجاج","وجبات سريعة","شاورما دجاج",280,"🌯","piece",180],["سوشي سلمون","وجبات سريعة","لفائف سمك",120,"🍣","piece",35],["نودلز مقلية","وجبات سريعة","نودلز وخضار",260,"🍜","bowl",250],
  ["كبسة دجاج","أكلات ووجبات عربية","وجبة أرز ودجاج",220,"🍛","plate",350],["منسف لحم","أكلات ووجبات عربية","أرز ولحم وزبادي",260,"🍲","plate",400],["مندي دجاج","أكلات ووجبات عربية","وجبة أرز ودجاج",235,"🍛","plate",350],["كباب مشوي","أكلات ووجبات عربية","لحم مشوي",250,"🍢","piece",70],["ملوخية بالدجاج","أكلات ووجبات عربية","ملوخية ودجاج",145,"🍲","bowl",300],["حمص بالطحينة","أكلات ووجبات عربية","حمص وطحينة",180,"🧆","bowl",200],["فتة حمص","أكلات ووجبات عربية","حمص وخبز وزبادي",210,"🥣","bowl",300],["تبولة","أكلات ووجبات عربية","سلطة بقدونس وبرغل",130,"🥗","bowl",150],["سلطة خضراء","أكلات ووجبات عربية","خضار طازجة",35,"🥗","bowl",200],["فول بالزيت","أكلات ووجبات عربية","فول وزيت زيتون",170,"🫘","bowl",200]
].map((f,i)=>({id:i+1,name:f[0],category:f[1],description:f[2],calories:f[3],emoji:f[4],unit:f[5],unitGrams:f[6]}));
const foods=foodRows;

const state = loadState();
let selectedFoodId = null;
let selectedMeal = "breakfast";
let selectedCategory = "الكل";
const unitLabels = {gram:"غرام",piece:"حبة",slice:"شريحة",cup:"كوب",bowl:"طبق/وعاء",plate:"صحن",can:"علبة",spoon:"ملعقة",serving:"حصة"};

function loadState() {
  const defaults = {
    profile: {name:"",age:"",height:"",weight:"",gender:"male",activity:"moderate",goal:"maintain",calorieGoal:2000},
    goals: {exercise:30,water:2500},
    days:{}
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return {
      ...defaults,
      ...saved,
      profile:{...defaults.profile,...(saved.profile||{})},
      goals:{...defaults.goals,...(saved.goals||{})},
      days:saved.days&&typeof saved.days==="object" ? saved.days : {}
    };
  } catch { return defaults; }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function getDay() {
  if (!state.days[todayKey()]) {
    state.days[todayKey()] = {meals:{breakfast:[],lunch:[],dinner:[],snacks:[]}, exercises:[], water:0};
  }
  return state.days[todayKey()];
}

function caloriesForDay(day) {
  return Object.values(day.meals).flat().reduce((sum,item)=>sum + item.calories,0);
}
function exerciseMinutes(day) {
  return day.exercises.reduce((sum,item)=>sum + item.minutes,0);
}
function formatNumber(n) { return Math.round(n).toLocaleString("ar-EG"); }
function mealName(key) { return {breakfast:"الإفطار",lunch:"الغداء",dinner:"العشاء",snacks:"الوجبات الخفيفة"}[key] || key; }
function safePositive(value, min=1, max=100000) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
}
function formatAmount(item) {
  if(item.unit && item.unit!=="gram") return `${formatNumber(item.amount)} ${unitLabels[item.unit]||"حصة"} • ${formatNumber(item.grams)} غرام`;
  return `${formatNumber(item.amount||item.grams)} غرام`;
}

function renderDashboard() {
  const day = getDay();
  const eaten = caloriesForDay(day);
  const goal = state.profile.calorieGoal || 2000;
  const remaining = Math.max(0, goal-eaten);
  const exercise = exerciseMinutes(day);
  const exerciseGoal = state.goals.exercise;
  const water = day.water;
  const waterGoal = state.goals.water;
  const name = state.profile.name || "يا بطل";
  const pct = goal ? Math.min(100,eaten/goal*100) : 0;
  document.getElementById("dashboard").innerHTML = `
    <div class="page-head"><div><h1>ملخص اليوم</h1><p>تابع تقدمك الصحي والنشاط اليومي</p></div><div class="date-label">${arabicDate()}</div></div>
    <div class="grid dashboard-grid">
      <article class="card welcome-card">
        <div><h2>مرحبًا، ${escapeHtml(name)} 👋</h2><p>استمر في العناية بنفسك، كل خطوة صغيرة تصنع فرقًا.</p></div>
        <div class="quick-actions">
          <button class="primary-button" onclick="openView('nutrition')">+ إضافة وجبة</button>
          <button class="secondary-button" onclick="openView('exercise')">تسجيل تمرين</button>
        </div>
      </article>
      <article class="card card-pad calorie-card">
        <div class="progress-ring" style="--value:${pct*3.6}deg">
          <div class="ring-center"><strong>${formatNumber(remaining)}</strong><span>سعرة متبقية</span></div>
        </div>
        <div class="calorie-stats">
          <div class="stat-row"><span>المستهلكة</span><strong>${formatNumber(eaten)}</strong></div>
          <div class="stat-row"><span>الهدف اليومي</span><strong>${formatNumber(goal)}</strong></div>
          <div class="stat-row"><span>التقدم</span><strong>${Math.round(pct)}%</strong></div>
        </div>
      </article>
      ${metricCard("🏃","النشاط الرياضي",exercise,exerciseGoal,"دقيقة")}
      ${metricCard("💧","شرب الماء",water,waterGoal,"مل")}
    </div>`;
  saveState();
}
function metricCard(icon,title,value,goal,unit) {
  const pct = goal ? Math.min(100,value/goal*100) : 0;
  return `<article class="card card-pad metric-card"><div class="metric-head"><div><span class="muted">${title}</span></div><div class="metric-icon">${icon}</div></div><div class="metric-value">${formatNumber(value)} <small>/ ${formatNumber(goal)} ${unit}</small></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></article>`;
}

function renderNutrition() {
  document.getElementById("nutrition").innerHTML = `
    <div class="page-head"><div><h1>التغذية والسعرات</h1><p>سجّل وجباتك واحسب السعرات بدقة</p></div><div class="date-label">${arabicDate()}</div></div>
    <div class="meal-tabs">${["breakfast","lunch","dinner","snacks"].map(k=>`<button class="meal-tab ${k===selectedMeal?"active":""}" onclick="selectMeal('${k}')">${mealName(k)}</button>`).join("")}</div>
    <div class="grid nutrition-layout">
      <article class="card card-pad">
        <h3 class="card-title">إضافة طعام</h3>
        <div class="category-tabs" id="categoryTabs"></div>
        <div class="section-toolbar">
          <div class="field search-field"><label>ابحث عن الطعام</label><input id="foodSearch" type="search" placeholder="مثال: تفاح، دجاج، أرز..." oninput="filterFoods()"></div>
          <div class="field amount-field"><label id="amountLabel">الكمية بالجرام</label><input id="foodAmount" type="number" min="1" max="10000" value="100" inputmode="numeric"></div>
        </div>
        <div class="food-list" id="foodList"></div>
        <button class="primary-button" style="width:100%;margin-top:12px" onclick="addFood()">إضافة إلى ${mealName(selectedMeal)}</button>
      </article>
      <article class="card card-pad">
        <h3 class="card-title">وجبات اليوم</h3>
        <div id="mealDetails"></div>
      </article>
    </div>`;
    renderCategoryTabs();
  filterFoods();
  renderMealDetails();
}
function renderCategoryTabs() {
    const el=document.getElementById("categoryTabs"); if(!el)return;
    const categories=["الكل","فواكه","خضروات","لحوم ودواجن","بيض ومشتقاته","أسماك ومأكولات بحرية","بقوليات ومكسرات","حبوب ونشويات","مخبوزات","ألبان ومنتجاتها","وجبات سريعة","أكلات ووجبات عربية","حلويات ومقبلات","أخرى ومقبلات"];
    el.innerHTML=categories.map(c=>`<button class="category-chip ${selectedCategory===c?"active":""}" onclick="selectCategory('${c}')">${c}</button>`).join("");
}
function selectCategory(category){selectedCategory=category;renderCategoryTabs();filterFoods();}
function filterFoods() {
  const q=(document.getElementById("foodSearch")?.value||"").trim().toLowerCase();
  const list=document.getElementById("foodList");
  if(!list)return;
    const results=foods.filter(f=>(selectedCategory==="الكل"||f.category===selectedCategory)&&(f.name.includes(q)||f.category.includes(q))).slice(0,80);
  list.innerHTML=results.length?results.map(f=>`
      <button class="food-item ${selectedFoodId===f.id?"selected":""}" onclick="selectFood(${f.id})" type="button">
        <span class="food-thumb">${f.emoji}</span>
        <div class="food-info"><strong>${f.name}</strong><span>${f.category} • ${f.description}</span></div>
        <b>${formatNumber(f.calories)} سعرة/100غ</b>
    </button>`).join(""):`<div class="empty-state">لا توجد نتائج مطابقة</div>`;
}
function selectFood(id){
    selectedFoodId=id;
    const food=foods.find(f=>f.id===id);
    const amountInput=document.getElementById("foodAmount");
    const amountLabel=document.getElementById("amountLabel");
    if(amountInput && food){
      amountInput.value=food.unit==="gram"?100:1;
      amountInput.max=food.unit==="gram"?10000:100;
      amountLabel.textContent=`الكمية بـ${unitLabels[food.unit]||"الجرام"}`;
    }
    filterFoods();
}
function selectMeal(meal){ selectedMeal=meal; renderNutrition(); }
function addFood() {
  if(!selectedFoodId){showToast("اختر الطعام أولاً");return;}
  const amountInput=document.getElementById("foodAmount");
  const amount=safePositive(amountInput?.value,1,10000);
  if(Number(amountInput?.value)<1){showToast("أدخل كمية أكبر من صفر");return;}
  const food=foods.find(f=>f.id===selectedFoodId);
  const grams=food.unit==="gram"?amount:amount*food.unitGrams;
  const calories=Math.round(food.calories*grams/100);
  getDay().meals[selectedMeal].push({foodId:food.id,name:food.name,emoji:food.emoji,amount,unit:food.unit,unitGrams:food.unitGrams,grams,calories});
  saveState();
  amountInput.value=food.unit==="gram"?100:1;
  renderMealDetails();
  renderDashboard();
  showToast(`تمت إضافة ${food.name} — ${calories} سعرة`);
}
function renderMealDetails() {
  const el=document.getElementById("mealDetails"); if(!el)return;
  const day=getDay();
  let html="";
  ["breakfast","lunch","dinner","snacks"].forEach(key=>{
    const items=day.meals[key];
    const total=items.reduce((s,x)=>s+x.calories,0);
    html+=`<h4 style="margin:14px 0 7px">${mealName(key)} <span class="muted" style="font-size:12px">(${formatNumber(total)} سعرة)</span></h4><div class="meal-list">`;
    html+=items.length?items.map((item,index)=>`
      <div class="meal-row">
        <div class="meal-emoji">${item.emoji}</div>
        <div><strong>${item.name}</strong><small>${formatAmount(item)}</small></div>
        <div class="calorie-badge">${formatNumber(item.calories)} سعرة</div>
        <div class="row-actions">
          <button class="small-button" title="تعديل الكمية" onclick="editFood('${key}',${index})">✎</button>
          <button class="small-button" title="حذف" onclick="deleteFood('${key}',${index})">×</button>
        </div>
      </div>`).join(""):`<div class="empty-state" style="padding:12px">لم تتم إضافة أي طعام</div>`;
    html+="</div>";
  });
  el.innerHTML=html;
}
function editFood(meal,index) {
  const item=getDay().meals[meal][index];
  const food=foods.find(f=>f.id===item.foodId);
  const unit=unitLabels[item.unit||"gram"]||"الجرام";
  const value=prompt(`أدخل الكمية الجديدة بـ${unit}:`,item.amount);
  if(value===null)return;
  const amount=safePositive(value,1,10000);
  if(amount<1 || Number(value)<1){showToast("الكمية غير صحيحة");return;}
  item.amount=amount;
  item.grams=(item.unit||"gram")==="gram"?amount:amount*(item.unitGrams||food.unitGrams);
  item.calories=Math.round(food.calories*item.grams/100);
  saveState();renderMealDetails();renderDashboard();showToast("تم تحديث الكمية");
}
function deleteFood(meal,index) {
  getDay().meals[meal].splice(index,1);
  saveState();renderMealDetails();renderDashboard();showToast("تم حذف الطعام");
}

function renderExercise() {
  const day=getDay(), total=exerciseMinutes(day), goal=state.goals.exercise, remaining=Math.max(0,goal-total), pct=goal?Math.min(100,total/goal*100):0;
  document.getElementById("exercise").innerHTML=`
    <div class="page-head"><div><h1>الرياضة والنشاط البدني</h1><p>سجّل تمارينك واتبع هدفك اليومي</p></div><div class="date-label">${arabicDate()}</div></div>
    <div class="grid exercise-layout">
      <article class="card card-pad">
        <h3 class="card-title">هدف النشاط اليومي</h3>
        <div class="goal-options" id="goalOptions">
          ${[15,30,45,60].map(v=>`<button class="goal-chip ${goal===v?"active":""}" onclick="setExerciseGoal(${v})">${v} دقيقة</button>`).join("")}
        </div>
        <div class="field" style="margin-top:12px"><label>هدف مخصص بالدقيقة</label><input id="customExerciseGoal" type="number" min="1" max="1440" value="${goal}" onchange="setCustomExerciseGoal(this.value)"></div>
        <hr style="border:0;border-top:1px solid var(--line);margin:20px 0">
        <h3 class="card-title">تسجيل تمرين</h3>
        <div class="exercise-form">
          <div class="field"><label>نوع التمرين</label><select id="exerciseType"><option>المشي</option><option>الجري</option><option>ركوب الدراجة</option><option>السباحة</option><option>تمارين الضغط</option><option>تمارين البطن</option><option>رفع الأثقال</option><option>القفز بالحبل</option><option>تمارين الإطالة</option><option>تمرين آخر</option></select></div>
          <div class="field"><label>المدة بالدقيقة</label><input id="exerciseMinutes" type="number" min="1" max="1440" value="30"></div>
          <button class="primary-button" onclick="addExercise()">تسجيل</button>
        </div>
      </article>
      <article class="card card-pad">
        <h3 class="card-title">التقدم اليومي</h3>
        <div class="exercise-summary">
          <div class="summary-box"><span>المدة المنفذة</span><strong>${formatNumber(total)} دقيقة</strong></div>
          <div class="summary-box"><span>الهدف اليومي</span><strong>${formatNumber(goal)} دقيقة</strong></div>
          <div class="summary-box"><span>المتبقي</span><strong>${formatNumber(remaining)} دقيقة</strong></div>
        </div>
        <div class="progress-track" style="height:10px"><div class="progress-fill" style="width:${pct}%"></div></div>
        <p class="muted" style="text-align:center;margin:8px 0 18px">${Math.round(pct)}% من هدف اليوم</p>
        <h3 class="card-title">سجل التمارين</h3>
        <div id="exerciseList"></div>
      </article>
    </div>`;
  renderExerciseList();
}
function setExerciseGoal(v){state.goals.exercise=safePositive(v,1,1440);saveState();renderExercise();renderDashboard();showToast("تم تحديث هدف النشاط");}
function setCustomExerciseGoal(v){setExerciseGoal(v);}
function addExercise(){
  const type=document.getElementById("exerciseType").value;
  const input=document.getElementById("exerciseMinutes");
  const minutes=safePositive(input.value,1,1440);
  if(Number(input.value)<1){showToast("المدة غير صحيحة");return;}
  getDay().exercises.push({type,minutes,time:new Date().toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"})});
  saveState();renderExercise();renderDashboard();showToast(`تم تسجيل ${minutes} دقيقة`);
}
function renderExerciseList(){
  const el=document.getElementById("exerciseList"); if(!el)return;
  const items=getDay().exercises;
  el.innerHTML=items.length?[...items].reverse().map((item,reverseIndex)=>{
    const originalIndex=items.length-1-reverseIndex;
    return `<div class="meal-row"><div class="meal-emoji">🏃</div><div><strong>${escapeHtml(item.type)}</strong><small>${item.time}</small></div><div class="calorie-badge">${item.minutes} دقيقة</div><div class="row-actions"><button class="small-button" onclick="deleteExercise(${originalIndex})" title="حذف">×</button></div></div>`;
  }).join(""):`<div class="empty-state">لم تسجل تمارين بعد</div>`;
}
function deleteExercise(i){getDay().exercises.splice(i,1);saveState();renderExercise();renderDashboard();showToast("تم حذف التمرين");}

function renderWater(){
  const day=getDay(), consumed=day.water, goal=state.goals.water, remaining=Math.max(0,goal-consumed), pct=goal?Math.min(100,consumed/goal*100):0;
  document.getElementById("water").innerHTML=`
    <div class="page-head"><div><h1>شرب الماء</h1><p>حافظ على ترطيب جسمك طوال اليوم</p></div><div class="date-label">${arabicDate()}</div></div>
    <article class="card card-pad water-hero">
      <div class="water-info">
        <span class="muted">الكمية المستهلكة اليوم</span>
        <h2><span>${formatNumber(consumed)}</span> مل</h2>
        <p class="water-goal">الهدف: ${formatNumber(goal)} مل • المتبقي: ${formatNumber(remaining)} مل</p>
        <div class="water-actions">
          <button class="primary-button" onclick="addWater(250)">+ 250 مل</button>
          <button class="secondary-button" onclick="addWater(500)">+ 500 مل</button>
        </div>
        <div class="field" style="margin-top:12px;max-width:260px"><label>كمية مخصصة بالملليلتر</label><div style="display:flex;gap:7px"><input id="customWater" type="number" min="1" max="10000" value="300" style="flex:1"><button class="primary-button" onclick="addCustomWater()">إضافة</button></div></div>
        <div class="field" style="margin-top:12px;max-width:260px"><label>تعديل هدف الماء اليومي</label><input type="number" min="1" max="100000" value="${goal}" onchange="setWaterGoal(this.value)"></div>
      </div>
      <div class="water-visual"><div class="cup"><div class="water-fill" style="height:${pct}%"></div><div class="cup-label">${Math.round(pct)}%</div></div></div>
    </article>`;
}
function addWater(amount){getDay().water+=safePositive(amount,1,10000);saveState();renderWater();renderDashboard();showToast("تمت إضافة الماء");}
function addCustomWater(){const input=document.getElementById("customWater");const amount=safePositive(input.value,1,10000);if(Number(input.value)<1){showToast("الكمية غير صحيحة");return;}addWater(amount);}
function setWaterGoal(v){const goal=safePositive(v,1,100000);state.goals.water=goal;saveState();renderWater();renderDashboard();showToast("تم تحديث هدف الماء");}

function renderHistory(){
  const keys=Object.keys(state.days).sort((a,b)=>b.localeCompare(a));
  document.getElementById("history").innerHTML=`
    <div class="page-head"><div><h1>السجل اليومي</h1><p>راجع تقدمك في الأيام السابقة</p></div></div>
    <div class="grid history-grid">
      <article class="card card-pad"><h3 class="card-title">الأيام المسجلة</h3><div class="history-list" id="historyList"></div></article>
      <article class="card card-pad"><h3 class="card-title">تفاصيل اليوم</h3><div class="history-detail" id="historyDetail"></div></article>
    </div>`;
  renderHistoryList(keys);
  if(keys.length) showHistoryDay(keys[0]);
  else document.getElementById("historyDetail").innerHTML='<div class="empty-state">لا توجد بيانات مسجلة بعد</div>';
}
function renderHistoryList(keys){
  const el=document.getElementById("historyList");
  el.innerHTML=keys.length?keys.map((key,i)=>`
    <button class="history-day ${i===0?"active":""}" data-key="${key}" onclick="showHistoryDay('${key}',this)">
      <strong>${formatHistoryDate(key)}</strong><span>${formatNumber(caloriesForDay(state.days[key]))} سعرة مستهلكة</span>
    </button>`).join(""):'<div class="empty-state">لا توجد أيام مسجلة</div>';
}
function showHistoryDay(key,button){
  document.querySelectorAll(".history-day").forEach(x=>x.classList.remove("active"));
  if(button)button.classList.add("active");
  const day=state.days[key]; if(!day)return;
  const eaten=caloriesForDay(day), exercise=exerciseMinutes(day), caloriePct=state.profile.calorieGoal?Math.min(100,eaten/state.profile.calorieGoal*100):0, exercisePct=state.goals.exercise?Math.min(100,exercise/state.goals.exercise*100):0, waterPct=state.goals.water?Math.min(100,day.water/state.goals.water*100):0;
  document.getElementById("historyDetail").innerHTML=`
    <div class="history-metrics">
      <div class="summary-box"><span>السعرات المستهلكة</span><strong>${formatNumber(eaten)} / ${formatNumber(state.profile.calorieGoal)}</strong><small>${Math.round(caloriePct)}%</small></div>
      <div class="summary-box"><span>النشاط البدني</span><strong>${formatNumber(exercise)} / ${formatNumber(state.goals.exercise)} دقيقة</strong><small>${Math.round(exercisePct)}%</small></div>
      <div class="summary-box"><span>الماء</span><strong>${formatNumber(day.water)} / ${formatNumber(state.goals.water)} مل</strong><small>${Math.round(waterPct)}%</small></div>
    </div>
    <div class="history-section"><h4>الوجبات</h4>${["breakfast","lunch","dinner","snacks"].map(k=>{
      const items=day.meals[k]; return items.length?`<p><b>${mealName(k)}:</b> ${items.map(x=>`${x.name} (${formatAmount(x)})`).join("، ")}</p>`:"";
    }).join("")||'<p>لا توجد وجبات مسجلة</p>'}</div>
    <div class="history-section"><h4>التمارين</h4>${day.exercises.length?day.exercises.map(x=>`<p>${escapeHtml(x.type)} — ${x.minutes} دقيقة</p>`).join(""):'<p>لا توجد تمارين مسجلة</p>'}</div>`;
}

function renderProfile(){
  const p=state.profile;
  document.getElementById("profile").innerHTML=`
    <div class="page-head"><div><h1>الملف الشخصي والإعدادات</h1><p>خصص التطبيق وفقًا لبياناتك وأهدافك</p></div></div>
    <div class="grid profile-layout">
      <article class="card card-pad">
        <h3 class="card-title">بياناتك الصحية</h3>
        <form class="profile-form" id="profileForm" onsubmit="saveProfile(event)">
          <div class="field full"><label>الاسم</label><input name="name" value="${escapeAttribute(p.name)}" maxlength="40" placeholder="اكتب اسمك"></div>
          <div class="field"><label>العمر بالسنة</label><input name="age" type="number" min="10" max="120" value="${p.age}" required></div>
          <div class="field"><label>الجنس</label><select name="gender"><option value="male" ${p.gender==="male"?"selected":""}>ذكر</option><option value="female" ${p.gender==="female"?"selected":""}>أنثى</option></select></div>
          <div class="field"><label>الطول بالسنتيمتر</label><input name="height" type="number" min="100" max="250" value="${p.height}" required></div>
          <div class="field"><label>الوزن بالكيلوغرام</label><input name="weight" type="number" min="25" max="300" step="0.1" value="${p.weight}" required></div>
          <div class="field"><label>مستوى النشاط</label><select name="activity"><option value="low" ${p.activity==="low"?"selected":""}>قليل النشاط</option><option value="moderate" ${p.activity==="moderate"?"selected":""}>نشاط معتدل</option><option value="high" ${p.activity==="high"?"selected":""}>نشاط مرتفع</option></select></div>
          <div class="field"><label>الهدف الصحي</label><select name="goal"><option value="lose" ${p.goal==="lose"?"selected":""}>خسارة الوزن</option><option value="maintain" ${p.goal==="maintain"?"selected":""}>المحافظة على الوزن</option><option value="gain" ${p.goal==="gain"?"selected":""}>زيادة الوزن</option></select></div>
          <div class="field full"><label>هدف السعرات اليومي يدويًا</label><input name="calorieGoal" type="number" min="500" max="10000" value="${p.calorieGoal}" required></div>
          <button class="primary-button full" type="submit">حفظ البيانات</button>
        </form>
      </article>
      <article class="card card-pad">
        <h3 class="card-title">تقدير الاحتياج اليومي</h3>
        <div id="calorieEstimate">${estimateMarkup()}</div>
      </article>
    </div>`;
}
function saveProfile(event){
  event.preventDefault();
  const form=new FormData(event.target);
  const age=safePositive(form.get("age"),10,120), height=safePositive(form.get("height"),100,250), weight=safePositive(form.get("weight"),25,300);
  state.profile={name:String(form.get("name")).trim(),age,height,weight,gender:String(form.get("gender")),activity:String(form.get("activity")),goal:String(form.get("goal")),calorieGoal:safePositive(form.get("calorieGoal"),500,10000)};
  saveState();renderProfile();renderDashboard();updateHeaderAvatar();showToast("تم حفظ بياناتك");
}
function estimateMarkup(){
  const p=state.profile;
  if(!p.age||!p.height||!p.weight)return '<div class="estimate"><strong>أدخل بياناتك للتقدير</strong><p>التقدير ليس تشخيصًا أو توصية طبية.</p></div>';
  const base=p.gender==="male"?10*p.weight+6.25*p.height-5*p.age+5:10*p.weight+6.25*p.height-5*p.age-161;
  const factor={low:1.2,moderate:1.55,high:1.725}[p.activity]||1.55;
  let estimate=Math.round(base*factor);
  if(p.goal==="lose")estimate-=300;if(p.goal==="gain")estimate+=300;
  return `<div class="estimate"><strong>حوالي ${formatNumber(estimate)} سعرة/يوم</strong><p>هذا تقدير مبدئي للاحتياج اليومي بناءً على بياناتك. ليس تشخيصًا أو توصية طبية بديلة.</p><button class="secondary-button" style="margin-top:12px" onclick="applyEstimate(${estimate})">استخدام هذا التقدير كهدف</button></div>`;
}
function applyEstimate(v){state.profile.calorieGoal=safePositive(v,500,10000);saveState();renderProfile();renderDashboard();showToast("تم اعتماد تقدير السعرات");}

function arabicDate(){
  return new Intl.DateTimeFormat("ar-EG",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date());
}
function formatHistoryDate(key){
  const [y,m,d]=key.split("-").map(Number);
  return new Intl.DateTimeFormat("ar-EG",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date(y,m-1,d));
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));}
function escapeAttribute(v){return escapeHtml(v).replace(/`/g,"&#096;");}
function showToast(text){const el=document.getElementById("toast");el.textContent=text;el.classList.add("show");clearTimeout(el._timer);el._timer=setTimeout(()=>el.classList.remove("show"),2200);}
function openView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(v=>v.classList.toggle("active",v.dataset.view===name));
  document.getElementById(name)?.classList.add("active");
  const render={dashboard:renderDashboard,nutrition:renderNutrition,exercise:renderExercise,water:renderWater,history:renderHistory,profile:renderProfile};
  render[name]?.();
  closeMenu();
  window.scrollTo({top:0,behavior:"smooth"});
}
function closeMenu(){document.getElementById("sidebar").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
function updateHeaderAvatar(){const name=state.profile.name.trim();document.getElementById("headerAvatar").textContent=name?name[0]: "م";}

document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>openView(button.dataset.view)));
document.getElementById("menuButton").addEventListener("click",()=>{document.getElementById("sidebar").classList.toggle("open");document.getElementById("overlay").classList.toggle("show");});
document.getElementById("overlay").addEventListener("click",closeMenu);
document.getElementById("todayButton").addEventListener("click",()=>openView("dashboard"));

getDay();
saveState();
renderDashboard();
renderNutrition();
renderExercise();
renderWater();
renderHistory();
renderProfile();
updateHeaderAvatar();
