<template>
  <div>
    <v-row class="wrap">
      <v-col :cols="cols" class="content">
        <div class="search">
          <v-text-field
            placeholder="请输入关键词搜索"
            filled
            rounded
            dense
            background-color="#fff"
            color="#ccc"
            prepend-inner-icon="mdi-cloud-search-outline"
            class="search-text"
          ></v-text-field>
          <button class="search-btn">搜索</button>
        </div>
        <div class="tab-list">
          <v-tabs
            fixed-tabs
            next-icon="mdi-arrow-right-bold-box-outline"
            prev-icon="mdi-arrow-left-bold-box-outline"
            show-arrows
          >
            <v-tabs-slider color="#2E8EFF"></v-tabs-slider>
            <v-tab
              v-for="(item, k) in tab_items"
              :key="k"
              @click="selectTab(item)"
            >
              {{ item }}
            </v-tab>
          </v-tabs>
        </div>
        <div class="yw-list" v-for="(yw,m) in yw_items" :key="m">
          <div class="yw-title">
            <div class="ywmc">{{yw.ywmc}}</div>
            <div class="ywzt">{{yw.ywzt}}</div>
          </div>
          <div class="yw-ywbh">
            <v-icon color="#2E8EFF" class="icon" style="display:block">mdi-microsoft-xbox-controller-menu</v-icon>
            <span style="display:block" class="span">业务编号:{{yw.ywbh}}</span>
          </div>
          <div class="yw-zl">
            <v-icon color="#2E8EFF" class="icon" style="display:block">mdi-map-marker</v-icon>
            <span style="display:block" class="span">坐落:{{yw.ywzl}}</span>
          </div>
          <div class="yw-cjsj">
            <span style="display:block" class="span">创建时间:{{yw.cjsj}}</span>
          </div>
          <div class="yw-cz">
            <button v-for="(btn,i) in yw_cz_btns" :key="i" class="btn" :style="{'color':btn.color?btn.color:'#333333'}">{{btn.text}}</button>
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
</template>
<script>
export default {
  data() {
    return {
      cols: 8,
      tab_items: ['全部', '委托', '发布', '网签', '监管'],
      yw_items: [
        {
            ywmc:'存量房转移',
            ywzt:'申请中',
            ywbh:'2022122600001',
            ywzl:'四川省成都市龙泉驿区龙泉街道北泉路',
            cjsj:'2022-12-26 15:30:25'
        },
        {
            ywmc:'存量房抵押',
            ywzt:'受理中',
            ywbh:'2022122600002',
            ywzl:'四川省成都市龙泉驿区龙泉街道北泉路',
            cjsj:'2022-12-26 15:30:25'
        },
        {
            ywmc:'现房买卖',
            ywzt:'审批中',
            ywbh:'2022122600003',
            ywzl:'四川省成都市龙泉驿区龙泉街道北泉路',
            cjsj:'2022-12-26 15:30:25'
        }
      ],
      yw_cz_btns:[
        {text:'进度'},{text:'详情'},{text:'删除',color:'#F23F52'}
      ]
    }
  },
  created() {
    if (document.body.clientWidth < 1000) {
      this.cols = 12
    }
  },
  methods: {
    //选择tab
    selectTab(tab) {
      console.log(tab)
    },
  },
}
</script>
<style lang="scss" scoped>
.wrap {
  width: 100vw;
  min-height: 100vh;
  height: auto;
  background: #f2f2f2;
  display: flex;
  justify-content: center;
  margin: 0px;
  //   padding: 8px 16px 0 16px;
  .content {
    // background: red;
    .search {
      display: flex;
      width: 100%;
      .search-text {
        width: 90%;
      }
      .search-btn {
        margin-left: 20px;
        width: calc(10% - 20px);
        min-width: 100px;
        height: 40px;
        background: #2e8eff;
        border-radius: 20px;
        color: #fff;
      }
    }
    .tab-list {
      margin-bottom: 12px;
    }
    .yw-list {
      width: 100%;
      height: auto;
      background: #fff;
      border-radius: 8px;
      margin-bottom: 12px;
      padding: 16px;
      .yw-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
        .ywmc {
          font-size: 20px;
          font-weight: 500;
          color: #333333;
          font-family: PingFang SC-Bold;
        }
        .ywzt {
          color: #ff4a1b;
          font-size: 14px;
        }
      }
      .yw-ywbh{
        display: flex;
        align-items: center;
        .span{
            color: #333333;
            margin-left: 12px;
        }
      }
      .yw-zl{
        display: flex;
        align-items: center;
        margin-bottom: 16px;
        .span{
            color: #333333;
            margin-left: 12px;
        }
      }
      .yw-cjsj{
        display: flex;
        justify-content: flex-end;
        margin-bottom: 16px;
        .span{
            color: #cccccc;
        }
      }
      .yw-cz{
        display: flex;
        justify-content: flex-end;
        .btn{
            width: 60px;
            height: 30px;
            border-radius: 15px;
            background: #fff;
            border: 1px solid #CFCFCF;
            margin-left: 16px;
        }
      }
    }
  }
}
</style>