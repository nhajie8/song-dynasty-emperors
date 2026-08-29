<template>
  <div class="container">
    <!-- 顶部导航栏 -->
    <div class="top-nav">
      <div class="nav-left">大宋帝王资料库</div>
      <div class="nav-right">
        <router-link to="/" class="nav-item" :class="{active: $route.path === '/'}">首页</router-link>
        <span class="nav-item" @click="activeTab='北宋'">北宋</span>
        <span class="nav-item" @click="activeTab='南宋'">南宋</span>
        <router-link to="/background" class="nav-item">时代背景</router-link>
      </div>
    </div>

    <!-- Banner大图区 -->
    <div class="banner">
      <div class="banner-text">
        <h1>大宋历代帝王录</h1>
        <p>公元960‑1279｜北宋 · 南宋完整帝王资料库</p>
      </div>
    </div>

    <!-- 四大功能入口卡片 -->
    <div class="entry-wrap">
      <!-- 帝王总览：切换全部 -->
      <div class="entry-card" @click="activeTab='全部';searchKeyword=''">
        <div class="entry-title">帝王总览</div>
        <div class="entry-desc">全部帝王、时间线、朝代概况</div>
      </div>
      <div class="entry-card" @click="activeTab='北宋';searchKeyword=''">
        <div class="entry-title">北宋帝王</div>
        <div class="entry-desc">北宋9帝，在位时间与历史事件</div>
      </div>
      <div class="entry-card" @click="activeTab='南宋';searchKeyword=''">
        <div class="entry-title">南宋帝王</div>
        <div class="entry-desc">南宋9帝，南宋兴衰全过程</div>
      </div>
      <div class="entry-card">
        <router-link to="/background" class="entry-link">
          <div class="entry-title">宋朝背景</div>
          <div class="entry-desc">重文轻武、变法、宋金蒙战争</div>
        </router-link>
      </div>
    </div>

    <!-- 主体内容区域 -->
    <div class="content-body">
      <div class="search-box">
        <input
          class="search-input"
          v-model="searchKeyword"
          placeholder="搜索帝王庙号 / 姓名"
        />
      </div>

      <div class="tabs-wrap">
        <button class="tab-btn" :class="{active:activeTab === '北宋'}" @click="activeTab='北宋'">北宋（9帝）</button>
        <button class="tab-btn" :class="{active:activeTab === '南宋'}" @click="activeTab='南宋'">南宋（9帝）</button>
      </div>

      <!-- 无匹配提示 -->
      <div v-if="filterList.length === 0" class="empty-tip">
        没有找到匹配的帝王
      </div>

      <div class="card-list">
        <div
          class="emperor-card"
          v-for="item in filterList"
          :key="item.id"
          @click="$router.push('/emperor/'+item.id)"
        >
          <div class="card-title">{{ item.title }}</div>
          <div class="card-name">{{ item.name }}</div>
          <div class="card-time">{{ item.period }}</div>
          <div class="card-desc">{{ item.shortDesc }}</div>
          <div class="card-footer">
            <span class="detail-btn">查看详情 ></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// 默认打开页面显示【全部】帝王
const activeTab = ref('全部')
// 搜索关键词
const searchKeyword = ref('')

