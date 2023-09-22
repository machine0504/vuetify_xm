<template>
    <v-container fluid>
    <div class="bit-title">
        <bit-title title="幢筛选"></bit-title>
    </div>
    <v-col cols="12" class="py-2">
        <bit-input label="幢坐落" v-model="zl" placeholder="支持模糊查询" clearable></bit-input>
    </v-col>
    <v-col cols="12" class="py-2">
        <bit-input label="幢登记单元代码" v-model="hdjdydm" clearable></bit-input>
    </v-col>
    <v-col class="py-0 d-flex justify-space-around" cols="12">
        <v-btn style="margin-left: 1%;" color="mr-4 green darken-3" dark @click="ziyuanFresh">查询</v-btn>
    </v-col>
    <div class="bit-title">
        <bit-title title="幢列表">
        </bit-title>
    </div>
    <div v-if="ziyuanLoadSt != 'success'">
        <v-card min-height="250px">
        <v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
        <v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
        </v-card>
    </div>
        <div v-if="ziyuanLoadSt == 'success'">
          <v-card v-show="!selectedFjzy||selectedFjzy===item.zxh" class="mb-6 blue lighten-5" v-for="(item, index) in ziyuanItems" :key="index">
            <v-card-text class="py-0">
              <v-checkbox v-if="'hb_tx' == ywdy" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
              <v-checkbox v-if="plzxChoose" v-model="item.checked" class="ctt_zy_checkbox" @change="checkboxBt(item,$event)"></v-checkbox>
              <v-row>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
                </v-col>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input label="建筑面积" v-model="item.jzmj" suffix="㎡" disabled></bit-input>
                </v-col>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input label="幢坐落" v-model="item.zl" auto-grow disabled></bit-input>
                </v-col>
              </v-row>
            </v-card-text>
            <v-card-actions class="d-flex justify-space-around">
              <v-btn v-if="'xj_tx' == ywdy" color="primary" @click="zyDetail(item)">
                详情
              </v-btn>
            </v-card-actions>
          </v-card>
          <v-card v-if="ziyuanItems.length == 0">
            <bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
          </v-card>
        </div>
      <v-btn  color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="detail()">
        新建
      </v-btn>
    </v-container>
  </template>
  
  <script>
  export default {
    data: () => ({
      zl: null,
      hdjdydm: null,
      zxh: null,
      zxhold: null,
      ywxh: null,
      ywdl: null,
      selectedFjzy: null,
      ziyuanLoadSt: '',
      yewuLoadSt: '',
      yewuItems: [],
      ziyuanItems: [],
      selectedItems: [],
      zxhItems: [],
      zxhchange: false,
      ywdy: '',
      click_item: {},
      dialog: {
        flag: false
      },
      versionType: window.baseConfig.versionType,
      title:''
    }),
    created() {
     this.setTitle()
      
    },
    computed: {},
    methods: {
      setTitle() {
        this.title = '户新建'
      },
      //业务待处理列表
      yewuFresh() {
      },
      detail(){},
   
    
    }
  }
  </script>
  
  <style lang="scss" scoped>
  .modules-content {
    margin: 8px auto;
    position: relative;
  }
  .zj-title {
    padding: 0 10px;
    color: #999;
  }
  .add-btn {
    min-width: initial !important;
    padding: 0 !important;
  }
  .del-btn {
    position: absolute;
    right: 5px;
    top: 2px;
    z-index: 1;
    min-width: initial !important;
    padding: 0 !important;
  }
  </style>