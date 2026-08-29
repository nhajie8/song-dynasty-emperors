<template>
  <div class="container">
    <!-- 顶部导航 -->
    <div class="top-nav">
      <div class="nav-left">大宋帝王资料库</div>
      <div class="nav-right">
        <router-link to="/" class="nav-item">首页</router-link>
        <span class="nav-item">北宋</span>
        <span class="nav-item">南宋</span>
        <router-link to="/background" class="nav-item">时代背景</router-link>
      </div>
    </div>

    <div v-if="currentEmperor" class="main-wrap">
      <!-- Banner：左侧文字 + 帝王肖像 -->
      <div class="banner">
        <div class="banner-text">
          <h1>{{currentEmperor.title}} · {{currentEmperor.name}}</h1>
          <p>{{currentEmperor.dynasty}}｜在位 {{currentEmperor.period}}</p>
        </div>
        <!-- 帝王肖像 -->
        <div class="portrait-box">
          <img
            :src="`/images/emperor/${currentEmperor.id}.png`"
            :alt="currentEmperor.name"
            class="portrait-img"
            @error="$event.target.style.display='none'"
          />
        </div>
      </div>

      <div class="content">
        <div class="info-block">
          <h2>主要事件</h2>
          <p>{{currentEmperor.events}}</p>
        </div>

        <!-- 人物生平：图文左右布局 -->
        <div class="info-block bio-row">
          <div class="bio-text">
            <h2>人物生平</h2>
            <p>{{currentEmperor.bio}}</p>
          </div>
          <div class="bio-side-img">
            <img
              :src="`/images/emperor/bio_${currentEmperor.id}.png`"
              alt="生平配图"
              @error="$event.target.style.display='none'"
            />
          </div>
        </div>

        <!-- 历史评价模块：兼容两种格式 -->
        <div class="info-block">
          <h2>历史评价</h2>
          <!-- 如果存在正反评价字段，就渲染正反板块 -->
          <template v-if="currentEmperor.positiveComment || currentEmperor.negativeComment">
            <div class="eval-block">
              <h3 class="eval-title">✅ 正面评价</h3>
              <p>{{ currentEmperor.positiveComment }}</p>
            </div>
            <div class="eval-block">
              <h3 class="eval-title">❌ 反面评价</h3>
              <p>{{ currentEmperor.negativeComment }}</p>
            </div>
          </template>
          <!-- 普通皇帝使用旧comment字段 -->
          <p v-else>{{currentEmperor.comment || "暂无评价"}}</p>
        </div>

        <div class="back-btn-wrap">
          <button class="back-btn" @click="$router.push('/')">← 返回帝王列表</button>
        </div>
      </div>
    </div>

    <div v-else class="loading-tip">
      帝王信息加载中……
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const emperorList = ref([
  {
    id: 1,
    title: "宋太祖",
    name: "赵匡胤",
    dynasty: "北宋",
    period: "960‑976",
    shortDesc: "宋朝开国，陈桥兵变，杯酒释兵权",
    events: "陈桥兵变、黄袍加身、杯酒释兵权、平定中原",
    bio: "北宋开国皇帝，通过陈桥兵变夺取后周政权建立宋朝。结束五代十国战乱局面，基本统一中原。推行重文抑武国策，削弱武将兵权，强化中央集权，奠定两宋三百余年制度根基。",
    comment:"结束乱世，制度设计影响后世，但重文轻武也埋下宋朝军事偏弱的隐患。"
  },
  {
    id: 2,
    title: "宋太宗",
    name: "赵光义",
    dynasty: "北宋",
    period: "976‑997",
    shortDesc: "太祖之弟，完成南方统一",
    events: "收复吴越、北征幽燕、扩大科举",
    bio: "宋太祖弟弟，继位后收服南方割据势力，完成内地统一。两次北伐辽国均失败，对外转向守势。大力扩大科举取士规模，文官体系进一步壮大。",
    comment:"完善文官制度，但对外军事进取不足。"
  },
  {
    id: 3,
    title: "宋真宗",
    name: "赵恒",
    dynasty: "北宋",
    period: "997‑1022",
    shortDesc: "咸平之治，澶渊之盟",
    events: "咸平之治、澶渊之盟、封禅泰山",
    bio: "在位前期励精图治，社会经济繁荣。与辽国签订澶渊之盟，换取宋辽百年和平。后期热衷封禅祭祀，耗费国库财力。",
    comment:"澶渊之盟换来长期和平，后期好大喜功。"
  },
  {
    id: 4,
    title: "宋仁宗",
    name: "赵祯",
    dynasty: "北宋",
    period: "1022‑1063",
    shortDesc: "仁宗盛治，名臣辈出",
    events: "庆历新政、宋夏战争、名臣云集",
    bio: "宋朝口碑最好的君主，性情宽厚。包拯、范仲淹、欧阳修等大批名臣活跃于朝堂。经济文化高度繁荣，推行庆历新政尝试改革，但改革最终失败。",
    comment:"为人仁厚，文化鼎盛，但改革力度有限。"
  },
  {
    id: 5,
    title: "宋英宗",
    name: "赵曙",
    dynasty: "北宋",
    period: "1063‑1067",
    shortDesc: "仁宗养子，主持资治通鉴编撰",
    events: "濮议之争，下诏修《资治通鉴》",
    bio: "宋仁宗养子，在位时间很短，体弱多病。支持司马光编撰《资治通鉴》，朝堂主要处理濮议礼制争端，属于过渡型君主。",
    comment:"在位短暂，主要贡献在于支持史学编撰。"
  },
  {
    id: 6,
    title: "宋神宗",
    name: "赵顼",
    dynasty: "北宋",
    period: "1067‑1085",
    shortDesc: "支持王安石变法，力图富强",
    events: "王安石变法、熙河开边、对西夏作战",
    bio: "宋神宗赵顼（1048‑1085），初名赵仲针，北宋第六位皇帝，宋英宗长子。早年先后受封淮阳郡王、颍王，治平三年被立为皇太子，次年正式即位。\n即位之后锐意进取，熙宁二年起重用王安石，推行熙宁变法，试图富国强兵。改革科举制度，整顿官僚体系，又开展熙河开边开拓河湟故土。元丰年间开展元丰改制，重整官制。\n对外多次对西夏用兵，灵州、永乐城之战接连惨败，对外进取受挫。神宗始终坚持改革立场，但新旧党之间矛盾不断拉扯。元丰八年病逝，年仅三十八岁，庙号神宗，葬永裕陵。在位十八年，有心改变宋朝积贫积弱局面，变法功过后世争议极大。",
    positiveComment:"《宋史》评价其好学勤政，即位之初求直言、恤百姓，励精图治有志有为；朱熹称神宗天资聪慧，通晓天下事务；现代学者认为熙宁变法一定程度上改善国家财政，推动社会发展。",
    negativeComment:"王夫之《宋论》认为宋朝朝政之乱始于神宗，求治之心过急引发朝野动荡；后世史家指出宋神宗性格不够刚毅，抑制兼并立场摇摆，改革负担最终大量转嫁底层百姓，对外军事行动损耗国力。",
    comment:""
  },
  {
    id: 7,
    title: "宋哲宗",
    name: "赵煦",
    dynasty: "北宋",
    period: "1085‑1100",
    shortDesc: "亲政重启新法，对外击败西夏",
    events: "元祐更化、绍圣绍述，讨伐西夏",
    bio: "少年即位，高太后掌权时期废除新法。亲政之后重新推行变法，对外军事取得对西夏的胜利。英年早逝，没有留下子嗣。",
    comment:"亲政后颇有作为，可惜早逝。"
  },
  {
    id: 8,
    title: "宋徽宗",
    name: "赵佶",
    dynasty: "北宋",
    period: "1100‑1125",
    shortDesc: "书画大家，朝政腐败，靖康前奏",
    events: "创立瘦金体、花石纲、联金灭辽",
    bio: "艺术造诣极高，书画名留后世。但治国昏庸，宠信奸佞，朝政腐败。执行联金灭辽策略，引金国南下，最终禅位出逃。",
    comment:"艺术天才，治国昏君。"
  },
  {
    id: 9,
    title: "宋钦宗",
    name: "赵桓",
    dynasty: "北宋",
    period: "1125‑1127",
    shortDesc: "靖康之变，北宋灭亡",
    events: "靖康之耻，金兵攻破汴京",
    bio: "临危继位，摇摆于战和之间。金国攻破开封，徽宗钦宗二帝被俘北上，北宋就此灭亡，史称靖康之变。",
    comment:"局势崩坏下无力回天。"
  },
  {
    id: 10,
    title: "宋高宗",
    name: "赵构",
    dynasty: "南宋",
    period: "1127‑1162",
    shortDesc: "建立南宋，绍兴和议",
    events: "建炎南渡、岳飞抗金、绍兴和议",
    bio: "靖康之变后在南方重建宋朝，开启南宋时代。前期抵抗金兵，后期主和，剥夺武将兵权，杀害岳飞，与金国达成绍兴和议，偏安江南。",
    comment:"保全宋室，但苟安江南。"
  },
  {
    id: 11,
    title: "宋孝宗",
    name: "赵昚",
    dynasty: "南宋",
    period: "1162‑1189",
    shortDesc: "南宋最有作为君主，隆兴北伐",
    events: "隆兴北伐、平反岳飞、乾淳之治",
    bio: "南宋能力最强的皇帝，立志收复中原，为岳飞平反，发动隆兴北伐。北伐失利之后转向内政，社会安定经济繁荣。",
    comment:"南宋少有的有志恢复的君主。"
  },
  {
    id: 12,
    title: "宋光宗",
    name: "赵惇",
    dynasty: "南宋",
    period: "1189‑1194",
    shortDesc: "精神猜忌，朝政混乱，被迫禅位",
    events: "过宫风波，绍熙内禅",
    bio: "患有精神疾病，猜忌父亲，被皇后李凤娘干扰朝政。长期拒绝朝见太上皇，朝堂动荡，最终被大臣逼迫禅位。",
    comment:"个人身心问题造成朝堂动荡。"
  },
  {
    id: 13,
    title: "宋宁宗",
    name: "赵扩",
    dynasty: "南宋",
    period: "1194‑1224",
    shortDesc: "开禧北伐，权臣把持朝政",
    events: "开禧北伐、嘉定和议",
    bio: "性格温和，缺乏主见，朝政先后被韩侂胄、史弥远把持。发动开禧北伐伐金失败，签订嘉定和议。",
    comment:"性格仁厚，大权旁落。"
  },
  {
    id: 14,
    title: "宋理宗",
    name: "赵昀",
    dynasty: "南宋",
    period: "1224‑1264",
    shortDesc: "联蒙灭金，后期怠政享乐",
    events: "端平入洛、联蒙灭金",
    bio: "前期由史弥远专权，亲政之初有志图强。联合蒙古灭掉金国，端平入洛失败后蒙古大举南侵。晚年沉迷享乐，朝政衰败。",
    comment:"前期尚有抱负，晚年荒废朝政。"
  },
  {
    id: 15,
    title: "宋度宗",
    name: "赵禥",
    dynasty: "南宋",
    period: "1264‑1274",
    shortDesc: "身体孱弱，贾似道专权",
    events: "蒙古围攻襄阳，朝政崩坏",
    bio: "先天体弱，智力不足，朝政交给权臣贾似道。襄阳被蒙古围困多年最终陷落，南宋灭亡大局已定。",
    comment:"时代大势下无力挽回危局。"
  },
  {
    id: 16,
    title: "宋恭帝",
    name: "赵㬎",
    dynasty: "南宋",
    period: "1274‑1276",
    shortDesc: "幼年即位，临安投降",
    events: "元军兵临临安，朝廷出降",
    bio: "即位时年仅四岁，元军攻入临安，朝廷投降被俘，南宋朝廷正式覆灭。",
    comment:"幼主，身不由己。"
  },
  {
    id: 17,
    title: "宋端宗",
    name: "赵昰",
    dynasty: "南宋",
    period: "1276‑1278",
    shortDesc: "流亡海上，抗元流亡政权",
    events: "海上流亡，辗转东南沿海",
    bio: "临安投降之后，大臣拥立的流亡小朝廷皇帝。常年在海上躲避元军追击，颠沛流离，年幼病逝。",
    comment:"流亡抗争，短暂悲壮。"
  },
  {
    id: 18,
    title: "宋末帝",
    name: "赵昺",
    dynasty: "南宋",
    period: "1278‑1279",
    shortDesc: "崖山海战，宋朝彻底灭亡",
    events: "崖山海战，陆秀夫负帝投海",
    bio: "南宋最后一位帝王。崖山海战宋军全军覆灭，陆秀夫背负幼帝投海殉国，三百一十九年大宋就此终结。",
    comment:"大宋王朝的落幕。"
  }
])

