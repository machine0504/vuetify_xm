<template>
  <div class='content-box'>
    <!-- ================== 水印层 (仅北海显示) ================== -->
    <!-- pointer-events-none 确保点击穿透，background-size 适配手机屏幕密度 -->
    <div v-if="versionType.indexOf('北海') >= 0" class="watermark-overlay"></div>

    <v-container>
      <!-- v-card 样式调整：去除阴影，使其更像一张纸/文档 -->
      <v-card style="padding-bottom: 10px; box-shadow: none;" class="wrap" v-if="!show">
        
        <!-- ########################################################
             重庆版本布局 (保持原有逻辑不变)
             ######################################################## -->
        <div v-if="versionType.indexOf('北海') < 0">
          <div class="card-div">
            <img src="../../assets/bdcselect.png" alt="" height="100" width="100" />
          </div>
          <div class="card-span">
            <span v-if="versionType.indexOf('重庆')>=0" style="display: block; font-size: 18px; font-weight: 500">该信息在重庆不动产登记库中真实存在</span>
          </div>
          <div class="card-cont">
            <div style="title">
              <span style="color:#5fc5d5;display: block;height: 40px;line-height: 40px;margin-left:2.5%;">{{ qzh }}</span>
            </div>
            <table class="table" cellspacing="0" cellpadding="0">
              <tr>
                <td class="zd">房源核验码</td>
                <td class="val">{{ showObj.code&&showObj.code!=''?showObj.code:'/'}}</td>
              </tr>
              <tr>
                <td class="zd">抵押情况</td>
                <td class="val">{{ showObj.sfdy&&showObj.sfdy!=''?showObj.sfdy:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">限制情况</td>
                <td class="val">{{ showObj.sfcf&&showObj.sfcf!=''?showObj.sfcf:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">租赁情况</td>
                <td class="val">{{ showObj.sfzl&&showObj.sfzl!=''?showObj.sfzl:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">是否居住</td>
                <td class="val">{{ showObj.sfjz&&showObj.sfjz!=''?showObj.sfjz:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">建筑面积</td>
                <td class="val">{{ showObj.jzmj&&showObj.jzmj!=''?showObj.jzmj:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">规划用途</td>
                <td class="val">{{showObj.ghyt&&showObj.ghyt!=''?showObj.ghyt:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">房屋坐落</td>
                <td class="val">{{showObj.zl&&showObj.zl!=''?showObj.zl:'/' }}</td>
              </tr>
              <tr v-if="showObj.gpcyry!=''">
                <td class="zd">核验主体</td>
                <td class="val">{{showObj.gpcyry&&showObj.gpcyry!=''?showObj.gpcyry:'/' }}</td>
              </tr>
              <tr v-if="showObj.gpcyry!=''&& showObj.jjjg!=''">
                <td class="zd">挂牌机构</td>
                <td class="val">{{ showObj.jjjg&&showObj.jjjg!=''?showObj.jjjg:'/' }}</td>
              </tr>
              <tr>
                <td class="zd">发布平台/网站</td>
                <td class="val">渝快住</td>
              </tr>
            </table>
          </div>
        </div>

        <!-- ########################################################
             北海版本布局 (Excel 表格样式 + 水印)
             ######################################################## -->
        <div v-else class="beihai-wrap">
          <table class="beihai-table" cellspacing="0" cellpadding="0">
            <!-- 1. 标题行 -->
            <thead>
              <tr>
                <td colspan="2" class="bh-title">{{ywxlxh!='80037'?'出租房源核验详情':'出售房源核验详情'}}</td>
              </tr>
            </thead>
            
            <!-- 2. 数据主体 -->
            <tbody>
              <tr>
                <td class="bh-label">房源核验码编号</td>
                <!-- 业务编号拼接 CSHY 前缀 -->
                <td class="bh-val font-bold">{{ ywbh ? 'CSHY' + ywbh : '/' }}</td>
              </tr>
              <tr>
                <td class="bh-label">房屋坐落</td>
                <td class="bh-val">{{ showObj.zl || '/' }}</td>
              </tr>
              <tr>
                <td class="bh-label">建筑面积 (㎡)</td>
                <td class="bh-val">{{ showObj.jzmj || '/' }}</td>
              </tr>
              <tr>
                <td class="bh-label">套内建筑面积 (㎡)</td>
                <td class="bh-val">{{ showObj.tnjzmj || '/' }}</td>
              </tr>
              <tr>
                <td class="bh-label">规划用途</td>
                <td class="bh-val">{{ showObj.ghyt || '/' }}</td>
              </tr>
              <tr>
                <td class="bh-label">产权登记</td>
                <td class="bh-val">已办证</td>
              </tr>
              <tr>
                <td class="bh-label">查封登记</td>
                <td class="bh-val">{{ showObj.sfcf && showObj.sfcf !== '无' ? showObj.sfcf : '无' }}</td>
              </tr>
              <tr>
                <td class="bh-label">抵押登记</td>
                <td class="bh-val">{{ showObj.sfdy && showObj.sfdy !== '无' ? showObj.sfdy : '无' }}</td>
              </tr>
              <tr>
                <td class="bh-label">租赁备案</td>
                <td class="bh-val">{{ showObj.sfzl && showObj.sfzl !== '无' ? showObj.sfzl : '无' }}</td>
              </tr>
              <tr>
                <td class="bh-label">核验主体</td>
                <td class="bh-val">
                  <!-- 逻辑：优先显示机构名称，没有则显示个人名称 -->
                  {{ showObj.jjjg ? showObj.jjjg : (showObj.gpcyry || '个人自行核验') }}
                </td>
              </tr>
              <tr>
                <td class="bh-label">扫码查询时间</td>
                <td class="bh-val">{{ cksj }}</td>
              </tr>
              <tr>
                <td class="bh-label">核验码状态</td>
                <td class="bh-val">{{ sfyx }}</td>
              </tr>
              
              <!-- 3. 底部提示与落款 -->
              <tr>
                <td colspan="2" class="bh-tips-td">
                  <div class="bh-tips-box">
                    <div>
                      <div class="bh-tips-title">温馨提示：</div>
                      <div class="bh-tips-content">
                        1. 可通过北海市房地产交易管理网 (http://www.bhsfdcjygl.com/) 办事大厅栏目业务查询板块核实上述核验码真伪；<br>
                        2. 如该房源属于政策性住房（包括经济适用房、房改房等），需到相关部门办理上市审批手续后方可进行交易；<br>
                        3. 产权、查封及抵押等登记状态均以不动产数据为准！
                      </div>
                    </div>
                    <!-- 底部中心署名 -->
                    <div class="bh-footer-center">
                      北海市房地产交易中心
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </v-card>
    </v-container>
  </div>
</template>

<script>
/*eslint-disable*/
export default {
  name: 'queryCqHouse',
  data() {
    return {
      // 基础数据
      valid: true,
      rules: [(v) => !!v || "不能为空"],
      show: true, // loading状态控制
      showObj: {}, // 详情数据对象
      
      // 版本控制
      versionType: window.baseConfig.versionType,
      
      // 北海特有字段
      cksj: null, // 查验时间
      ywbh: this.$route.query.ywbh || '', // 业务编号
      sfyx: '有效',
      ywxlxh: this.$route.query.ywxlxh+'' || '',
    };
  },
  mounted() {
    this.cksj = '';
    this.$loading.show();
    
    // 生成当前时间，格式：YYYY/MM/DD H:mm:ss
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()); // 仿截图：小时不补0 (如果需要补0请加 padStart)
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    
    this.cksj = `${year}/${month}/${day} ${hour}:${minute}:${second}`;

    try {
      this.selectCont();
    } catch (e) {
      this.$loading.hide();
      this.handleError();
    }
  },
  methods: {
    // 统一错误处理
    handleError() {
      this.$confirm("未查询到相关结果", [{ text: "知道了" }]);
    },
    
    // 查询数据详情
    selectCont() {
      this.$loading.show()
      this.$http
        .get("/query/query/adi/house?ywbh=" + this.$route.query.ywbh)
        .then((res) => {
          this.$loading.hide();
          if (res) {
            this.show = false;
            // 逻辑：如果备注包含'无效'，则标记状态为无效并弹窗
            if (res.bz && res.bz.indexOf('无效') >= 0) {
              this.sfyx = '无效';
              this.$confirm("该房源核验码已无效或已下架！", [{ text: "知道了" }]);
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
   全局容器与滚动设置
   ========================================= */
.content-box {
  position: absolute;
  top: -60px; /* 配合原项目的头部高度 */
  left: 0;
  width: 100%;
  height: calc(100% + 60px);
  overflow-y: auto;
  overflow-x: hidden;
  z-index: 100;
  background: #fff;
  -webkit-overflow-scrolling: touch; /* iOS 滚动回弹效果 */
}
/* 隐藏滚动条 */
.content-box::-webkit-scrollbar {
  width: 0;
}

.wrap {
  background: #fff; /* 统一背景色 */
}

/* =========================================
   重庆版本样式 (保留原样)
   ========================================= */
.card-div {
  width: 100%;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.card-span {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 20px;
}
.card-cont {
  width: 95%;
  margin: 2.5%;
  background-color: #fff;
}
.table {
  border: 1px solid gray;
  width: 95%;
  margin: 0 2.5%;
}
.table tr { height: 60px; width: 100%; }
.table td { border: 1px solid gray; }
.zd { width: 30%; text-align: center; background-color: #f3f4f6; font-weight: 500; color: #000; }
.val { width: 70%; text-align: center; font-weight: 500; color: #000; }


/* =========================================
   北海版本专属样式 (核心优化)
   ========================================= */

/* 1. 水印样式 - 针对手机端优化 */
.watermark-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999;
  pointer-events: none; /* 关键：允许点击穿透 */
  
  /* 使用 SVG Data URI 生成文字图片，比 PNG 更清晰且体积小 */
  /* 文字颜色：rgba(0,0,0,0.15) 浅灰色，旋转 -45 度 */
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg width='240' height='240' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='50%25' font-size='18' font-family='SimSun, Serif' fill='rgba(0, 0, 0, 0.15)' transform='rotate(-45 120 120)' text-anchor='middle' dominant-baseline='middle' font-weight='bold'%3E北海市房地产交易中心%3C/text%3E%3C/svg%3E");
  
  /* 控制水印密度：间距适中 */
  background-size: 180px 180px; 
  background-repeat: repeat;
}

/* 2. 表格容器 */
.beihai-wrap {
  width: 100%;
  padding: 10px 8px; /* 两侧留白，防止紧贴屏幕边缘 */
  background: #fff;
  box-sizing: border-box;
}

/* 3. 表格主体 - 严格复刻 Excel 风格 */
.beihai-table {
  width: 100%;
  border-collapse: collapse; /* 合并边框 */
  /* 使用衬线体/宋体，更像正式公文 */
  font-family: "SimSun", "Songti SC", "Times New Roman", serif;
  color: #000;
  border: 2px solid #000; /* 外边框：粗黑线 */
  table-layout: fixed; /* 固定布局，控制列宽 */
}

/* 单元格通用设置 */
.beihai-table td {
  border: 1px solid #000; /* 内边框：细黑线 */
  padding: 12px 6px;      /* 内边距：上下宽，左右窄 */
  font-size: 15px;        /* 手机端正文大小 */
  line-height: 1.4;
  vertical-align: middle;
  word-wrap: break-word;  /* 允许长单词换行 */
}

/* 标题行 */
.bh-title {
  text-align: center;
  font-weight: bold;
  font-size: 20px;
  padding: 15px 0 !important;
  letter-spacing: 1px;
  /* 标题下划线通常是细线，如果需要粗线可改为 2px */
  border-bottom: 1px solid #000; 
}

/* 左侧：字段名 */
.bh-label {
  width: 36%; /* 左右比例约 3.6:6.4 */
  text-align: left;
  font-weight: bold;
  background-color: #fff;
  padding-left: 8px !important; /* 左对齐缩进 */
}

/* 右侧：字段值 */
.bh-val {
  width: 64%;
  text-align: left;
  padding-left: 8px !important;
  /* 强制打断长文本（如URL或长编号），防止撑破表格 */
  word-break: break-all; 
}
.font-bold {
  font-weight: bold;
}

/* 4. 温馨提示区域 */
.bh-tips-td {
  padding: 15px 10px !important;
  vertical-align: top;
  height: 240px; /* 给足够的高度容纳文字和底部落款 */
  position: relative; 
}

.bh-tips-box {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* 内容置顶，落款置底 */
}

.bh-tips-title {
  font-weight: bold;
  font-size: 15px;
  margin-bottom: 8px;
}

.bh-tips-content {
  font-size: 13px;
  line-height: 1.6;
  text-align: justify; /* 两端对齐，排版更整齐 */
  word-break: break-all;
}

/* 底部中心署名 */
.bh-footer-center {
  width: 100%;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  margin-top: 20px;
  margin-bottom: 5px;
  letter-spacing: 1px;
  font-family: "SimSun", "Songti SC", serif;
}

/* 针对超小屏手机 (iPhone SE等) 的微调 */
@media screen and (max-width: 350px) {
  .beihai-table td {
    font-size: 13px;
    padding: 8px 4px;
  }
  .bh-title {
    font-size: 18px;
  }
  .bh-footer-center {
    font-size: 16px;
  }
}
</style>