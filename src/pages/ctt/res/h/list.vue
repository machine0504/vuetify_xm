<template>
  <v-container fluid>
    <!-- 业务处理区 -->
    <div class="bit-title">
      <bit-title :title="$CT.TITLE_YWCL">
        <template slot="btn">
          <v-btn depressed text color="primary" @click="yewuFresh">
            <v-icon size="18">mdi-refresh</v-icon>
            <span style="line-height: 20px;">刷新</span>
          </v-btn>
        </template>
      </bit-title>
    </div>
    <div v-if="yewuLoadSt != 'success'">
      <v-card min-height="250px">
        <v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
        <v-skeleton-loader class="mb-6" type="article, actions"></v-skeleton-loader>
      </v-card>
    </div>
    <div v-if="yewuLoadSt == 'success'">
      <v-card class="mb-6 orange lighten-5" v-for="(item, index) in yewuItems" :key="index">
        <!-- <v-btn class="del-btn" depressed text color="error" @click="shanchu(item)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn> -->
        <v-card-text class="py-0">
          <v-row>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input label="业务编号" v-model="item.ywbh" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务名称" v-model="item.llywmc" disabled></bit-input>
            </v-col>
            <!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input label="单元" v-model="item.dy" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input label="室号/部位" v-model="item.fh" disabled></bit-input>
						</v-col> -->
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="d-flex justify-space-around">
          <v-btn v-if="item.zt == 0 && item.hdwzh == '首活动'" color="primary" @click="shanchu(item)">{{$CT.CLEAN}}</v-btn>
          <v-btn v-if="item.hdwzh != '首活动'" color="primary" @click="shenpi(item, 'back')">{{$CT.BACK}}</v-btn>
          <v-btn v-if="item.zt == 0" color="primary" @click="shenpi(item, 'submit')">{{$CT.SUBMIT}}</v-btn>
          <v-btn color="primary" @click="detail(item)">{{$CT.DETAIL}}</v-btn>
          <v-btn color="primary" @click="$ctt_goYwrz($router,item)">{{$CT.YWRZ}}</v-btn>
        </v-card-actions>
      </v-card>
      <v-card v-if="yewuItems.length == 0">
        <bit-empty :tip="$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
      </v-card>
    </div>
    <!-- 可操作的资源列表(新建、注销、变更、拆分、合并) -->
    <template v-if="ywdy.substring(ywdy.length-2) == 'tx'">
      <div class="bit-title">
        <bit-title title="户筛选"></bit-title>
      </div>
      <v-col cols="12" class="py-2">
        <bit-select label="幢坐落" v-model="zxh" :items="zxhItems" @change="zxhQuery()" item-text="zl" item-value="zxh"></bit-select>
      </v-col>
      <v-col cols="12" class="py-2">
        <bit-input label="户坐落" v-model="zl" placeholder="支持模糊查询" clearable></bit-input>
      </v-col>
      <v-col cols="12" class="py-2">
        <bit-input label="户不动产单元号" v-model="hdjdydm" clearable></bit-input>
      </v-col>
      <v-col class="py-0 d-flex justify-space-around" cols="12">
        <v-btn style="margin-left: 1%;" color="mr-4 green darken-3" dark @click="ziyuanFresh">查询</v-btn>
      </v-col>
      <div class="bit-title">
        <bit-title title="户列表">
          <template slot="btn" v-if="'zx_tx' == ywdy">
            <v-btn color="primary" v-if="!plzxChoose" @click="plzxChoose=true">
              批量注销
            </v-btn>
            <v-btn color="primary" style="margin-right:20px;" v-if="plzxChoose" @click="plzxChoose=false">
              取消
            </v-btn>
            <v-btn color="primary" v-if="plzxChoose" @click="multipleCancel">
              注销
            </v-btn>
          </template>
          <template slot="btn" v-if="'bg_tx' == ywdy">
            <v-btn color="primary" v-if="!plzxChoose" @click="plzxChoose=true">
              批量变更
            </v-btn>
            <v-btn color="primary" style="margin-right:20px;" v-if="plzxChoose" @click="plzxChoose=false">
              取消
            </v-btn>
            <v-btn color="primary" v-if="plzxChoose" @click="multipleChange">
              变更
            </v-btn>
          </template>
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
              <!-- <v-col cols="12" sm="12" md="6" lg="4">
								<bit-input label="户序号" v-model="item.hxh" disabled></bit-input>
							</v-col> -->
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input label="建筑面积" v-model="item.jzmj" suffix="㎡" disabled></bit-input>
              </v-col>
              <!-- <v-col cols="12">
								<bit-input label="幢坐落" v-model="item.zhzl" auto-grow disabled></bit-input>
							</v-col> -->
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input label="户坐落" v-model="item.zl" auto-grow disabled></bit-input>
              </v-col>
            </v-row>

          </v-card-text>
          <v-card-actions class="d-flex justify-space-around">
            <v-btn v-if="'zx_tx' == ywdy" color="primary" @click="goCancel(item)">
              注销
            </v-btn>
            <v-btn v-if="'bg_tx' == ywdy" color="primary" @click="goChange(item)">
              变更
            </v-btn>
            <v-btn v-if="'cf_tx' == ywdy" color="primary" @click="goSplit(item)">
              拆分
            </v-btn>
            <v-btn v-if="'xj_tx' == ywdy" color="primary" @click="zyDetail(item)">
              详情
            </v-btn>
          </v-card-actions>
        </v-card>
        <v-card v-if="ziyuanItems.length == 0">
          <bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
        </v-card>
      </div>
    </template>
    <v-btn v-if="'xj_tx' == ywdy" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="detail()">
      新建
    </v-btn>
    <v-btn v-if="'hb_tx' == ywdy" color="blue darken-3" class="btn_fab_r_2" fab fixed dark right bottom @click="goMerge()">
      合并
    </v-btn>
    <div v-if="dialog.flag">
      <bit-res-txyj :click_item="click_item" @doFresh="doFresh" :dialog="dialog" width="80%"></bit-res-txyj>
    </div>
  </v-container>