const currentEmperor = computed(()=>{
  const id = Number(route.params.id)
  return emperorList.value.find(e => e.id === id)
})

</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #12151c;
  color: #e8edf3;
  font-family: "KaiTi", "STKaiti", serif;
}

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
.nav-item:hover {
  color: #d4b870;
}

/* banner 左右布局：文字 + 帝王肖像 */
.banner {
  height: 360px;
  background: linear-gradient(rgba(0, 0, 0, 0.68), rgba(0, 0, 0, 0.78)),
    url("https://picsum.photos/id/1042/1920/800");
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
}
.banner-text h1 {
  font-size: 44px;
  color: #d4b870;
  letter-spacing:4px;
  margin-bottom:10px;
}
.banner-text p {
  color:#c9c9c9;
  font-size:18px;
}

.portrait-box{
  width:220px;
  height:280px;
  border-radius:12px;
  overflow:hidden;
  border: 3px solid #d4b870;
}
.portrait-img{
  width:100%;
  height:100%;
  object-fit:cover;
}

.content{
  max-width:1100px;
  margin:0 auto;
  padding:40px 32px;
}
.info-block{
  background:#1c212b;
  border:1px solid rgba(255,255,255,0.15);
  border-radius:12px;
  padding:28px;
  margin-bottom:24px;
}
.info-block h2{
  color:#d4b870;
  margin-bottom:14px;
  font-size:24px;
}
.info-block p{
  color:#c2cbd8;
  line-height:1.8;
  font-size:16px;
  white-space: pre-line;
}

