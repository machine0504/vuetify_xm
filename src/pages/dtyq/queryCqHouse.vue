<template>
  <div class='content-box'>
    
    <!-- =======================
         修改 1: 新增 Loading 遮罩层
         说明: 当 isLoading 为 true 时显示，遮挡下方内容
         ======================= -->
    <div v-if="isLoading" class="page-loading-mask">
      <div class="loading-spinner"></div>
      <div class="loading-text">正在加载房源信息...</div>
    </div>

    <!-- 水印层 -->
    <div v-if="versionType.indexOf('北海') >= 0" class="watermark-overlay"></div>

    <div class="full-screen-container">
      <v-card class="wrap-card" flat tile v-if="!show">
        
        <!-- 重庆版本 -->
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

        <!-- 北海版本 -->
        <div v-else class="beihai-wrapper">
          <!-- 表格主体 -->
          <div class="beihai-flex-table">
            <!-- 标题行 -->
            <div class="bh-row title-row">
              <div class="bh-cell full-width center-text title-text">
                {{ywxlxh!='80037'?'出租房源核验详情':'出售房源核验详情'}}
              </div>
            </div>
            
            <!-- 数据行 -->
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
            <div v-if="sfyx == '有效'" class="bh-row data-row">
              <div class="bh-cell label-cell">产权登记</div>
              <div class="bh-cell value-cell">已办证</div>
            </div>
            <div v-if="sfyx == '有效'" class="bh-row data-row">
              <div class="bh-cell label-cell">查封登记</div>
              <div class="bh-cell value-cell">{{ showObj.sfcf && showObj.sfcf !== '无' ? showObj.sfcf : '无' }}</div>
            </div>
            <div v-if="sfyx == '有效'" class="bh-row data-row">
              <div class="bh-cell label-cell">抵押登记</div>
              <div class="bh-cell value-cell">{{ showObj.sfdy && showObj.sfdy !== '无' ? showObj.sfdy : '无' }}</div>
            </div>
            <div v-if="sfyx == '有效'" class="bh-row data-row">
              <div class="bh-cell label-cell">租赁备案</div>
              <div class="bh-cell value-cell">{{ showObj.sfzl && showObj.sfzl !== '无' ? showObj.sfzl : '无' }}</div>
            </div>
            <div v-if="sfyx == '有效'" class="bh-row data-row">
              <div class="bh-cell label-cell">核验主体</div>
              <div class="bh-cell value-cell">
                 {{ showObj.jjjg ? showObj.jjjg :  '个人' }}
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

            <!-- 温馨提示行 -->
            <div class="bh-row tips-row">
              <div class="bh-cell full-width tips-cell-inner">
                 <div class="tips-content-wrapper">
                    <div class="tips-title">温馨提示：</div>
                    <div class="tips-text">
                      1. 可通过北海市房地产交易管理网 (<a href="http://www.bhsfdcjygl.com/" target="_blank" class="bh-link">点此跳转验证</a>) “办事大厅”——“业务查询”板块核实房源核验码。<br>
                      2.可通过查看房屋权属证明或北海房管云APP进一步查看房屋详情。<br>
                      3.如该房源属于政策性住房（包括经济适用房、房改房等），需到相关部门办理上市审批手续后方可进行交易。<br>
                      4.产权、查封及抵押等登记状态以不动产数据为准！
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <!-- 表格外落款 -->
          <div class="outside-sign">
             北海市房地产交易中心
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
      // 修改 2: 添加 isLoading 状态变量
      isLoading: false, 
      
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
    // 这里保留原来的 loading，如果你想完全用自己的 loading，可以注释掉下面这行
    // this.$loading.show(); 
    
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
      // 错误时也要关闭 loading
      this.isLoading = false; 
      this.$loading.hide(); // 关闭可能的全局loading
      this.$confirm("未查询到相关结果", [{ text: "知道了" }]);
    },
    selectCont() {
      // 修改 3: 请求开始前开启 loading
      this.isLoading = true;
   

      this.$http
        .get("/query/query/adi/house?ywbh=" + this.$route.query.ywbh)
        .then((res) => {
          // 修改 3: 请求成功后关闭 loading
          this.isLoading = false;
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
          // 修改 3: 请求失败也要关闭 loading
          this.isLoading = false;
          this.$loading.hide();
          this.handleError();
        });
    }
  },
};
</script>

<style scoped>
/* =========================================
   修改 4: 新增 Loading 样式
   ========================================= */
.page-loading-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #ffffff; /* 纯白背景，遮挡底部内容 */
  z-index: 10000; /* 确保在最上层 (高于水印) */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3; /* 浅灰色背景圆环 */
  border-top: 4px solid #1976d2; /* 蓝色旋转部分 */
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

.loading-text {
  color: #666;
  font-size: 14px;
  font-family: sans-serif;
  letter-spacing: 1px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* =========================================
   原有样式保持不变
   ========================================= */
.content-box {
  position: absolute;
  top: -60px;
  left: 0;
  width: 100%;
  height: calc(100% + 60px);
  overflow: hidden; 
  z-index: 100;
  background: #fff;
}

.full-screen-container {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding-top: 20px; 
  padding-bottom: 20px;
  padding-left: 20px;
  padding-right: 20px;
  display: flex;
  flex-direction: column;
}

.wrap-card {
  flex: 1; 
  width: 100%;
  box-shadow: none !important;
  border-radius: 0 !important;
  display: flex;
  flex-direction: column;
  background: #fff;
}

/* 北海样式 */
.beihai-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  font-family: "SimSun", "Songti SC", serif;
}

.beihai-flex-table {
  flex: 1; 
  display: flex;
  flex-direction: column;
  border-top: 2px solid #000;
  border-left: 2px solid #000;
  color: #000;
}

.bh-row { display: flex; width: 100%; border-bottom: 1px solid #000; }
.title-row { flex: 1.2; border-bottom: 1px solid #000; }
.data-row { flex: 1; }
.tips-row { flex: 4; border-bottom: 2px solid #000; }

.bh-cell {
  border-right: 1px solid #000;
  display: flex;
  align-items: center; 
  padding: 0 6px; 
  font-size: clamp(12px, 1.7vh, 16px);
  line-height: 1.3;
  word-break: break-all;
}
.bh-cell:last-child { border-right: 2px solid #000; }

.full-width { width: 100%; }
.label-cell { 
  width: 40%;
  justify-content: flex-start; 
  font-weight: bold;
  background-color: #fff;
}
.value-cell { width: 60%; justify-content: flex-start; }
.center-text { justify-content: center; text-align: center; }
.title-text { font-weight: bold; font-size: clamp(18px, 2.5vh, 22px); letter-spacing: 1px; }

.tips-cell-inner {
  flex-direction: column; 
  justify-content: flex-start; 
  align-items: flex-start;
  padding: 12px 10px;
}

.tips-content-wrapper { width: 100%; }
.tips-title { font-weight: bold; font-size: clamp(13px, 1.8vh, 16px); margin-bottom: 0.5vh; }
.tips-text { font-size: clamp(12px, 1.6vh, 14px); line-height: 1.5; text-align: justify; }

.outside-sign {
  width: 100%;
  text-align: center;
  font-weight: bold;
  font-size: clamp(18px, 2.5vh, 24px); 
  letter-spacing: 2px;
  padding-top: 15px; 
  padding-bottom: 5px;
}

.bh-link { color: #1976d2; text-decoration: underline; font-weight: bold; cursor: pointer; }
.font-bold { font-weight: bold; }

/* 水印与杂项 */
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