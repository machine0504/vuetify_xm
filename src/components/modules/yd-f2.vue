<template>
  <!-- 已登物 -->
  <div class="modules-div">
    <v-form ref="form_yd_f2" lazy-validation>
      <div class="bit-title">
        <bit-title :title="title">{{ hCountNo > 1 ? `(总套数:${hCountNo})` : '' }} <v-btn v-if="ywdy.hddy.sjywmc == '在建工程抵押'"
            color="primary" @click="houseDrawer = true">修改房屋</v-btn> </bit-title>
      </div>
      <div v-if="ywdy.hddy.sjywmc=='在建工程抵押'">
          <v-row class="pa-0 ma-0" v-for="(item, i) in data.yd_f.zhlist" :key="i + 'loupan'">
            <lpb  :hddy="ywdy.hddy"  :data="$bit.housesGroupFn(item.hlist)" :zl="item.zl" ref="lpb"></lpb>
          </v-row>          
        </div>
      <!-- 宗地 -->
      <!-- <template>
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-1 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="宗地面积"
										suffix="㎡"
										v-model="data.yd_f.zdmj"
									></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="宗地用途" 
										v-model="data.yd_f.tdyt"
									></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template> -->
      <!-- 幢 -->
      <div v-else>
        <template v-if="data.yd_f.zhlist && data.yd_f.zhlist.length > 0">
          <div class="modules-content" v-for="(zh, index) in data.yd_f.zhlist" :key="'index_zh' + index">
            <template v-if="zh.hlist && zh.hlist.length > 0">
              <v-card outlined class="pa-1">
                <v-card outlined class="pa-1 mb-2" v-for="(f, index) in zh.hlist.slice(0, endIndex)"
                  :key="'index_yd_f' + index">
                  <div class="del-btn-div" v-if="false">
                    <v-btn title="移除" class="del-btn" depressed text color="error" @click="delFFn(f)">
                      <v-icon size="36">mdi-minus-circle</v-icon>
                    </v-btn>
                  </div>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!(data.hd.hdjdydmAbled == true && canEdit())"
                          :required="data.hd.hdjdydmAbled == true && canEdit()" auto-grow label="不动产单元号"
                          v-model="f.hdjdydm"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="坐落" v-model="f.zl"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="户型结构" v-model="f.hxjg"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="建筑面积" suffix="㎡" v-model="f.jzmj"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="套内建筑面积" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showSZC()">
                        <bit-input v-if="isStaff == '是'" :disabled="!canEdit()" :required="canEdit()" auto-grow label="所在层"
                          v-model="f.qsc" :rules="formRules.NOEmpty"></bit-input>
                        <bit-input v-else disabled auto-grow label="所在层" v-model="f.qsc"></bit-input>
                      </v-col>
                      <template
                        v-if="versionType.indexOf('北海') != -1 && ywdy.hddy.llywmc.indexOf('期房') != -1 && ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && (ywdy.hddy.hdbgdnr.indexOf('转移') != -1 || ywdy.hddy.hdbgdnr.indexOf('更内容') != -1)">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="装修水平" v-model="f.zxsp"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :disabled="!canCjjgEdit()" :required="f.zxsp && (f.zxsp + '').indexOf('精装') != -1" auto-grow
                            label="装修均价" v-model="f.zxdj" suffix="元/平方米"
                            :rules="(f.zxsp && (f.zxsp + '').indexOf('精装') != -1) ? formRules.moneyRules : []"></bit-input>
                        </v-col>
                      </template>

                      <template
                        v-if="ywdy.hddy.hdczqllb.indexOf('所有权') != -1 && (ywdy.hddy.hdbgdnr.indexOf('转移') != -1 || ywdy.hddy.hdbgdnr.indexOf('更内容') != -1)">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount > 1">
                          <bit-input v-if="isStaff === '是' && $bitconfig.showWY()" :disabled="!canCjjgEdit()"
                            :required="canCjjgEdit()" uppercase auto-grow label="成交价格" v-model="f.cjjg" suffix="万元"
                            :rules="canCjjgEdit() ? nsdjRules() : []"></bit-input>
                          <bit-input v-else :disabled="!canCjjgEdit()" :required="canCjjgEdit()" uppercase auto-grow
                            label="成交价格" v-model="f.cjjg" suffix="元" :rules="canCjjgEdit() ? nsdjRules() : []"></bit-input>
                        </v-col>
                      </template>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-card>
            </template>
          </div>
          <div v-if="endIndex < maxEndIndex"
            style="display: flex;justify-content: center;align-items: center;margin:20px 0 10px;">
            <v-btn color="primary" large @click="endIndexFn">加载更多</v-btn>
          </div>

        </template>
      </div>

    </v-form>
    <div v-if="houseDrawer" class="showHouse">
      <div v-for="zh in xzhlist" :key="zh.lh">
        <lpb :multipleChoice="true" :jzhwzht="zh.jzhwzht" :hddy="ywdy.hddy" @changehouse="changehouse" :data="$bit.housesGroupFn(zh.hlist)"
          :zl="zh.zl" ref="lpb"></lpb>
      </div>
      <div class="house-button">
        <v-btn @click="houseDrawer = false" color="primary">返回详情</v-btn>
        <v-btn @click="hinfochange" style="margin-left: 10px;" color="primary">确认修改</v-btn>
      </div>
    </div>
  </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import lpb from "@/components/modules/lpb.vue";