// 完整两宋18帝数据
const emperorList = ref([
  {
    id: 1,
    title: "宋太祖",
    name: "赵匡胤",
    dynasty: "北宋",
    period: "960‑976",
    shortDesc: "宋朝开国，陈桥兵变，杯酒释兵权",
    events: "陈桥兵变、黄袍加身、杯酒释兵权、平定中原",
    bio: "北宋开国皇帝，通过陈桥兵变夺取后周政权建立宋朝。结束五代十国战乱局面，基本统一中原。推行重文抑武国策，削弱武将兵权，强化中央集权，奠定两宋三百余年制度根基。"
  },
  {
    id: 2,
    title: "宋太宗",
    name: "赵光义",
    dynasty: "北宋",
    period: "976‑997",
    shortDesc: "太祖之弟，完成南方统一",
    events: "收复吴越、北征幽燕、扩大科举",
    bio: "宋太祖弟弟，继位后收服南方割据势力，完成内地统一。两次北伐辽国均失败，对外转向守势。大力扩大科举取士规模，文官体系进一步壮大。"
  },
  {
    id: 3,
    title: "宋真宗",
    name: "赵恒",
    dynasty: "北宋",
    period: "997‑1022",
    shortDesc: "咸平之治，澶渊之盟",
    events: "咸平之治、澶渊之盟、封禅泰山",
    bio: "在位前期励精图治，社会经济繁荣。与辽国签订澶渊之盟，换取宋辽百年和平。后期热衷封禅祭祀，耗费国库财力。"
  },
  {
    id: 4,
    title: "宋仁宗",
    name: "赵祯",
    dynasty: "北宋",
    period: "1022‑1063",
    shortDesc: "仁宗盛治，名臣辈出",
    events: "庆历新政、宋夏战争、名臣云集",
    bio: "宋朝口碑最好的君主，性情宽厚。包拯、范仲淹、欧阳修等大批名臣活跃于朝堂。经济文化高度繁荣，推行庆历新政尝试改革，但改革最终失败。"
  },
  {
    id: 5,
    title: "宋英宗",
    name: "赵曙",
    dynasty: "北宋",
    period: "1063‑1067",
    shortDesc: "仁宗养子，主持资治通鉴编撰",
    events: "濮议之争，下诏修《资治通鉴》",
    bio: "宋仁宗养子，在位时间很短，体弱多病。支持司马光编撰《资治通鉴》，朝堂主要处理濮议礼制争端，属于过渡型君主。"
  },
  {
    id: 6,
    title: "宋神宗",
    name: "赵顼",
    dynasty: "北宋",
    period: "1067‑1085",
    shortDesc: "支持王安石变法，力图富强",
    events: "王安石变法、熙河开边、对西夏作战",
    bio: "锐意进取，大力支持王安石变法，希望改变宋朝积贫积弱局面。对外开拓河湟地区，征伐西夏，后期变法新旧党反复拉锯。"
  },
  {
    id: 7,
    title: "宋哲宗",
    name: "赵煦",
    dynasty: "北宋",
    period: "1085‑1100",
    shortDesc: "亲政重启新法，对外击败西夏",
    events: "元祐更化、绍圣绍述，讨伐西夏",
    bio: "少年即位，高太后掌权时期废除新法。亲政之后重新推行变法，对外军事取得对西夏的胜利。英年早逝，没有留下子嗣。"
  },
  {
    id: 8,
    title: "宋徽宗",
    name: "赵佶",
    dynasty: "北宋",
    period: "1100‑1125",
    shortDesc: "书画大家，朝政腐败，靖康前奏",
    events: "创立瘦金体、花石纲、联金灭辽",
    bio: "艺术造诣极高，书画名留后世。但治国昏庸，宠信奸佞，朝政腐败。执行联金灭辽策略，引金国南下，最终禅位出逃。"
  },
  {
    id: 9,
    title: "宋钦宗",
    name: "赵桓",
    dynasty: "北宋",
    period: "1125‑1127",
    shortDesc: "靖康之变，北宋灭亡",
    events: "靖康之耻，金兵攻破汴京",
    bio: "临危继位，摇摆于战和之间。金国攻破开封，徽宗钦宗二帝被俘北上，北宋就此灭亡，史称靖康之变。"
  },
  {
    id: 10,
    title: "宋高宗",
    name: "赵构",
    dynasty: "南宋",
    period: "1127‑1162",
    shortDesc: "建立南宋，绍兴和议",
    events: "建炎南渡、岳飞抗金、绍兴和议",
    bio: "靖康之变后在南方重建宋朝，开启南宋时代。前期抵抗金兵，后期主和，剥夺武将兵权，杀害岳飞，与金国达成绍兴和议，偏安江南。"
  },
  {
    id: 11,
    title: "宋孝宗",
    name: "赵昚",
    dynasty: "南宋",
    period: "1162‑1189",
    shortDesc: "南宋最有作为君主，隆兴北伐",
    events: "隆兴北伐、平反岳飞、乾淳之治",
    bio: "南宋能力最强的皇帝，立志收复中原，为岳飞平反，发动隆兴北伐。北伐失利之后转向内政，社会安定经济繁荣。"
  },
  {
    id: 12,
    title: "宋光宗",
    name: "赵惇",
    dynasty: "南宋",
    period: "1189‑1194",
    shortDesc: "精神猜忌，朝政混乱，被迫禅位",
    events: "过宫风波，绍熙内禅",
    bio: "患有精神疾病，猜忌父亲，被皇后李凤娘干扰朝政。长期拒绝朝见太上皇，朝堂动荡，最终被大臣逼迫禅位。"
  },
  {
    id: 13,
    title: "宋宁宗",
    name: "赵扩",
    dynasty: "南宋",
    period: "1194‑1224",
    shortDesc: "开禧北伐，权臣把持朝政",
    events: "开禧北伐、嘉定和议",
    bio: "性格温和，缺乏主见，朝政先后被韩侂胄、史弥远把持。发动开禧北伐伐金失败，签订嘉定和议。"
  },
  {
    id: 14,
    title: "宋理宗",
    name: "赵昀",
    dynasty: "南宋",
    period: "1224‑1264",
    shortDesc: "联蒙灭金，后期怠政享乐",
    events: "端平入洛、联蒙灭金",
    bio: "前期由史弥远专权，亲政之初有志图强。联合蒙古灭掉金国，端平入洛失败后蒙古大举南侵。晚年沉迷享乐，朝政衰败。"
  },
  {
    id: 15,
    title: "宋度宗",
    name: "赵禥",
    dynasty: "南宋",
    period: "1264‑1274",
    shortDesc: "身体孱弱，贾似道专权",
    events: "蒙古围攻襄阳，朝政崩坏",
    bio: "先天体弱，智力不足，朝政交给权臣贾似道。襄阳被蒙古围困多年最终陷落，南宋灭亡大局已定。"
  },
  {
    id: 16,
    title: "宋恭帝",
    name: "赵㬎",
    dynasty: "南宋",
    period: "1274‑1276",
    shortDesc: "幼年即位，临安投降",
    events: "元军兵临临安，朝廷出降",
    bio: "即位时年仅四岁，元军攻入临安，朝廷投降被俘，南宋朝廷正式覆灭。"
  },
  {
    id: 17,
    title: "宋端宗",
    name: "赵昰",
    dynasty: "南宋",
    period: "1276‑1278",
    shortDesc: "流亡海上，抗元流亡政权",
    events: "海上流亡，辗转东南沿海",
    bio: "临安投降之后，大臣拥立的流亡小朝廷皇帝。常年在海上躲避元军追击，颠沛流离，年幼病逝。"
  },
  {
    id: 18,
    title: "宋末帝",
    name: "赵昺",
    dynasty: "南宋",
    period: "1278‑1279",
    shortDesc: "崖山海战，宋朝彻底灭亡",
    events: "崖山海战，陆秀夫负帝投海",
    bio: "南宋最后一位帝王。崖山海战宋军全军覆灭，陆秀夫背负幼帝投海殉国，三百一十九年大宋就此终结。"
  }
])

