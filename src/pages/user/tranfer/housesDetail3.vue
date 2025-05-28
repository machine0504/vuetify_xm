<template>
<div v-if="loadshow">
    <div class="page-detail" ref="pageDetail" v-if="!pdfshow">
        <v-tabs
        ref="bitTabs"
        v-model="tab"
        class="bit-tabs"
        dark
        center-active
        :centered="false"
        :grow="false"
        :prev-icon="undefined"
        :next-icon="undefined"
        >
        <!-- 已登房 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_f'">
						<v-tab :href="`#tab_yd_f_${index}`" :key="'index_yd_f' + index">
							<span>{{configName.group_yd_f_name}}</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_f_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_f_${index}`" :key="'index_yd_f' + index">
              <div class="modules-div">
                <div class="modules-content">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="宗地面积" v-model="houseData.yd_f.zdmj" suffix="㎡"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="宗地用途" v-model="houseData.yd_f.tdyt"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
                <template v-for="(zh,index) in houseData.yd_f.zhlist">
                  <div :key="'index_zh'+index">
                    <div class="modules-content" v-for="(f,index) in zh.hlist" :key="'index_f'+index">
                      <v-card outlined>
                        <v-card-text class="pa-2 pb-3">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input disabled auto-grow label="登记单元代码" v-model="f.hdjdydm"></bit-input>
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
                              <bit-input disabled auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input disabled auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </div>
                  </div>
                </template>
              </div>
						</v-tab-item>
					</template>
				</template>
			</template>
      	<!-- 已登人 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_gr'">
						<v-tab :href="`#tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
							<span>权利人</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_gr_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
              <div class="modules-div">
                <div class="modules-content">
                  <v-card outlined>
                    <v-card-text class="pa-2 pb-3">
                      <v-row class="pa-0 ma-0" v-for="(gr,index) in houseData.yd_gr" :key="index">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                          <bit-input disabled auto-grow label="角色" v-model="gr.grlb"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                          <bit-input disabled auto-grow label="全称" :value="$store.getters['desensitize/isShowAll']?gr.grqch:$desensitize.name(gr.grqch)"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                          <bit-input disabled auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                          <bit-input disabled auto-grow label="证件号码" :value="$store.getters['desensitize/isShowAll']?gr.zjhm:$desensitize.idCard(gr.zjhm)"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </div>
						</v-tab-item>
					</template>
				</template>
			</template>
      <!-- 已登权利 -->
			<!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
			<template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-for="(sort, index) in pageConfig.sort">
					<template v-if="sort.module == 'yd_ql'">
						<v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
							<span>权利人物权</span>
							<span class="bit-hidden">{{initTabFn(`tab_yd_ql_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
							    <div class="modules-div">
                    <div
                      class="modules-content"
                      v-if="(houseData.yd_ql.syq.length==0||houseData.yd_ql.syq==null)&&(houseData.yd_ql.dyq.length==0||houseData.yd_ql.dyq==null)&&(houseData.yd_ql.yyq.length==0||houseData.yd_ql.yyq==null)&&(houseData.yd_ql.xzq.length==0||houseData.yd_ql.xzq==null)"
                    ></div>
                    <div class="modules-content" v-else>
                      <v-card outlined>
                        <v-card-text class="pa-2 pb-3">
                          <div class="modules-div">
                            <template v-if="houseData.yd_ql.syq!==null?houseData.yd_ql.syq.length>0:false">
                              <!-- <div class="bit-title">
                                <bit-title type="b" title="所有权"></bit-title>
                              </div> -->
                              <div
                                class="modules-content"
                                v-for="(ql,index) in houseData.yd_ql.syq"
                                :key="'index1_'+index"
                              >
                                <v-card class="pt-6" outlined>
                                  <v-card-text class="pa-2 pb-3">
                                    <v-row class="pa-0 ma-0">
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
                                      </v-col>
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
                                      </v-col>
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
                                      </v-col>
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="全称" :value="$store.getters['desensitize/isShowAll']?ql.grqch:$desensitize.name(ql.grqch)"></bit-input>
                                      </v-col>
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="共有情况" v-model="ql.gyqk"></bit-input>
                                      </v-col>
                                      <v-col
                                        class="pa-0 px-2"
                                        cols="12"
                                        sm="12"
                                        md="6"
                                        lg="4"
                                        v-if="ql.gyqk=='按份共有'"
                                      >
                                        <bit-input disabled auto-grow label="共有份额" v-model="ql.gyfe" suffix="%"></bit-input>
                                      </v-col>
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow date label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input>
                                      </v-col>
                                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow date label="土地使用结束日期" v-model="ql.qljsrq"></bit-input>
                                      </v-col>
                                    </v-row>
                                  </v-card-text>
                                </v-card>
                              </div>
                            </template>
                          </div>
                        </v-card-text>
                      </v-card>
                    </div>
                  </div>
						</v-tab-item>
					</template>
				</template>
			</template>
      <!-- 分层分户图 -->
      <template v-if="fcfht&&fcfht.length > 0">
				<template v-for="(sort, index) in fcfht">
					<template>
						<v-tab :href="`#tab_fcfht_${index}`" :key="'index_fcfht' + index">
							<span>分层分户图</span>
							<span class="bit-hidden">{{initTabFn(`tab_fcfht_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_fcfht_${index}`" :key="'index_fcfht' + index">
              <div class="modules-div">
                <div class="modules-content">
                   <img :src="'data:image/jpeg;base64,'+sort.base64" alt="" style="width:100%;max-width:350px;height:350px" :preview="index"
                    :preview-text="'分层分户图'">
                </div>
              </div>
						</v-tab-item>
					</template>
				</template>
			</template>
      <!-- 宗地图 -->
      <template v-if="zdt&&zdt.length>0">
        <template v-for="(sort1,index1) in zdt">
        <template>
          	<v-tab :href="`#tab_zdt_${index1}`" :key="'index_zdt' + index1">
							<span>宗地图</span>
							<span class="bit-hidden">{{initTabFn(`tab_zdt_1`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_zdt_${index1}`" :key="'index_zdt' + index1">
              <div class="modules-div">
                <div class="modules-content">
                <img :src="'data:image/jpeg;base64,'+sort1.base64" alt="" style="width:100%;max-width:350px;height:350px" :preview="1"
                  :preview-text="'宗地图'">
                </div>
              </div>
						</v-tab-item>
        </template>
        </template>
			</template>
      <!-- 不动产权证 -->
      <template v-if="bdcqz.length > 0">
				<template v-for="(sort, index) in bdcqz">
					<template>
						<v-tab :href="`#tab_bdcqz_${index}`" :key="'index_bdcqz' + index">
							<span>不动产权证</span>
							<span class="bit-hidden">{{initTabFn(`tab_bdcqz_${index}`)}}</span>
						</v-tab>
						<v-tab-item :value="`tab_bdcqz_${index}`" :key="'index_bdcqz' + index">
              <div class="modules-div">
                <div class="modules-content">
                  <template v-if="$bit.deviceType == 'PC'">
                    <iframe :src="base64PDF" style="width:100vw;height:100vh"></iframe>
                  </template>
                  <template v-else>
                    <div style="width:100%;height:60vh;padding:16px;display:flex;justify-content:center;z-index:99">
                      <v-btn @click="mobilePdfShow" color="primary" dark>点击查看</v-btn>
                    </div>
                  </template>
                </div>
              </div>
						</v-tab-item>
					</template>
				</template>
			</template>
      <template v-if="bdcqz.length == 0">
					<template>
						<v-tab href="#tab_bdcqz_nodata">
							<span>不动产权证</span>
							<span class="bit-hidden">{{initTabFn("tab_bdcqz_nodata")}}</span>
						</v-tab>
						<v-tab-item value="tab_bdcqz_nodata">
              <div class="modules-div">
                <div class="modules-content">
                  <div class="wstcode" style="width:100%;padding:16px;text-align:center;color:orange" v-if="versionType.indexOf('铜陵')!=-1 && $bit.deviceType == 'PC'&&lb.indexOf('测试')==-1">
                    <span style="display:block">请使用皖事通扫描此二维码,扫码以后,再点击下载按钮</span>
                    <img :src="wstcode" alt="" style="display:block">
                    <v-btn color="primary" @click="wstDownload" style="display:block">下载</v-btn>
                  </div>
                  <div style="width:100%;padding:16px;text-align:center;color:orange" v-else>暂未查询到结果</div>
                </div>
              </div>
						</v-tab-item>
					</template>
			</template>
    </v-tabs>
    </div>
    <v-btn class="btnClose" color="#929191" fab x-small dark v-if="pdfshow" @click="mobileClosePDF">
      <v-icon>mdi-close</v-icon>
    </v-btn>
    <div id="demo" ref="bdcqz"></div>
  </div>
</template>
<script>
//引入图片预览插件
import Pdfh5 from 'pdfh5';
import preview from "@/components/preview/vue-photo-preview.js";
import Vue from "vue";
import "@/components/preview/skin.css";
var options = {
  fullscreenEl: false, //关闭全屏按钮
};
Vue.use(preview, options);
export default {
  data() {
    return {
      houseData: {},
      loadshow:false,
      listData:{},
      tabArr:[],
			tab:'',
			versionType: window.baseConfig.versionType,
      lb:window.baseConfig.lb,
			pageConfig: null,
			configName:{},
			ywxh: '15991',
			ywdy: null,
      fbm:'',
      hdjdydm:'',
      bdcqzh:'',
      zl:'',
      fcfht:[],
      zdt:[],
      bdcqz:[],
      base64PDF:'',
      pdfshow:false,
      grInfo:JSON.parse(localStorage.getItem('_userinfo')),
      wstcode:'',
      wstfvToken:''
    };
  },
  async created () {
    await this.getYwdyFn(async () => {
					await this.getPageConfigFn(async () => {
            this.listData=this.$route.query.item;
            this.listData.czlx='ck'
            this.listData.ywxh='15991'
            await this.$http.post("/myhouse/business/house/info",this.listData).then(async (res) => {
              console.log(res)
                this.houseData = res;
                this.fbm=res.yd_f.zhlist[0].hlist[0].fbm
                this.hdjdydm=res.yd_f.zhlist[0].hlist[0].hdjdydm
                this.bdcqzh=res.yd_ql.syq[0].djywzmzshm
                this.zl=res.yd_f.zhlist[0].hlist[0].zl
                this.loadshow=true
                if(this.versionType.indexOf('宝鸡')!=-1){
                  await this.getfcfht(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                  // await this.getzdt(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                  await this.getbdcqz(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                  this.$previewRefresh();
                }else if(this.versionType.indexOf('铜陵')!=-1){
                  if(this.lb.indexOf('测试')!=-1){
                    await this.getfcfht(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                    await this.getzdt(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                  }else{
                    if(this.$bit.deviceType == 'Mobile' && !window.cordova){
                      //铜陵 只有经过人脸识别 才能获取到不动产电子证照
                      await this.getTLbdcqz(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                    }else{
                      await this.getWstCode(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                    }
                  }
                }else{
                  await this.getbdcqz(this.hdjdydm,res.yd_ql.syq[0].djywzmzshm)
                }
              });
          })
      })
  },
  mounted(){
    //异步插入的图片
    this.$previewRefresh();
  },
  methods: {
    //初始化tab
		initTabFn(refTab){
      this.$previewRefresh();
			if(this.tabArr.indexOf(refTab)==-1){
				this.tabArr.push(refTab);
			}
			return '';
		},
    		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//根据ywxh获取pageConfig
		async getPageConfigFn(callback, ywxlxh) {
			if (!ywxlxh) {
				ywxlxh = this.ywdy.ywxl[0].ywdyxh;
			}
			await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
				if (res.sort.length > 0) {
					this.pageConfig = res;
					this.configName = this.$bit.returnConfigNameFn(this.pageConfig,this.ywdy.hddy);
					if (callback) {
						callback();
					}
				} else {
					await this.$loading.hide();
					await this.$confirm('未获取到页面配置信息', [
						{
							text: '知道了'
						}
					]);
				}
			});
		},
    //获取房屋分层分布图
    async getfcfht(hdjdydm,bdcqzh){
      await this.$http.post('/myhouse/business/house/fcfht',{
        fbm:this.fbm,
        bdcqzh:bdcqzh,
        bdcdyh:hdjdydm,
        zl:this.zl
      }).then(res=>{
        this.fcfht=res.DZZZ
      })
    },
    //获取房屋宗地图
    async getzdt(hdjdydm,bdcqzh){
      await this.$http.post('/myhouse/business/house/zdt',{
        hdjdydm:this.hdjdydm,
        bdcqzh:bdcqzh,
        bdcdyh:hdjdydm,
        zl:this.zl
      }).then(res=>{
        this.zdt=res.DZZZ
      })
    },
    //获取不动产权证
    async getbdcqz(hdjdydm,bdcqzh){
        if(this.lb.indexOf('测试')==-1){
          if(this.$bit.deviceType == 'Mobile'){
            await window.bitPlugins.bitKyc({
                grqch: this.grInfo.grqch,
                zjhm: this.grInfo.zjhm
            }).then(async data=>{
              if(data.msg == '活体核验成功'){
                await this.$http.post('adiAllPost/dsj-dzzz-bdcqz',{
                  name:this.grInfo.grqch,
                  zjhm:this.grInfo.zjhm,
                  bdcqzh:bdcqzh,
                  bdcdyh:hdjdydm
                },{errorHandle:false}).then(res=>{
                  if(res.dataList){
                    this.bdcqz=res.dataList
                    if(this.$bit.deviceType == 'PC'){
                      this.base64PDF="data:application/pdf;base64,"+this.bdcqz[0].fileBase64;
                    }
                  }
                })
              }else{
                this.$confirm('活体检验失败!',[{
                  text:'知道了',
                  onPress:()=>{
                    this.$router.replace('/index')
                  }
                }])
              }
            }).catch(err=>{
              this.$confirm(err,[{
                text:'知道了',
                onPress:()=>{
                  this.$router.replace('/index')
                }
              }])
            })
          }else{
            this.$confirm('请在移动设备上完成人脸识别!',[{
              text:'知道了',
              onPress:()=>{
                this.$router.replace('/index')
              }
            }])
          }
        }else{
          await this.$http.post('adiAllPost/dsj-dzzz-bdcqz',{
            name:this.grInfo.grqch,
            zjhm:this.grInfo.zjhm,
            bdcqzh:bdcqzh,
            bdcdyh:hdjdydm
          },{errorHandle:false}).then(res=>{
            if(res.dataList){
              this.bdcqz=res.dataList
              if(this.$bit.deviceType == 'PC'){
                this.base64PDF="data:application/pdf;base64,"+this.bdcqz[0].fileBase64;
              }
            }
          })
        }
    },
    //获取不动产权证-铜陵
    async getTLbdcqz(hdjdydm,bdcqzh){
      await window.bitPlugins.myhouse(hdjdydm,bdcqzh).then(async res=>{
          await this.$http.post('adiAllPost/dsj-dzzz-bdcqz',{
            name:this.grInfo.grqch,
            zjhm:this.grInfo.zjhm,
            bdcqzh:bdcqzh,
            bdcdyh:hdjdydm,
            accessToken:res.token
          },{errorHandle:false}).then(res1=>{
            if(res1.dataList){
              this.bdcqz=res1.dataList
              if(this.$bit.deviceType == 'PC'){
                this.base64PDF="data:application/pdf;base64,"+this.bdcqz[0].fileBase64;
              }
            }
          })
      }).then(err=>{
        this.$message.error(err)
      })
    },
    //获取皖事通二维码
    async getWstCode(hdjdydm,bdcqzh){
				await this.$http.post('/adiAllPost/dsj-dzzz-wstUnAuthToken-bdcqz', {
					name: this.grInfo.grqch,
					zjhm: this.grInfo.zjhm,
					bdcdyh: hdjdydm,
          bdcqzh: bdcqzh,
					useMobileTerminal:"false",
          wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''
				}).then(res => {
          this.wstcode='data:image/jpeg;base64,'+res.qrCode
          this.wstfvToken=res.token
        })
    },
    //皖事通下载不动产产权证
    async wstDownload(){
      await this.$http.post('adiAllPost/dsj-dzzz-bdcqz',{
        name:this.grInfo.grqch,
        zjhm:this.grInfo.zjhm,
        bdcqzh:this.bdcqzh,
        bdcdyh:this.hdjdydm,
        accessToken:this.wstfvToken
      },{errorHandle:false}).then(res=>{
        if(res.dataList){
          this.bdcqz=res.dataList
          if(this.$bit.deviceType == 'PC'){
            this.base64PDF="data:application/pdf;base64,"+this.bdcqz[0].fileBase64;
          }
        }
      })
    },
    base64ToArrayBuffer(base64) {
      let binary_string = window.atob(base64);
      let rawLength = binary_string.length;
      let array = new Uint8Array(new ArrayBuffer(rawLength));
      for (var i = 0; i < rawLength; i++) {
        array[i] = binary_string.charCodeAt(i) & 0xff;
      }
      return array;
    },
    mobilePdfShow(){
      this.pdfshow=true
      this.$refs.bdcqz.style.display='block'
      let blob=this.base64ToArrayBuffer(this.bdcqz[0].fileBase64)
          this.pdfh5 = new Pdfh5("#demo", {
            data: blob
        });
    },
    mobileClosePDF(){
      this.pdfshow=false
      this.$refs.bdcqz.style.display='none'
      this.$forceUpdate()
    }
  },
};
</script>
<style lang="scss" scoped>
@import './pdfh5.css';
.page-detail{
	box-sizing: border-box;
	width: 100%;
	// position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
  margin: 8px auto;
	position: relative;
}
.btnClose{
  position: fixed;
  top: 100px;
  right: 20px;
  z-index: 10;
}
.wstcode{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
