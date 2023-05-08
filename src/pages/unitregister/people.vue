<template>
  <v-container>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col>
          <v-banner single-line>
            <v-icon slot="icon" color="warning" size="36">
              mdi-wifi-strength-alert-outline
            </v-icon>
            请选择需要注册的单位类别!
          </v-banner>
          <v-radio-group
            v-model="firstVal"
            column
            dense
            @change="selectType(firstVal)"
          >
            <template v-if="xfzitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left> mdi-account-circle-outline </v-icon>
                消费者
              </v-chip>
              <v-row>
                <v-col cols="12" v-for="(item, i) in xfzitems" :key="i">
                  <v-radio
                    :label="
                      item.dickey.indexOf('有房家庭') !== -1
                        ? '购房家庭和有房家庭'
                        : item.dickey.indexOf('有房单位') !== -1
                        ? '购房企业和有房企业'
                        : item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="qyitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-hard-hat</v-icon>
                企业
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in qyitems" :key="i">
                  <v-radio
                    :data-cy="'qy'+i"
                    :label="
                      item.dickey.indexOf('权籍调查企业') !== -1
                        ? '权调企业'
                        : item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="zfitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-tie</v-icon>
                政府
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in zfitems" :key="i">
                  <v-radio
                    :label="
                      item.dickey.indexOf('住建/房管') !== -1
                        ? '住建/房管局'
                        : item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="mbitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account</v-icon>
                社团
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in mbitems" :key="i">
                  <v-radio
                    :label="item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="yhitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-supervisor-outline</v-icon>
                用户体验
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in yhitems" :key="i">
                  <v-radio
                    :label="item.dickey"
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
          </v-radio-group>
        </v-col>
      </v-row>
      <company v-if="company" ref="company" @alldata="clickBtn" :dwlb="dwlb"></company>
      <money v-else-if="money" ref="money"  @alldata="clickBtn"></money>
      <government v-else-if="government" ref="government" @alldata="clickBtn"></government>
      <resouce v-else-if="resouce" ref="resouce" @alldata="clickBtn"></resouce>
      <other v-else-if="other" ref="other" @alldata="clickBtn"></other>
      <bz v-else-if="bz" ref="bz" @alldata="clickBtn"></bz>
      <v-row justify="center" align="center">
        <v-checkbox data-cy="unitagree"
          v-model="checkbox"
          :rules="[(v) => !!v || '请同意注册相关协议']"
          required
          color="green"
        >
          <template v-slot:label>
            <div @click.stop>
              是否同意?
              <a href="javascript:;" @click.stop="seeAgreement"
                >一体化平台协议</a
              >
            </div>
          </template>
        </v-checkbox>
      </v-row>
    </v-form>
    <v-row justify="center">
      <v-btn
        text
        @click="
          () => {
            $router.replace('/index');
          }
        "
        color="primary"
        >返回首页</v-btn
      >
    </v-row>
    <v-row justify="center">
      <v-btn
        class="ma-2"
        :color="btnAble?'#64b5f6':'grey'"
        dark
        ripple
        large
        min-width="250"
        @click="goPage"
        data-cy="unitregister"
        >注册</v-btn
      >
    </v-row>
    <v-dialog
      v-model="dialog"
      width="500"
    >
      <v-card>
        <v-card-title class="text-h5 grey lighten-2">
          请选择审核方式
        </v-card-title>
        <v-card-text>
          <v-radio-group v-model="radioGroup">
            <v-radio
              label="法人审核"
              value="1"
            ></v-radio>
            <v-radio
              label="政府审核"
              value="2"
            ></v-radio>
          </v-radio-group>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="primary"
            text
            @click="xzshfs"
          >
            确定
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
/*eslint-disable*/
import company from "./components/company";
import money from "./components/money";
import government from "./components/government";
import other from "./components/other";
import resouce from "./components/resouce";
import bz from "./components/bz";
export default {
  data() {
    return {
      //8.30 新增
      dialog:false,
      radioGroup:'1',
      unitdata:null,
      rgsdata:null,
      objData:null,
      //
      firstVal: "",
      cols: 6,
      card: "",
      dwqch: "",
      checkbox: false,
      terms: false,
      items: JSON.parse(window.localStorage.getItem("tempSelectList")).dwlx,
      //消费者
      xfzitems: [],
      //企业
      qyitems: [],
      //政府
      zfitems: [],
      //民办
      mbitems:[],
      //用户体验
      yhitems: [],
      dwlb: "",
      valid: true,
      typerules: [(v) => !!v || "单位名称不能为空"],
      //开发企业
      company: false,
      //银行
      money: false,
      //政府单位
      government: false,
      //中介机构
      resouce: false,
      //非开发企业
      other: false,
      //保证企业
      bz: false,
      //当前选择单位类别
      dqstate: true,
      btnAble:false
    };
  },
  components: {
    company,
    money,
    government,
    resouce,
    other,
    bz,
  },
  async created() {
    this.items.forEach((v) => {
      if (
        v.dickey.indexOf("有房单位") !== -1 ||
        v.dickey.indexOf("有房家庭") !== -1
      ) {
        if (v.dickey.indexOf("有房家庭") !== -1) {
					//20201116 MR.张已确认单位注册是不显示“有房家庭和购房家庭”
          //this.xfzitems.unshift(v);
        } else {
          this.xfzitems.push(v);
        }
      } else if (
        v.dickey === "开发企业" ||
        v.dickey.indexOf("银行") !== -1 ||
        v.dickey.indexOf("权籍调查企业") !== -1 ||
        v.dickey.indexOf("测绘企业") !== -1 ||
        v.dickey.indexOf("经纪企业") !== -1 ||
        v.dickey.indexOf("担保企业") !== -1 ||
        v.dickey.indexOf("保证企业") !== -1 ||
        v.dickey.indexOf("政策性企业") !== -1||
        v.dickey.indexOf("设计企业") !== -1||
        v.dickey.indexOf("施工企业") !== -1||
        v.dickey.indexOf("监理企业") !== -1||
        v.dickey.indexOf("物管企业") !== -1||
        v.dickey.indexOf("装修企业") !== -1||
        v.dickey.indexOf("勘查企业") !== -1||
        v.dickey.indexOf("勘测企业") !== -1||
        v.dickey.indexOf("租赁企业") !== -1||
        v.dickey.indexOf("电力单位") !== -1||
        v.dickey.indexOf("燃气单位") !== -1||
        v.dickey.indexOf("暖气单位") !== -1||
        v.dickey.indexOf("自来水单位") !== -1
      ) {
        this.qyitems.push(v);
      } else if (
        v.dickey.indexOf("住建/房管") !== -1 ||
        v.dickey.indexOf("资规局") !== -1 ||
        v.dickey.indexOf("行政审批局") !== -1 ||
        v.dickey.indexOf("法院") !== -1 ||
        v.dickey.indexOf("牵头单位") !== -1||
        v.dickey.indexOf("公积金中心")!==-1||
        v.dickey.indexOf("公证处")!==-1
      ) {
        this.zfitems.push(v);
      } else if( v.dickey.indexOf("房地产协会") !== -1){
        this.mbitems.push(v)
      } else if (
        v.dickey.indexOf("研发人员") !== -1 ||
        v.dickey.indexOf("体验用户") !== -1
      ) {
        this.yhitems.push(v);
      }
    });
    this.qyitems.sort((a, b) => {
      let arr = [
        "开发企业",
        "银行",
        "经纪企业",
        "担保企业",
        "保证企业",
        "测绘企业",
        "权籍调查企业",
        "政策性企业",
        "设计企业",
        "施工企业",
        "监理企业",
        "物管企业",
        "装修企业",
        "勘查企业",
        "勘测企业",
        "租赁企业",
      ];
      return arr.indexOf(a.dickey) - arr.indexOf(b.dickey);
    });
    let result = this.qyitems.map((a) => {
      return a;
    });
    this.qyitems = result;
    this.firstVal = this.xfzitems[0].dickey;
    if (document.body.clientWidth > 1000) {
      this.cols = 3;
    } else {
      this.cols = 6;
    }
    this.selectType(this.firstVal);
  },
  methods: {
    clickBtn(data){
      this.btnAble=data
    },
    //选择审核方式
    async xzshfs(){
      this.dialog=false
      //法人审核
      if(this.radioGroup=='1'){
         await this.$http
            .post("/organization/register", this.objData)
            .then(async res=>{
               //添加首页清除缓存事件 添加我的单位页面缓存清除
               await this.$store.commit("appBar/setNokeepdata", 'home')
               await this.$store.commit("appBar/setNokeepdata", 'myunit')
               if (res.newUserID) {
                await this.func(res.newUserID);
                let unitdata = {
                  ywbh: res.ywbh,
                  hdxh: res.hdxh,
                  fddbrqc: this.$refs.company.person,
                };
                let rgsdata={
                  fzrqch: this.$refs.company.wtdlrqc,
                  dwlb: this.dwlb,
                  dwqch: this.$refs.company.name,
                }
               
                await this.share1(unitdata,rgsdata);
            
              } else {
                this.$confirm("注册失败.014MDX", [
                  {
                    text: "知道了",
                  },
                ]);
              }
        })
      }
      //政府审核
      else if(this.radioGroup=='2'){
        //2021-12-19 张老师要求删除相关单位管理代码
        //this.$router.push({path:'ctt/res/ndw/list',query:{ywdl:6518,ywxh:7643,params:this.objData}})

        this.objData.ywxh='21215'
        this.$router.push({path:'list_dwgl',query:{params:this.objData}})
      }
    },
	/**
	 * 20220507重庆需求,对经纪机构和租赁企业的备案通过市租赁平台进行核验
	 */
	async validateZlxx(dwqch,zjhm,dwlb) {
		let  Zlvalidate = false;
		if(dwlb.indexOf("经纪")!=-1){
			dwlb='02';
		}else if(dwlb.indexOf("租赁")!=-1){
			dwlb='01';
		}else{
			dwlb='99';
		}
		let sendzl_Post={
			"DWQCH":dwqch,
			"ZJHM":zjhm,
			"DWLB":dwlb
		}
		await this.$http.post("/adiAllPost/rent-check-jjjgzzba", sendzl_Post).then(async res => {
			if(res.ZZBAXX && res.ZZBAXX.length>0){
					res.ZZBAXX.forEach( val => {
						console.log('租赁接口返回信息',val);
						if (val.ZT =='已备案') {
							console.log('已备案');
							Zlvalidate = true;
						}
					});
				}
			}).catch(async err => {
				console.log("err");
				await this.$loading.hide();
			});
		return  Zlvalidate;
	},
    async goPage() {
      if(this.btnAble){
        if (this.$refs.form.validate()) {
        //开发企业
        if (this.company) {
          this.objData={
              dwlb: this.dwlb,
              dwqch: this.$refs.company.name,
              zjlb: this.$refs.company.zjlb,
              zjhm: this.$refs.company.card,
              yyzz:this.$refs.company.yyzz,
              zzjgdm:this.$refs.company.zzjgdm,
              sshy: this.$refs.company.sshy,
              fddbrqc: this.$refs.company.person,
              fddbrzjlb: this.$refs.company.frdbzjmc,
              fddbrzjhm: this.$refs.company.frdbzjhm,
              txdz: this.$refs.company.txdz,
              qyzzzsh: this.$refs.company.qyzzzsh,
              fzrqch: this.$refs.company.wtdlrqc,
              fzrzjhm: this.$refs.company.wtdlrzjhm,
              fzrlxdh: this.$refs.company.wtdlrlxdh,
              dwlxdh:this.$refs.company.dwlxdh
            }
          // if(window.baseConfig.versionType.indexOf('重庆')!=-1&&this.dwlb=='开发企业'){
          //         this.dialog=true
          // }else{
           await this.$http
            .post("/organization/register", this.objData)
            .then(async (res) => {
              if (res.newUserID) {
                await this.func(res.newUserID);
                let unitdata = {
                  ywbh: res.ywbh,
                  hdxh: res.hdxh,
                  fddbrqc: this.$refs.company.person,
                };
                let rgsdata={
                  fzrqch: this.$refs.company.wtdlrqc,
                  dwlb: this.dwlb,
                  dwqch: this.$refs.company.name,
                }
                
                await this.share1(unitdata,rgsdata);
            
              } else {
                this.$confirm("注册失败.014MDX", [
                  {
                    text: "知道了",
                  },
                ]);
              }
            });
         //10月12日据文鑫新接口需求需要修改注册方式
          
          //}
         
        }
        //银行
        else if (this.money) {
          await this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.money.name,
              zjlb: this.$refs.money.zjlb,
              zjhm: this.$refs.money.card,
              yyzz:this.$refs.money.yyzz,
              zzjgdm:this.$refs.money.zzjgdm,
              sshy: this.$refs.money.sshy,
              fddbrqc: this.$refs.money.person,
              fddbrzjlb: this.$refs.money.frdbzjmc,
              fddbrzjhm: this.$refs.money.frdbzjhm,
              dwfzrmc:this.$refs.money.fzperson,
              txdz: this.$refs.money.txdz,
              fzrqch: this.$refs.money.wtdlrqc,
              fzrzjhm: this.$refs.money.wtdlrzjhm,
              fzrlxdh: this.$refs.money.wtdlrlxdh,
              dwlxdh:this.$refs.money.dwlxdh
            })
            .then(async (res) => {
              if (res.newUserID) {
                await this.func(res.newUserID);
                let unitdata = {
                  ywbh: res.ywbh,
                  hdxh: res.hdxh,
                  fddbrqc: this.$refs.money.person,
                  dwfzr:this.$refs.money.fzperson,
                };
                let rgsdata={
                  fzrqch: this.$refs.money.wtdlrqc,
                  dwlb: this.dwlb,
                  dwqch: this.$refs.money.name,
                }
                await this.share(unitdata,rgsdata);
              } else {
                this.$confirm("注册失败.014MDX", [
                  {
                    text: "知道了",
                  },
                ]);
              }
            });
        }
        //政府单位
        else if (this.government) {
          if(this.$refs.government.xzqhxh){
            await this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.government.name,
              zjlb: this.$refs.government.zjlb,
              zjhm: this.$refs.government.card,
              sshy: this.$refs.government.sshy,
              fddbrqc: this.$refs.government.person,
              fddbrzjlb: this.$refs.government.frdbzjmc,
              fddbrzjhm: this.$refs.government.frdbzjhm,
              txdz: this.$refs.government.txdz,
              fzrqch: this.$refs.government.wtdlrqc,
              fzrzjhm: this.$refs.government.wtdlrzjhm,
              fzrlxdh: this.$refs.government.wtdlrlxdh,
              dwlxdh:this.$refs.government.dwlxdh,
              xzqhxh:this.$refs.government.xzqhxh
            })
            .then(async (res) => {
              if (res.newUserID) {
                await this.func(res.newUserID);
                if (!this.dqstate) {
                let unitdata = {
                  ywbh: res.ywbh,
                  hdxh: res.hdxh,
                  fddbrqc: this.$refs.government.person,
                };
                let rgsdata={
                  fzrqch: this.$refs.government.wtdlrqc,
                  dwlb: this.dwlb,
                  dwqch: this.$refs.government.name,
                }
                await this.share1(unitdata,rgsdata);
                }
              } else {
                this.$confirm("注册失败.014MDX", [
                  {
                    text: "知道了",
                  },
                ]);
              }
            });
          }else{
            this.$confirm('行政区划-区县不能为空!',[{
              text:'知道了'
            }])
          }
        }
        //中介机构
        else if (this.resouce) {
		  if(window.baseConfig.versionType.indexOf('重庆')!==-1 && this.dwlb=='经纪企业'){
			  let zlbzBoolean = await this.validateZlxx(this.$refs.resouce.name,this.$refs.resouce.card,this.dwlb);
			  if(!zlbzBoolean){
			  	await this.$confirm('请登录【重庆市住房租赁服务平台(http://fwgl.zfcxjw.cq.gov.cn:8989/hlscs-web/toCq_b?city=cq)】，办理房地产经纪机构备案！', [{text: '知道了',onPress: async () => {
			  				return false;
			  			}
			  		}
			  	]);								
			  }else{
				 await this.$http
				   .post("/organization/register", {
				     dwlb: this.dwlb,
				     dwqch: this.$refs.resouce.name,
				     zjlb: this.$refs.resouce.zjlb,
				     zjhm: this.$refs.resouce.card,
				     yyzz:this.$refs.resouce.yyzz,
				     zzjgdm:this.$refs.resouce.zzjgdm,
				     sshy: this.$refs.resouce.sshy,
				     fddbrqc: this.$refs.resouce.person,
				     fddbrzjlb: this.$refs.resouce.frdbzjmc,
				     fddbrzjhm: this.$refs.resouce.frdbzjhm,
				     txdz: this.$refs.resouce.txdz,
				     qyzzzsh: this.$refs.resouce.jjjgbazm,
				     fzrqch: this.$refs.resouce.wtdlrqc,
				     fzrzjhm: this.$refs.resouce.wtdlrzjhm,
				     fzrlxdh: this.$refs.resouce.wtdlrlxdh,
				     dwlxdh:this.$refs.resouce.dwlxdh
				   })
				   .then(async (res) => {
				     if (res.newUserID) {
				       await this.func(res.newUserID);
				       let unitdata = {
				         ywbh: res.ywbh,
				         hdxh: res.hdxh,
				         fddbrqc: this.$refs.resouce.person,
				       };
				       let rgsdata={
				         fzrqch: this.$refs.resouce.wtdlrqc,
				         dwlb: this.dwlb,
				         dwqch: this.$refs.resouce.name,
				         
				       }
				 				await this.share1(unitdata,rgsdata);
				     } else {
				       this.$confirm("注册失败.014MDX", [
				         {
				           text: "知道了",
				         },
				       ]);
				     }
				   });  
			  }
		  }else{
			 await this.$http
			   .post("/organization/register", {
			     dwlb: this.dwlb,
			     dwqch: this.$refs.resouce.name,
			     zjlb: this.$refs.resouce.zjlb,
			     zjhm: this.$refs.resouce.card,
			     yyzz:this.$refs.resouce.yyzz,
			     zzjgdm:this.$refs.resouce.zzjgdm,
			     sshy: this.$refs.resouce.sshy,
			     fddbrqc: this.$refs.resouce.person,
			     fddbrzjlb: this.$refs.resouce.frdbzjmc,
			     fddbrzjhm: this.$refs.resouce.frdbzjhm,
			     txdz: this.$refs.resouce.txdz,
			     qyzzzsh: this.$refs.resouce.jjjgbazm,
			     fzrqch: this.$refs.resouce.wtdlrqc,
			     fzrzjhm: this.$refs.resouce.wtdlrzjhm,
			     fzrlxdh: this.$refs.resouce.wtdlrlxdh,
			     dwlxdh:this.$refs.resouce.dwlxdh
			   })
			   .then(async (res) => {
			     if (res.newUserID) {
			       await this.func(res.newUserID);
			       let unitdata = {
			         ywbh: res.ywbh,
			         hdxh: res.hdxh,
			         fddbrqc: this.$refs.resouce.person,
			       };
			       let rgsdata={
			         fzrqch: this.$refs.resouce.wtdlrqc,
			         dwlb: this.dwlb,
			         dwqch: this.$refs.resouce.name,
			         
			       }
			 				await this.share1(unitdata,rgsdata);
			     } else {
			       this.$confirm("注册失败.014MDX", [
			         {
			           text: "知道了",
			         },
			       ]);
			     }
			   }); 
		  }
        }
        //非开发企业
        else if (this.other) {
          await this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.other.name,
              zjlb: this.$refs.other.zjlb,
              zjhm: this.$refs.other.card,
              yyzz:this.$refs.other.yyzz,
              zzjgdm:this.$refs.other.zzjgdm,
              sshy: this.$refs.other.sshy,
              fddbrqc: this.$refs.other.person,
              fddbrzjlb: this.$refs.other.frdbzjmc,
              fddbrzjhm: this.$refs.other.frdbzjhm,
              txdz: this.$refs.other.txdz,
              fzrqch: this.$refs.other.wtdlrqc,
              fzrzjhm: this.$refs.other.wtdlrzjhm,
              fzrlxdh: this.$refs.other.wtdlrlxdh,
              dwlxdh:this.$refs.other.dwlxdh
            })
            .then(async (res) => {
              if (res.newUserID) {
                await this.func(res.newUserID);
                let unitdata = {
                  ywbh: res.ywbh,
                  hdxh: res.hdxh,
                  fddbrqc: this.$refs.other.person,
                };
                let rgsdata={
                  fzrqch: this.$refs.other.wtdlrqc,
                  dwlb: this.dwlb,
                  dwqch: this.$refs.other.name,
                }
                await this.share1(unitdata,rgsdata);
              } else {
                this.$confirm("注册失败.014MDX", [
                  {
                    text: "知道了",
                  },
                ]);
              }
            });
        }
        //保证企业
        else if (this.bz) {
          await this.$http
            .post("/organization/register", {
              dwlb: this.dwlb,
              dwqch: this.$refs.bz.name,
              zjlb: this.$refs.bz.zjlb,
              zjhm: this.$refs.bz.card,
              yyzz:this.$refs.bz.yyzz,
              zzjgdm:this.$refs.bz.zzjgdm,
              sshy: this.$refs.bz.sshy,
              zhlb: this.$refs.bz.zhlb,
              khyh: this.$refs.bz.khyh,
              yhzh: this.$refs.bz.yhzh,
              fddbrqc: this.$refs.bz.person,
              fddbrzjlb: this.$refs.bz.frdbzjmc,
              fddbrzjhm: this.$refs.bz.frdbzjhm,
              txdz: this.$refs.bz.txdz,
              qyzzzsh: this.$refs.bz.qyzzzsh,
              fzrqch: this.$refs.bz.wtdlrqc,
              fzrzjhm: this.$refs.bz.wtdlrzjhm,
              fzrlxdh: this.$refs.bz.wtdlrlxdh,
              dwlxdh:this.$refs.bz.dwlxdh
            })
            .then(async (res) => {
              if (res.newUserID) {
                await this.func(res.newUserID);
                let unitdata = {
                  ywbh: res.ywbh,
                  hdxh: res.hdxh,
                  fddbrqc: this.$refs.bz.person,
                };
                let rgsdata={
                  fzrqch: this.$refs.bz.wtdlrqc,
                  dwlb: this.dwlb,
                  dwqch: this.$refs.bz.name,
                }
                await this.share1(unitdata,rgsdata);
              } else {
                this.$confirm("注册失败.014MDX", [
                  {
                    text: "知道了",
                  },
                ]);
              }
            });
        }
        //有房家庭
        else {
          if (this.dwlb === "有房家庭") {
            await this.$http
              .post("/organization/register", {
                dwlb: this.dwlb,
              })
              .then((res) => {
                console.log(res);
                if (res.newUserID) {
                  this.func(res.newUserID);
                } else {
                  this.$confirm("注册失败.014MDX", [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              });
          }
        }
        }
      }
      else{
        this.$confirm('请先点击右边栏搜索按钮,完善单位注册信息.014MDX',[
          {
            text:'知道了'
          }
        ])
      }
    },
    // agreeFn(e){
    //   if(e){
    //     this.$router.replace("/agreement?id=2");
    //   }
    // },
    seeAgreement() {
      this.$router.replace("/agreement?id=2");
    },
    selectType(e) {
      this.btnAble=false;
      this.dwlb = e;
      switch (e) {
        case "开发企业":
        case "政策性企业":
        case "有房单位":
          this.company = true;
          this.money = false;
          this.government = false;
          this.resouce = false;
          this.other = false;
          this.bz = false;
          this.dqstate = false;
          break;
        case "银行":
          this.money = true;
          this.company = false;
          this.government = false;
          this.resouce = false;
          this.other = false;
          this.bz = false;
          this.dqstate = false;
          break;
        case "住建/房管":
        case "资规局":
        case "行政审批局":
        case "法院":
          this.government = true;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.bz = false;
          this.dqstate = false;
          break;
        case "经纪企业":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = true;
          this.other = false;
          this.bz = false;
          this.dqstate = false;
          break;
        case "权籍调查企业":
        case "测绘企业":
        case "担保企业":
        case "设计企业":
        case "施工企业":
        case "监理企业":
        case "物管企业":
        case "装修企业":
        case "勘查企业":
        case "勘测企业":
        case "租赁企业":
        case "房地产协会":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = true;
          this.bz = false;
          this.dqstate = false;
          break;
        case "保证企业":
          this.government = false;
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.bz = true;
          this.dqstate = false;
          break;
        default:
          this.government = true;
          if (e === "有房家庭") {
            this.government = false;
            this.dqstate = true;
          }
          if (e === "体验用户" || e === "研发人员") {
            this.dqstate = true;
          }
          this.company = false;
          this.money = false;
          this.resouce = false;
          this.other = false;
          this.bz = false;
      }
    },
    async func(data) {
      await this.$loading.show();
      await this.$http
        .get(`/sys/login/changeRoleType?grxh=${data}`, { bitload: false })
        .then(async (res1) => {
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$bit.storage.setItem("isLogin", true);
          await this.$bit.storage.setItem("isToken", res1);
          await this.$store.commit("isLogin", true);
          await this.$store.commit("isToken", res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async (res) => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit("userInfo/set", res);
              await this.$loading.hide();
              if (this.dqstate) {
                await this.$message.success("注册成功!");
                await this.$router.replace("/index");
              }
            });
          }, 1000);
        })
        .catch(async (err) => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$confirm("注册失败,请重新登录.014MDX", [
            {
              text: "知道了",
              onPress: async () => {
                await this.$router.replace("/login");
              },
            },
          ]);
        });
    },
    //银行
    share(unitdata,rgsdata) {
      let shareConfig = {
        config4: `${rgsdata.fzrqch}(${"单位管理员"}),申请注册${rgsdata.dwlb}
                  -
                  ${rgsdata.dwqch}`,
        config3: `请分享此二维码给法定代表人或单位负责人审核`,
      };
      let sessionId = "shareConfig_" + this.$bit.uuid();
      this.$bit.session.setItem(sessionId, JSON.stringify(shareConfig));
      this.$loading.hide();
      this.$bit.router.replace("/share", {
        share: `bitscan/unitfr?ywbh=${unitdata.ywbh}&hdxh=${unitdata.hdxh}&fddbrqc=${unitdata.fddbrqc}&dwfzr=${unitdata.dwfzr}`,
        shareType: sessionId,
      });
    },
    //非银行
    share1(unitdata,rgsdata) {
      console.log(101,unitdata,rgsdata)
      let shareConfig = {
        config4: `${rgsdata.fzrqch}(${"单位管理员"}),申请注册${rgsdata.dwlb}
                  -
                  ${rgsdata.dwqch}`,
        config3: `请分享此二维码给法定代表人审核`,
      };
      this.$bit.shareCodeFn(shareConfig, '/unitfr', `ywbh=${unitdata.ywbh}&hdxh=${unitdata.hdxh}&fddbrqc=${unitdata.fddbrqc}`,false)
      // let sessionId = "shareConfig_" + this.$bit.uuid();
      // sessionStorage.setItem(sessionId, JSON.stringify(shareConfig));
      // this.$loading.hide();
      // this.$bit.router.replace("/share", {
      //   share: `bitscan/unitfr?ywbh=${unitdata.ywbh}&hdxh=${unitdata.hdxh}&fddbrqc=${unitdata.fddbrqc}`,
      //   shareType: sessionId,
      // });
    },
  },
};
</script>
<style scoped>
</style>