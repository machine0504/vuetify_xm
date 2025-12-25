<template>
  <div class='content-box'>
    <!-- 水印层 -->
    <div v-if="versionType.indexOf('北海') >= 0" class="watermark-overlay"></div>

    <!-- 
      容器布局核心：
      1. box-sizing: border-box 确保 padding 包含在高度内
      2. padding-top: 80px -> 60px(抵消顶部负定位) + 20px(真实视觉留白)
      3. padding-bottom: 20px -> 底部真实视觉留白
      4. padding-left/right: 20px -> 左右真实视觉留白
    -->
    <div class="full-screen-container">
      <v-card class="wrap-card" flat tile v-if="!show">
        
        <!-- 重庆版本 (保持原样) -->
        <div v-if="versionType.indexOf('北海') < 0" class="cq-wrap">
           <div class="card-div"><img src="../../assets/bdcselect.png" alt="" height="100" width="100" /></div>
           <div class="card-span"><span v-if="versionType.indexOf('重庆')>=0" style="display: block; font-size: 18px; font-weight: 500">该信息在重庆不动产登记库中真实存在</span></div>
           <div class="card-cont">
             <div style="title"><span style="color:#5fc5d5;display: block;height: 40px;line-height: 40px;margin-left:2.5%;">{{ qzh }}</span></div>
              <table class="table" cellspacing="0" cellpadding="0">
                  <tr><td class="zd">房源核验码</td><td class="val">{{ showObj.code||'/'}}</td></tr>
                  <tr><td class="zd">抵押情况</td><td class="val">{{ showObj.sfdy||'/' }}</td></tr>
                  <tr><td class="zd">限制情况</td><td class="val">{{ showObj.sfcf||'/' }}</td></tr>
                  <tr><td class="zd">租赁情况</td><td class="val">{{ showObj.sfzl||'/' }}</td></tr>
                  <tr><td class="zd">是否居住</td><td class="val">{{ showObj.sfjz||'/' }}</td></tr>
                  <tr><td class="zd">建筑面积</td><td class="val">{{ showObj.jzmj||'/' }}</td></tr>
                  <tr><td class="zd">规划用途</td><td class="val">{{showObj.ghyt||'/' }}</td></tr>
                  <tr><td class="zd">房屋坐落</td><td class="val">{{showObj.zl||'/' }}</td></tr>
              </table>
           </div>
        </div>

        <!-- ########################################################
             北海版本 (Flex 模拟表格 - 深度优化版)
             ######################################################## -->
        <div v-else class="beihai-flex-table">
          <!-- 1. 标题行 -->
          <div class="bh-row title-row">
            <div class="bh-cell full-width center-text title-text">
              {{ywxlxh!='80037'?'出租房源核验详情':'出售房源核验详情'}}
            </div>
          </div>
          
          <!-- 2. 数据行 -->
          <!-- 优化：将左侧label-cell宽度增加至40%，防止文字换行 -->
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">房源核验码编号</div>
            <div class="bh-cell value-cell font-bold" style="color: #000080;" v-if="ywxlxh!='80037'">{{ ywbh ? 'CZHY' + ywbh : '/' }}</div>
            <div class="bh-cell value-cell font-bold" style="color: #000080;" v-else>{{ ywbh ? 'CSHY' + ywbh : '/' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">房屋坐落</div>
            <div class="bh-cell value-cell">{{ showObj.zl || '/' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">建筑面积 (㎡)</div>
            <div class="bh-cell value-cell">{{ showObj.jzmj || '/' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">套内建筑面积 (㎡)</div>
            <div class="bh-cell value-cell">{{ showObj.tnjzmj || '/' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">规划用途</div>
            <div class="bh-cell value-cell">{{ showObj.ghyt || '/' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">产权登记</div>
            <div class="bh-cell value-cell">已办证</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">查封登记</div>
            <div class="bh-cell value-cell">{{ showObj.sfcf && showObj.sfcf !== '无' ? showObj.sfcf : '无' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">抵押登记</div>
            <div class="bh-cell value-cell">{{ showObj.sfdy && showObj.sfdy !== '无' ? showObj.sfdy : '无' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">租赁备案</div>
            <div class="bh-cell value-cell">{{ showObj.sfzl && showObj.sfzl !== '无' ? showObj.sfzl : '无' }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">核验主体</div>
            <div class="bh-cell value-cell">
               {{ showObj.jjjg ? showObj.jjjg : (showObj.gpcyry || '个人自行核验') }}
            </div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">扫码查询时间</div>
            <div class="bh-cell value-cell">{{ cksj }}</div>
          </div>
          <div class="bh-row data-row">
            <div class="bh-cell label-cell">核验码状态</div>
            <div class="bh-cell value-cell">{{ sfyx }}</div>
          </div>

          <!-- 3. 温馨提示行 -->
          <div class="bh-row tips-row">
            <div class="bh-cell full-width tips-cell-inner">
               <div class="tips-content-wrapper">
                  <div class="tips-title">温馨提示：</div>
                  <div class="tips-text">
                    1. 可通过北海市房地产交易管理网 (<a href="http://www.bhsfdcjygl.com/" target="_blank" class="bh-link">点此跳转验证</a>) 办事大厅栏目业务查询板块核实上述核验码真伪；<br>
                    2. 如该房源属于政策性住房（包括经济适用房、房改房等），需到相关部门办理上市审批手续后方可进行交易；<br>
                    3. 产权、查封及抵押等登记状态均以不动产数据为准！
                  </div>
               </div>
               <div class="footer-sign">
                 北海市房地产交易中心
               </div>
            </div>
          </div>
        </div>

      </v-card>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
export default {
  name: 'queryCqHouse',
  data() {
    return {
      valid: true,
      rules: [(v) => !!v || "不能为空"],
      show: true, 
      showObj: {}, 
      versionType: window.baseConfig.versionType,
      cksj: null, 
      ywbh: this.$route.query.ywbh || '', 
      sfyx: '有效',
      ywxlxh: this.$route.query.ywxlxh+'' || '',
    };
  },
  mounted() {
    this.cksj = '';
    this.$loading.show();
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0'); 
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    
    this.cksj = `${year}/${month}/${day} ${hour}:${minute}:${second}`;

    try {
      this.selectCont();
    } catch (e) {
      this.handleError();
    }
  },
  methods: {
    handleError() {
      this.$confirm("未查询到相关结果", [{ text: "知道了" }]);
    },
    selectCont() {
      this.$loading.show()
      this.$http
        .get("/query/query/adi/house?ywbh=" + this.$route.query.ywbh)
        .then((res) => {
          this.$loading.hide();
          if (res) {
            this.show = false;
            if (res.bz && res.bz.indexOf('无效') >= 0) {
              this.sfyx = '无效';
              this.$confirm(res.bz, [{ text: "知道了" }]);
            } else {
              this.showObj = res;
            }
          } else {
            this.handleError();
          }
        })
        .catch((err) => {
          this.$loading.hide();
          this.handleError();
        });
    }
  },
};
</script>

<style scoped>
/* =========================================
   1. 基础容器设置 (覆盖导航栏逻辑)
   ========================================= */
.content-box {
  position: absolute;
  top: -60px; /* 向上偏移遮挡系统导航 */
  left: 0;
  width: 100%;
  height: calc(100% + 60px); /* 补回高度 */
  overflow: hidden; /* 禁止滚动，强制一屏 */
  z-index: 100;
  background: #fff;
}

/* 内部容器：负责真实的 padding 和布局 */
.full-screen-container {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  /* 
     视觉微调：
     理论上是 60+20=80，但为了视觉上下平衡，
     头部导航栏如果不是纯黑，视觉重心会偏上，
     所以这里给 80px 确保有足够的呼吸感。
  */
  padding-top: 20px; 
  padding-bottom: 20px;
  padding-left: 20px;
  padding-right: 20px;
  display: flex;
  flex-direction: column;
}

.wrap-card {
  flex: 1; /* 撑满 padding 内部的所有空间 */
  width: 100%;
  box-shadow: none !important;
  border-radius: 0 !important;
  display: flex;
  flex-direction: column;
  background: #fff;
}

/* =========================================
   2. Flex 表格核心样式 (北海专属)
   ========================================= */
.beihai-flex-table {
  flex: 1; /* 占满卡片 */
  display: flex;
  flex-direction: column;
  border-top: 2px solid #000;
  border-left: 2px solid #000;
  font-family: "SimSun", "Songti SC", serif;
  color: #000;
}

/* --- 行样式 --- */
.bh-row {
  display: flex;
  width: 100%;
  border-bottom: 1px solid #000;
}

/* 标题行：高度稍高，强调标题 */
.title-row {
  flex: 1.2; 
  border-bottom: 1px solid #000;
}

/* 数据行：平均分配 */
.data-row {
  flex: 1; 
}

/* 提示行：高度占比调大，容纳文字和落款 */
.tips-row {
  flex: 4; /* 增加到4倍行高，让数据行稍微紧凑一点，防止被拉得太稀疏 */
  border-bottom: 2px solid #000; /* 底部封口粗线 */
}

/* --- 单元格样式 --- */
.bh-cell {
  border-right: 1px solid #000;
  display: flex;
  align-items: center; /* 垂直居中 */
  padding: 0 6px; 
  /* 字体自适应：防止在小屏过小，大屏过大 */
  font-size: clamp(12px, 1.7vh, 16px);
  line-height: 1.3;
  word-break: break-all;
}
/* 最后一列边框加粗 */
.bh-cell:last-child {
  border-right: 2px solid #000;
}

/* --- 特定列宽调整 (关键优化点) --- */
.full-width { width: 100%; }

.label-cell { 
  width: 40%; /* 增加宽度至40%，防止“房源核验码编号”换行 */
  justify-content: flex-start; 
  font-weight: bold;
  background-color: #fff;
}
.value-cell { 
  width: 60%; /* 对应减小右侧宽度 */
  justify-content: flex-start;
}

/* --- 标题特有 --- */
.center-text { justify-content: center; text-align: center; }
.title-text { 
  font-weight: bold; 
  font-size: clamp(18px, 2.5vh, 22px);
  letter-spacing: 1px;
}

/* --- 温馨提示特有 --- */
.tips-cell-inner {
  flex-direction: column; 
  justify-content: space-between; /* 核心：撑开内容 */
  align-items: flex-start;
  padding: 12px 10px; /* 稍微增加内部留白 */
}

.tips-content-wrapper {
  width: 100%;
}
.tips-title {
  font-weight: bold;
  font-size: clamp(13px, 1.8vh, 16px);
  margin-bottom: 0.5vh;
}
.tips-text {
  font-size: clamp(12px, 1.6vh, 14px);
  line-height: 1.5;
  text-align: justify;
}

.footer-sign {
  width: 100%;
  text-align: center;
  font-weight: bold;
  font-size: clamp(16px, 2.2vh, 20px);
  letter-spacing: 2px;
  /* 确保落款不紧贴底边框 */
  margin-bottom: 0.5vh; 
}

/* 链接样式 */
.bh-link {
  color: #1976d2;
  text-decoration: underline;
  font-weight: bold;
  cursor: pointer;
}
.font-bold { font-weight: bold; }

/* =========================================
   3. 水印与杂项
   ========================================= */
.watermark-overlay {
  position: fixed;
  top: 0; left: 0; width: 100vw; height: 100vh;
  z-index: 9999;
  pointer-events: none;
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg width='240' height='240' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='50%25' font-size='18' font-family='SimSun, Serif' fill='rgba(0, 0, 0, 0.15)' transform='rotate(-45 120 120)' text-anchor='middle' dominant-baseline='middle' font-weight='bold'%3E北海市房地产交易中心%3C/text%3E%3C/svg%3E");
  background-size: 160px 160px; 
  background-repeat: repeat;
}

/* 重庆样式兼容 */
.cq-wrap { width: 100%; }
.card-div { width: 100%; height: 150px; display: flex; justify-content: center; align-items: center; }
.card-span { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; margin-bottom: 20px; }
.card-cont { width: 95%; margin: 2.5%; background-color: #fff; }
.table { border: 1px solid gray; width: 95%; margin: 0 2.5%; }
.table tr { height: 60px; width: 100%; }
.table td { border: 1px solid gray; }
.zd { width: 30%; text-align: center; background-color: #f3f4f6; font-weight: 500; color: #000; }
.val { width: 70%; text-align: center; font-weight: 500; color: #000; }
</style>