.eval-block{
  margin-bottom:20px;
}
.eval-block:last-child{
  margin-bottom:0;
}
.eval-title{
  color:#d4b870;
  font-size:18px;
  margin-bottom:8px;
}

/* 生平图文并排 */
.bio-row{
  display:flex;
  gap:28px;
}
.bio-text{
  flex:1;
}
.bio-side-img{
  width:260px;
  flex-shrink:0;
}
.bio-side-img img{
  width:100%;
  border-radius:8px;
  border:1px solid rgba(255,255,255,0.12);
}

.back-btn-wrap{
  margin-top:30px;
}
.back-btn{
  border:2px solid #d4b870;
  background:transparent;
  color:#d4b870;
  padding:10px 24px;
  border-radius:6px;
  cursor:pointer;
  font-family:"KaiTi",serif;
  font-size:16px;
  transition:0.2s;
}
.back-btn:hover{
  background:rgba(212,184,112,0.15);
}

.loading-tip{
  text-align:center;
  padding:80px;
  color:#949fb0;
}

@media (max-width:992px){
  .top-nav{
    flex-direction:column;
    gap:12px;
  }
  .banner{
    flex-direction:column;
    height:auto;
    padding:30px 20px;
    gap:20px;
  }
  .banner-text h1{
    font-size:30px;
  }
  .bio-row{
    flex-direction:column;
  }
  .bio-side-img{
    width:100%;
  }
}
</style>