</template>

<script>
import Vue from 'vue';
import {
  zy_querySfql,
  zy_querybycjrdwmc,
  zyyw_querylistBydwmc,
  zy_querybycjrdwmc_all,
  zyChange
} from '@/apis/ctt-yw/zy.js'
import axios from 'axios'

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
    plzxChoose: false
  }),
  created() {
    this.$getTop()
    console.log("户新建", Vue.prototype.if_entered_detail)
    this.ywdl = this.$route.query.ywdl;
    this.ywxh = this.$route.query.ywxh;
    this.ywdy = this.$route.query.ywdy;
    this.setTitle()
    if ('xj_tx' == this.ywdy && Vue.prototype.if_entered_detail != true && this.$CT.ADD_GO_DETAIL) {//没有进入过详情界面
      this.$bit.router.push('/ctt/res/h/yw/detail', {
        ywdy: this.ywdy,
        ywdl: this.ywdl,
        ywxh: this.ywxh
      }, true)
    } else {
      //进入过了，这里再次重置
      Vue.prototype.if_entered_detail = false;
      this.yewuFresh()
      // 初始化筛选区域的下拉框幢数据
      zy_querybycjrdwmc_all('zh1').then(res => {
        for (let i in res.rows) {
          res.rows[i].zxh += ''
        }
        this.zxhItems = res.rows
        // this.ziyuanFresh()
      })
    }
  },
  computed: {},
  methods: {
    setTitle() {
      if ('bg_tx' == this.ywdy) {
        this.$setAppBar("户变更填写")
      } else if ('bg_sh' == this.ywdy) {
        this.$setAppBar("户变更审核")
      } else if ('zx_tx' == this.ywdy) {
        this.$setAppBar("户注销填写")
      } else if ('zx_sh' == this.ywdy) {
        this.$setAppBar("户注销审核")
      } else if ('xj_tx' == this.ywdy) {
        this.$setAppBar("户新建填写")
      } else if ('xj_sh' == this.ywdy) {
        this.$setAppBar("户新建审核")
      } else if ('cf_tx' == this.ywdy) {
        this.$setAppBar("户拆分填写")
      } else if ('cf_sh' == this.ywdy) {
        this.$setAppBar("户拆分审核")
      } else if ('hb_tx' == this.ywdy) {
        this.$setAppBar("户合并填写")
      } else if ('hb_sh' == this.ywdy) {
        this.$setAppBar("户合并审核")
      } else {
        this.$setAppBar("户")
      }
    },
    //业务待处理列表
    yewuFresh() {
      zyyw_querylistBydwmc(this.ywxh, 'h', 1, this.$CT.PAGESIZI_YEWU, {
        zt: 0,
        zylx: "h"
      }).then(resp => {
        this.yewuItems = resp.rows
        this.yewuLoadSt = 'success'
      })
    },
    //可操作的资源列表
    ziyuanFresh() {
      if (this.ywdy.substring(this.ywdy.length - 2) == 'tx') {
        let postData = {
          zxh: this.zxh,
          zl: this.zl,
          hdjdydm: this.hdjdydm
        }
        if (this.zxhItems.length > 0 && this.zxhchange == false) {
          postData.zxh = this.zxhItems[0].zxh
        }

        zy_querybycjrdwmc_all('h', postData).then(resp => {
          this.ziyuanItems = resp.rows
          this.ziyuanLoadSt = 'success'
        })
      }
    },
    zxhQuery() {
      if (this.zxhold == this.zxh) {

      } else {
        this.zxhold = this.zxh
        this.ziyuanFresh()
        this.zxhchange = true
      }
    },
    //过滤资源信息
    checkboxBt(_item, checkbox) {
      if (checkbox) {
        this.selectedFjzy = _item.zdxh
      } else {
        if (this.checkItemNum().length < 1) {
          this.selectedFjzy = null
        }
      }
    },
    //返回ziyuanItems中选中的数据
    checkItemNum() {
      let arr = []
      for (let i of this.ziyuanItems) {
        if (i.checked) {
          arr.push(i)
        }
      }
      return arr
    },
    //审批
    shenpi(item, handle) {
      this.click_item = item;
      this.click_item.handle = handle;
      this.dialog.flag = true;
    },
    doFresh(flag) {
      if (flag) {
        this.yewuFresh();
      }
    },
    //业务删除
    shanchu(item) {
      this.$ctt_deleteYw("h", item.ywbh, () => { this.yewuFresh(); this.ziyuanFresh() });
    },
    // 详情
    detail(_item) {
      if (_item) {
        if ('hb_tx' == this.ywdy || 'hb_sh' == this.ywdy) {//合并
          this.$bit.router.push('/ctt/res/h/merge', {
            ywdy: this.ywdy,
            ywbh: _item.ywbh,
            ywdl: this.ywdl,
            ywxh: this.ywxh,
          }, true)
        } else if ('cf_tx' == this.ywdy || 'cf_sh' == this.ywdy) {//拆分
          this.$bit.router.push('/ctt/res/h/split', {
            ywdy: this.ywdy,
            ywbh: _item.ywbh,
            ywdl: this.ywdl,
            ywxh: this.ywxh,
          }, true)
        } else if ('bg_tx' == this.ywdy || 'bg_sh' == this.ywdy) {//变更
          this.$bit.router.push('/ctt/res/h/change', {
            ywdy: this.ywdy,
            ywbh: _item.ywbh,
            ywdl: this.ywdl,
            ywxh: this.ywxh,
          }, true)
        } else {
          if (this.versionType.indexOf('汉中') != -1 && _item.llywmc.indexOf('户新建') != -1) {
            this.$bit.router.push('/detail_zhxj', { ywbh: _item.ywbh, ywxh: _item.ywxh })
          } else {
            this.$bit.router.push('/ctt/res/h/yw/detail', {
              ywdy: this.ywdy,
              ywbh: _item.ywbh,
              ywdl: this.ywdl,
              ywxh: this.ywxh,
            }, true)
          }
        }
      } else {
        this.$bit.router.push('/ctt/res/h/yw/detail', {
          ywdy: this.ywdy,
          ywdl: this.ywdl,
          ywxh: this.ywxh
        }, true)
      }
    },
    zyDetail(_item) {
      this.$bit.router.push('/ctt/res/h/detail', {
        type: 'zyxx',
        ywdy: this.ywdy,
        ywxh: this.ywxh,
        hxh: _item.hxh
      }, true)
    },
    //注销
    goCancel(_item) {
      console.log('打印待注销数据:', _item)
      this.$zy_querySfql("h", _item).then(resp => {
        this.$bit.router.push('/ctt/res/h/yw/detail', {
          ywdy: this.ywdy,
          ywdl: this.ywdl,
          ywxh: this.ywxh,
          hxh: _item.hxh
        }, true)
      });
    },
    //批量注销
    multipleCancel() {
      const data = this.ziyuanItems.filter(item => item.checked)
      console.log('打印待注销数据:', data)
      this.$zy_querySfql("h", data).then(resp => {
        this.$bit.router.push('/ctt/res/h/yw/detail', {
          ywdy: this.ywdy,
          ywdl: this.ywdl,
          ywxh: this.ywxh,
          hxh: data.map(item => item.hxh)
        }, true)
      });
    },
    //变更
    goChange(_item) {
      console.log('打印待变更数据:', _item)
      this.$zy_querySfql("h", _item).then(resp => {
        this.$bit.router.push('/ctt/res/h/change', {
          ywdy: this.ywdy,
          ywxh: this.ywxh,
          ywdl: this.ywdl,
          item: _item,
        }, true)
      });
    },
    // 批量变更
    multipleChange() {
      const data = this.ziyuanItems.filter(item => item.checked)
      console.log('打印待变更数据:', data)
      axios.all(data.map((item) => {
        return this.$zy_querySfql("h", item).then(resp => {
          let newItem = JSON.parse(JSON.stringify(item))
          newItem.hxh = null
          newItem.fcfht = null
          zyChange("h", {
            ywxh: this.ywdl,
            // ywbh: this.yw_obj.ywbh,
            "hs": [{
              "oldh": [item],
              "h": [newItem],
            }]
          })
        })
      }))
        .then(
          axios.spread(async (...a) => {
            window.location.reload()
          })
        )
    },
    //拆分
    goSplit(_item) {
      this.$zy_querySfql("h", _item).then(resp => {
        this.$bit.router.push("/ctt/res/h/split", {
          ywdy: this.ywdy,
          ywxh: this.ywxh,
          ywdl: this.ywdl,
          item: _item,
        }, true);
      });
    },
    /**
     * 合并
     */
    async goMerge() {
      let selectedItems = this.checkItemNum()
      if (this.$ctt_checkMerge(selectedItems, "h", "zxh")) {
        let haveRight = false;//资源是否有权利
        await this.$zy_querySfql("h", selectedItems).catch(err => {
          haveRight = true;
        });
        if (haveRight) {
          return false;
        }
        this.$store.commit('CTTYw/zy/clearOrigins')
        this.$store.commit('CTTYw/zy/setOrigins', selectedItems)
        this.$bit.router.push('/ctt/res/h/merge', {
          ywdy: this.ywdy,
          ywdl: this.ywdl,
          ywxh: this.ywxh
        }, true)
      }
    },
    query() {
      this.drawer = !this.drawer
      this.yewuFresh()
      this.ziyuanFresh()
    },
    clear() {
      this.zxh = null;
      this.zl = null;
      this.hxh = null;
    }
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