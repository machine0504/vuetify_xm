<template>
  <!-- 已登物 -->
  <div class="modules-div">
    <v-form ref="form_yd_f2" lazy-validation>
      <div class="bit-title">
        <bit-title :title="title">{{ hCountNo > 1 ? `(总套数:${hCountNo})` : '' }} 
          <v-btn v-if="ywdy.hddy.sjywmc == '在建工程抵押'&&versionType.indexOf('邢台')>=0"
            color="primary" @click="houseDrawer = true">修改房屋</v-btn> 
          <v-btn color="primary" @click="selectFwHistory" v-if="grInfo.dqdwlb.indexOf('住建')!=-1&&versionType.indexOf('邢台')!=-1">
            交易历史
          </v-btn>
        </bit-title>
      </div>
      <div v-if="ywdy.hddy.sjywmc=='在建工程抵押'">
          <v-row class="pa-0 ma-0" v-for="(item, i) in data.yd_f.zhlist" :key="i + 'loupan'">
            <lpb  :hddy="ywdy.hddy"  :data="$bit.housesGroupFn(item.hlist)" :zl="item.zl" ref="lpb"></lpb>
          </v-row>          
      </div>
      <!-- 宗地 -->
      <template v-else-if="ywdy.hddy.sjywmc=='国有建设用地抵押权转移登记'">
				<div class="modules-content">
					<v-card outlined>
						<v-card-text class="pa-1 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="土地用途" 
										v-model="data.yd_f.tdyt"
									></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="不动产坐落"
										suffix="㎡"
										v-model="data.yd_f.zl"
									></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="权利类型" 
										v-model="data.yd_f.qllx"
									></bit-input>
								</v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="宗地代码" 
										v-model="data.yd_f.zddjdydm"
									></bit-input>
								</v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="土地使用权利起始时间" 
										v-model="data.yd_f.qsrq"
									></bit-input>
								</v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="土地使用权利结束时间" 
										v-model="data.yd_f.zzrq"
									></bit-input>
								</v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input 
										disabled 
										auto-grow 
										label="土地用途" 
										v-model="data.yd_f.tdyt"
									></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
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
                        <bit-input :disabled="!(data.hd.hdjdydmAbled == true && canEdit()&&versionType.indexOf('济源') == -1)"
                          :required="data.hd.hdjdydmAbled == true && canEdit()&&versionType.indexOf('济源') == -1" auto-grow label="不动产单元号"
                          v-model="f.hdjdydm"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input required v-if="ywdy.hddy.sjywmc == '存量房抵押更正'||ywdy.hddy.sjywmc == '存量房抵押变更'" :rules="formRules.NOEmpty " :disabled="!canEdit()"  auto-grow label="坐落" v-model="f.zl"></bit-input>
                        <bit-input v-else disabled auto-grow label="坐落" v-model="f.zl"></bit-input>
                      </v-col>
                      <v-col  v-if="lb.indexOf('测试')>=0&&versionType.indexOf('延安')>=0&&(ywdy.hddy.sjywmc.indexOf('现房买卖')>=0||ywdy.hddy.sjywmc.indexOf('存量房转移')>=0)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select required  :disabled='!caneditBc()' label="房屋朝向" :rules="formRules.NOEmpty" v-model="f.chx" :items="$selectList.cx" itemText="dicvalue" itemValue="dickey"></bit-select>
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
                        <bit-input required v-if="ywdy.hddy.sjywmc == '存量房抵押更正'||(versionType.indexOf('铜陵') != -1&&(ywdy.hddy.sjywmc.indexOf('期房买卖') != -1||ywdy.hddy.sjywmc.indexOf('期房按揭') != -1))"  :disabled="!canEdit()" :rules=" formRules.NOEmpty " auto-grow label="建筑面积" suffix="㎡" v-model="f.jzmj"></bit-input>
                        <bit-input v-else disabled auto-grow label="建筑面积" suffix="㎡" v-model="f.jzmj"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input required v-if="ywdy.hddy.sjywmc == '存量房抵押更正'||(versionType.indexOf('铜陵') != -1&&(ywdy.hddy.sjywmc.indexOf('期房买卖') != -1||ywdy.hddy.sjywmc.indexOf('期房按揭') != -1))"  :disabled="!canEdit()" :rules=" formRules.NOEmpty " auto-grow label="套内建筑面积" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                        <bit-input  v-else  disabled auto-grow label="套内建筑面积" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="$bitconfig.showSZC()">
                        <bit-input v-if="isStaff == '是'||ywdy.hddy.sjywmc == '存量房抵押变更'" :disabled="!canEdit()" :required="canEdit()" auto-grow label="所在层"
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
      <v-dialog v-model="dialogFWXX" scrollable max-width="90%">
        <v-card>
          <v-card-text style="height: 300px;padding:10px 0">
            <v-expansion-panels popout focusable>
              <v-expansion-panel v-for="(item, i) in JYWQBASJ" :key="i">
                <v-expansion-panel-header>
                  {{i+1}}.{{ item.SJYWMC }}
                </v-expansion-panel-header>
                <v-expansion-panel-content>
                  <v-row class="pa-0 ma-0">
                    <v-col @click="goDetaile(item.YWBH)" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YWBH">
                      <bit-input disabled auto-grow label="业务编号" v-model="item.YWBH"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YWLB">
                      <bit-input disabled auto-grow label="业务类别" v-model="item.YWLB"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.LLYWMC">
                      <bit-input disabled auto-grow label="业务大类" v-model="item.LLYWMC"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.SJYWMC">
                      <bit-input disabled auto-grow label="业务细类" v-model="item.SJYWMC"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.JDQLRMC">
                      <bit-input disabled auto-grow label="将登权利人名称" v-model="item.JDQLRMC"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.JDQLRZJLB">
                      <bit-input disabled auto-grow label="将登权利人证件类别" v-model="item.JDQLRZJLB"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.JDQLRZJHM">
                      <bit-input disabled auto-grow label="将登权利人证件号码" v-model="item.JDQLRZJHM"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YDQLRMC">
                      <bit-input disabled auto-grow label="已登权利人名称" v-model="item.YDQLRMC"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YDQLRZJLB">
                      <bit-input disabled auto-grow label="已登权利人证件类别" v-model="item.YDQLRZJLB"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YDQLRZJHM">
                      <bit-input disabled auto-grow label="已登权利人证件号码" v-model="item.YDQLRZJHM"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.CJSJ">
                      <bit-input disabled auto-grow label="创建时间" v-model="item.CJSJ"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.CJR">
                      <bit-input disabled auto-grow label="创建人" v-model="item.CJR"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YWBJSJ">
                      <bit-input disabled auto-grow label="办结时间" v-model="item.YWBJSJ"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.GYFS">
                      <bit-input disabled auto-grow label="共有方式" v-model="item.GYFS"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.SZFE">
                      <bit-input disabled auto-grow label="所占份额" v-model="item.SZFE"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.CJDJ">
                      <bit-input disabled auto-grow label="成交单价" v-model="item.CJDJ"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.CJJE">
                      <bit-input disabled auto-grow label="成交金额" v-model="item.CJJE"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.FKLX">
                      <bit-input disabled auto-grow label="付款类型" v-model="item.FKLX"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.PGJG">
                      <bit-input disabled auto-grow label="评估价格" v-model="item.PGJG"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.DKFS">
                      <bit-input disabled auto-grow label="贷款方式" v-model="item.DKFS"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.JDZH">
                      <bit-input disabled auto-grow label="将登证号" v-model="item.JDZH"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YDZH">
                      <bit-input disabled auto-grow label="已登证号" v-model="item.YDZH"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.HDBZ">
                      <bit-input disabled auto-grow label="活动步骤" v-model="item.HDBZ"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.SFBJ">
                      <bit-input disabled auto-grow label="是否办结" v-model="item.SFBJ"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.JDFWZL">
                      <bit-input disabled auto-grow label="将登房屋座落" v-model="item.JDFWZL"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="item.YDFWZL">
                      <bit-input disabled auto-grow label="已登房屋座落" v-model="item.YDFWZL"></bit-input>
                    </v-col>
                  </v-row>
                </v-expansion-panel-content>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions style="display: flex;justify-content: flex-end;">
            <v-btn color="red darken-1" text @click="dialogFWXX = false">关闭</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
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
      xzhlist: [],
      //
      JYWQBASJ:null,
      dialogFWXX:false,
      grInfo:JSON.parse(localStorage.getItem('_userinfo')),
      lb: window.baseConfig.lb,
    };
  },
  created() { 
    
  },
  watch: {
  },
  async mounted() {
    await this.gethouseinfo()
    try {
      this.data.yd_f.zhlist.forEach(val => {
        console.log(123,val.hlist.length)
        this.hCountNo= this.hCountNo + val.hlist.length
        this.maxEndIndex = this.maxEndIndex > val.hlist.length ? this.maxEndIndex : val.hlist.length;
      })
    } catch (error) {
      
    }
    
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
    //添加前往详情
    goDetaile(ywbh){
      this.$loading.show()
      this.$api.queryDetailData({ ywbh: ywbh }).then(res=>{
        const baseUrl = window.location.href.split('#')[0];
        const newUrl =`${baseUrl}#/detail_staff?ywbh=${ywbh}&ywxh=${res.ywxh}`
        window.open(newUrl, '_blank');
       
      })
    },
    //邢台住建 查询存量房交易历史 缪代旭 2024-01-15
    async selectFwHistory(){
      this.dialogFWXX=true
        await  this.$api.getAdi('ywls-get-all',{
          fwbm:this.data.yd_f.zhlist[0].hlist[0].fbm?this.data.yd_f.zhlist[0].hlist[0].fbm:'',
          bdcdydm:this.data.yd_f.zhlist[0].hlist[0].hdjdydm?this.data.yd_f.zhlist[0].hlist[0].hdjdydm:'',
          zl:this.data.yd_f.zhlist[0].hlist[0].zl?this.data.yd_f.zhlist[0].hlist[0].zl:'',
         }).then(res=>{
          console.log(1525,res)
          this.JYWQBASJ=res.JYWQBASJ
         })
    },
    reset() {
      this.$refs.form_yd_f2.reset();
    },
    validate() {
      return this.$refs.form_yd_f2.validate();
    },
    canEdit() {
      if(this.ywdy.hddy.sjywmc == '存量房抵押更正'&& this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动'){
        return true
      }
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
    caneditBc(){
      if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
        return true;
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