export default {
  name: 'yd_f2',
  components: { lpb },
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      }
    },
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      }
    },
    title: {
      type: String,
      default: ''
    },
    ywbh: {
      type: [String, Number],
      default: ''
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      }
    },
    notitle: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      formRules,
      hCountNo: 0,
      versionType: window.baseConfig.versionType,
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
      endIndex: 11,
      maxEndIndex: 0,

      houseDrawer: false,
      xzhlist: []
    };
  },
  created() { },
  watch: {},
  mounted() {
    this.gethouseinfo()
    this.data.yd_f.zhlist.forEach(val => {
      this.hCountNo += val.hlist.length;
      this.maxEndIndex = this.maxEndIndex > val.hlist.length ? this.maxEndIndex : val.hlist.length;
    })
    //在建工程抵押修改一下房子
  },
  methods: {

    async endIndexFn() {
      await this.$loading.show();
      this.endIndex += 10;
      let timer = setTimeout(async () => {
        clearTimeout(timer)
        await this.$loading.hide();
      }, 1500)

    },
    reset() {
      this.$refs.form_yd_f2.reset();
    },
    validate() {
      return this.$refs.form_yd_f2.validate();
    },
    canEdit() {
      if (this.ywdy.hddy.sjywmc.indexOf('补证换证') != -1) {
        return false
      }
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else {
          return false;
        }
      } else {
        if (this.isMiddleman == '是') {
          if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
            return false;
          } else {
            return true;
          }
        } else if (this.isStaff == '是') {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
            return true;
          } else {
            return false;
          }
        } else {
          return this.$bit.canEditYDFn(this.data, this.confirm);
        }
      }
    },
    canCjjgEdit() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签' || (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1)) {
        return false;
      } else if (this.confirm.yd_hasty == '是' || this.confirm.jd_hasty == '是') {
        return false;
      } else if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
        return true;
      } else {
        return false;
      }
    },
    //拟售单价和最低限价校验
    nsdjRules() {
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return [];
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签' || (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1)) {
        return [...this.formRules.moneyRules];
      } else {
        if (this.data.yd_f.zhlist[0].hlist[0].nsdj) {
          //吴同20220517-004,规划用途”为“车库等”不需要进行85折的校验。
          if (this.data.yd_f.zhlist[0].hlist[0].zdxj && this.data.yd_f.zhlist[0].hlist[0].ghyt == '住宅') {
            if (this.versionType.indexOf('盐城') != -1) {
              return [...this.formRules.moneyRules, ...this.formRules.zdxjJYbn(this.data.yd_ql.syq[0].cjjg,
                this.data.yd_f.zhlist[0].hlist[0].nsdj,
                this.data.yd_f.zhlist[0].hlist[0].zdxj,
                this.data.yd_f.zhlist[0].hlist[0].jzmj)];
            }
          } else {
            if (this.data.yd_f.zhlist[0].hlist[0].ghyt == '住宅') {
              if (this.versionType.indexOf('盐城') != -1) {
                return [...this.formRules.moneyRules, ...this.formRules.nsdjJYbn(this.data.yd_ql.syq[0].cjjg,
                  this.data.yd_f.zhlist[0].hlist[0].nsdj,
                  this.data.yd_f.zhlist[0].hlist[0].jzmj)];
              } else {
                return [...this.formRules.moneyRules, ...this.formRules.qtjgJYbn(this.data.yd_ql.syq[0].cjjg,
                  this.data.yd_f.zhlist[0].hlist[0].nsdj,
                  this.data.yd_f.zhlist[0].hlist[0].jzmj)];
              }
            } else {
              return [...this.formRules.moneyRules, ...this.formRules.qtjgJYbn(this.data.yd_ql.syq[0].cjjg,
                this.data.yd_f.zhlist[0].hlist[0].nsdj,
                this.data.yd_f.zhlist[0].hlist[0].jzmj)];
            }
          }
        } else {
          return [...this.formRules.moneyRules];
        }
      }
    },
    //删除房
    async delFFn(f) {
      await this.$loading.show();
      if (this.data.yd_f.zhlist.length == 1 && this.data.yd_f.zhlist[0].hlist.length == 1) {

      } else {

      }
      await this.$loading.hide();
    },

    async gethouseinfo() {
      if (this.ywdy.hddy.sjywmc == '在建工程抵押') {
        let searcharr = []
        this.xzhlist = []
        this.data.yd_f.zhlist.forEach(zh => {
          let obh = {
            xmmc: this.data.yd_f.zhlist[0].xmmc,
            xq: this.data.yd_f.zhlist[0].xq,
            xqyh: this.data.yd_f.zhlist[0].xqyh,
            lh: zh.lh,
            ywxh: this.data.ywxh,
            grqch: this.data.yd_gr[0].grqch,
            zhdjdydm: zh.xqyh + zh.lh,
            zjhm: this.data.yd_gr[0].zjhm,
            jzhwzht:zh.jzhwzht,
            dqdwlb:'开发企业'
          }
          let obj = { zl: zh.zl }
          this.xzhlist.push(obj)
          searcharr.push(this.$http.post("/businesslpb/getlpb", { ...obh }))
        })
        this.$loading.show()
        let fwxx = await Promise.all([...searcharr])
        try {
          this.xzhlist.forEach((item, index) => {
            item.hlist = fwxx[index].lpb
          })
          this.xzhlist.forEach((zh, index) => {
            this.data.yd_f.zhlist[index].hlist.forEach(item => {
              zh.hlist.forEach(f => {
                if (f.fbm == item.fbm) {
                  f.sfyx = '1'
                }
              })
            })
          })


        } catch (e) {
          this.xzhlist = []
        }
      }
    },
    hinfochange() {
      let zlist = []
      this.xzhlist.forEach(item => {
        let obj = { zl: item.zl }
        obj.hlist = []
        item.hlist.forEach(h => {
          if (h.sfyx == '1') {
            obj.hlist.push({ ...h })
          }
        })
        zlist.push(obj)
      })
      let syq = JSON.parse(JSON.stringify( this.data.yd_ql.syq[0]))
      let dyq = JSON.parse(JSON.stringify( this.data.yd_ql.dyq[0]))
      let xzq = JSON.parse(JSON.stringify( this.data.yd_ql.dyq[0]))
      let yyq = JSON.parse(JSON.stringify( this.data.yd_ql.dyq[0]))
      let syqarr = []
      let dyqarr = []
      let xzqarr = []
      let yyqarr = []
      this.data.yd_f.zhlist.forEach(zh => {
        zlist.forEach(xgz => {
          if (zh.zl == xgz.zl) {
            zh.hlist = xgz.hlist
          }
        })
      })
      this.data.yd_f.zhlist.forEach(zh=>{
        zh.hlist.forEach(h=>{
          syq.djdydm = h.hdjdydm
          syq.fbm = h.fbm
          syq.hdjdydm = h.hdjdydm
          syq.zl=h.zl
          syqarr.push(JSON.parse(JSON.stringify( syq)))

          dyq.djdydm = h.hdjdydm
          dyq.fbm = h.fbm
          dyq.hdjdydm = h.hdjdydm
          dyq.zl=h.zl
          dyqarr.push(JSON.parse(JSON.stringify( dyq)))

          xzq.djdydm = h.hdjdydm
          xzq.fbm = h.fbm
          xzq.hdjdydm = h.hdjdydm
          xzq.zl=h.zl
          xzqarr.push(JSON.parse(JSON.stringify( xzq)))

          yyq.djdydm = h.hdjdydm
          yyq.fbm = h.fbm
          yyq.hdjdydm = h.hdjdydm
          yyq.zl=h.zl
          yyqarr.push(JSON.parse(JSON.stringify( yyq)))


        })
      })
      this.data.yd_ql.syq = syqarr
      this.data.yd_ql.dyq = dyqarr
      this.data.yd_ql.xzq = xzqarr
      this.data.yd_ql.yyq = yyqarr
      
      this.$loading.show()
      this.$api.saveData(this.data).then(res => {
        this.$message.success('房屋信息修改成功')
        this.$loading.hide()
      })



    },
    changehouse(e) {
      this.xzhlist.forEach(item => {
        item.hlist.forEach(h => {
          if (h.fbm == e.fbm) {
            h.sfyx = e.sfyx
          }
        })
      })
    },
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}

.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -16px;
}

.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}

.showHouse {
  background: #ffffff;
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: calc(100% + 60px);
  overflow: scroll;
}

.house-button {
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
}</style>