// 过滤：朝代 + 搜索词，支持“全部”
const filterList = computed(()=>{
  const kw = searchKeyword.value.trim().toLowerCase()
  return emperorList.value.filter(item=>{
    // activeTab='全部'就不过滤朝代，全部显示
    const matchDynasty = activeTab.value === '全部' || item.dynasty === activeTab.value
    const matchSearch = !kw || item.title.includes(kw) || item.name.includes(kw)
    return matchDynasty && matchSearch
  })
})

</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.container {
  min-height: 100vh;
  background-color: #12151c;
  color: #e8edf3;
  font-family: "KaiTi", "STKaiti", serif;
}

/* 顶部导航 */
.top-nav {
  background-color: #0e1117;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 32px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.nav-left {
  font-size: 22px;
  color: #d4b870;
  font-weight: bold;
}
.nav-right {
  display: flex;
  gap: 32px;
}
.nav-item {
  color: #b8c2d0;
  cursor: pointer;
  transition: 0.2s;
  text-decoration:none;
}
.nav-item.active {
  color: #d4b870;
}
.nav-item:hover {
  color: #d4b870;
}

/* Banner大横幅 */
.banner {
  height: 420px;
  background: linear-gradient(rgba(0, 0, 0, 0.68), rgba(0, 0, 0, 0.78)),
    url("https://picsum.photos/id/1042/1920/800");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding: 0 40px;
}
.banner-text h1 {
  font-size: 48px;
  color: #d4b870;
  letter-spacing: 6px;
  margin-bottom: 12px;
}
.banner-text p {
  color: #c9c9c9;
  font-size: 17px;
}

