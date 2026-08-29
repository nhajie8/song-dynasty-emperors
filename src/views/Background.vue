<template>
  <div class="container">
    <!-- 复用导航栏 -->
    <div class="top-nav">
      <div class="nav-left">大宋帝王资料库</div>
      <div class="nav-right">
        <router-link to="/" class="nav-item">首页</router-link>
        <span class="nav-item" @click="$router.push('/')">北宋</span>
        <span class="nav-item" @click="$router.push('/')">南宋</span>
        <router-link to="/background" class="nav-item active">时代背景</router-link>
      </div>
    </div>

    <div class="banner">
      <div class="banner-text">
        <h1>两宋时代背景</h1>
        <p>重文轻武｜变法革新｜宋金蒙战争</p>
      </div>
    </div>

    <div class="content-body">
      <div class="article-card">
        <h2>重文轻武国策</h2>
        <p>宋太祖经历五代武将兵变，立国之后剥夺武将兵权，抬高文官地位。文官执掌军政大权，杜绝武将篡位。造就灿烂文化，但也造成军事力量偏弱。</p>
      </div>

      <div class="article-card">
        <h2>王安石变法</h2>
        <p>宋神宗时期，王安石主持变法，试图解决财政、军备弊病。推出青苗法、保甲法等一系列新政。新旧党争持续数十年，朝堂反复动荡。</p>
      </div>

      <div class="article-card">
        <h2>宋辽、宋金对峙</h2>
        <p>北宋与辽国澶渊之盟，换取百年和平。女真崛起灭辽，靖康之变北宋覆灭。宋高宗南渡建立南宋，宋金长期南北对峙。</p>
      </div>

      <div class="article-card">
        <h2>宋蒙战争与王朝落幕</h2>
        <p>蒙古帝国崛起，南宋联合蒙古灭金。之后蒙古大举南侵，襄阳陷落之后防线崩溃。崖山海战之后，宋朝彻底灭亡。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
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
.nav-item.active {
  color: #d4b870;
}
.nav-item:hover {
  color: #d4b870;
}

.banner {
  height: 300px;
  background: linear-gradient(rgba(0, 0, 0, 0.68), rgba(0, 0, 0, 0.78)),
    url("https://picsum.photos/id/1042/1920/800");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding: 0 40px;
}
.banner-text h1 {
  font-size: 42px;
  color: #d4b870;
  letter-spacing:4px;
  margin-bottom:12px;
}
.banner-text p {
  color:#c9c9c9;
  font-size:17px;
}

.content-body{
  max-width: 1100px;
  margin:0 auto;
  padding:40px 32px;
}
.article-card{
  background:#1c212b;
  border:1px solid rgba(255,255,255,0.15);
  border-radius:12px;
  padding:28px;
  margin-bottom:24px;
}
.article-card h2{
  color:#d4b870;
  margin-bottom:14px;
  font-size:24px;
}
.article-card p{
  color:#c2cbd8;
  line-height:1.8;
  font-size:16px;
}

@media (max-width:992px){
  .top-nav{
    flex-direction:column;
    gap:12px;
  }
  .banner-text h1{
    font-size:30px;
  }
}
</style>