/* 入口卡片区域 */
.entry-wrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 32px;
  max-width: 1600px;
  margin: 0 auto;
}
.entry-card {
  background: #1c212b;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 24px 20px;
  cursor: pointer;
  transition: 0.25s;
}
.entry-card:hover {
  border-color: #d4b870;
  transform: translateY(-4px);
}
.entry-link {
  display:block;
  text-decoration:none;
}
.entry-title {
  font-size: 20px;
  color: #d4b870;
  margin-bottom: 8px;
  font-weight: bold;
}
.entry-desc {
  color: #a8b2c0;
  font-size: 14px;
  line-height: 1.5;
}

/* 主体内容 */
.content-body {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 32px 60px;
}
.search-box {
  max-width: 480px;
  margin: 0 auto 24px;
}
.search-input {
  width: 100%;
  border: 1px solid rgba(212, 184, 112, 0.3);
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
  background: #1c212b;
  color: #e8edf3;
  outline: none;
  font-family: "KaiTi", serif;
}
.search-input:focus {
  border-color: #d4b870;
  box-shadow: 0 0 0 3px rgba(212, 184, 112, 0.12);
}

.tabs-wrap {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 28px;
}
.tab-btn {
  border: 2px solid #d4b870;
  background: transparent;
  color: #b8c2d0;
  padding: 10px 28px;
  font-size: 17px;
  border-radius: 6px;
  cursor: pointer;
  font-family: "KaiTi", serif;
  transition: 0.2s;
}
.tab-btn.active {
  background-color: #d4b870;
  color: #12151c;
}
.tab-btn:hover {
  background: rgba(212, 184, 112, 0.12);
}

.empty-tip{
  text-align:center;
  padding:40px;
  color:#949fb0;
  font-size:16px;
}

.card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}
.emperor-card {
  background: #1c212b;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  padding: 22px;
  cursor: pointer;
  transition: 0.3s;
  position: relative;
  overflow: hidden;
}
.emperor-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(180deg, #d4b870, #9b824c);
}
.emperor-card:hover {
  border-color: #d4b870;
  box-shadow: 0 8px 24px rgba(212, 184, 112, 0.12);
  transform: translateY(-4px);
}
.card-title {
  color: #d4b870;
  font-size: 22px;
  font-weight: bold;
}
.card-name {
  color: #e8edf3;
  font-size: 18px;
  margin: 4px 0;
}
.card-time {
  color: #949fb0;
  font-size: 14px;
}
.card-desc {
  color: #c2cbd8;
  margin-top: 10px;
  line-height: 1.6;
}
.card-footer {
  margin-top: 12px;
  text-align: right;
}
.detail-btn {
  font-size: 14px;
  color: #d4b870;
}

/* 响应式 */
@media (max-width: 992px) {
  .entry-wrap {
    grid-template-columns: repeat(2, 1fr);
  }
  .banner-text h1 {
    font-size: 34px;
  }
  .top-nav {
    flex-direction: column;
    gap: 12px;
  }
}
@media (max-width: 576px) {
  .entry-wrap {
    grid-template-columns: 1fr;
  }
  .nav-right {
    gap: 16px;
  }
}
</style>