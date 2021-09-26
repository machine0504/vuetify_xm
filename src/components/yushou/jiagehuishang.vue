<template>
<div>
<v-form ref="form" lazy-validation>
	<template v-if="data.jd_f.zhlist.length > 0">
        <div class="modules-div">
            <v-card flat>
            <div class="bit-title"><bit-title title="业务"></bit-title></div>
                <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </v-card>
        </div>
        <div class='modules-div'>
            <div class="bit-title"><bit-title title="价格"></bit-title></div>
            <v-card outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="申报建面单价(元/平米)"  :disabled="!canEdit"   auto-grow clearable></bit-input></v-col> -->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地成本(元/平米)" :disabled="!canEdit" v-model="jiage.tdcb"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建安成本(元/平米)" :disabled="!canEdit" v-model="jiage.jacb"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="运营成本(元/平米)" :disabled="!canEdit" v-model="jiage.yycb"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="应缴税费(元/平米)" :disabled="!canEdit" v-model="jiage.yjsf"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装修费用(元/平米)" :disabled="!canEdit" v-model="jiage.zxfy"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他(元/平米)" :disabled="!canEdit" v-model="jiage.qtfy"  auto-grow clearable></bit-input></v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </div>

        <div class='modules-div'>
            <div class="bit-title"><bit-title title="上期同业态价格信息"></bit-title></div>
            <v-card outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期备案建面单价(元/平米)" :disabled="!canEdit" v-model="jiage.sqbajmdj"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期网签建面单价(元/平米)" :disabled="!canEdit" v-model="jiage.sqwqjmdj"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="上期定价时间" v-model="jiage.sqdjsj"  :today="false"  auto-grow clearable></bit-date></v-col>
                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="同物业形态片区最高价(元/平米)" v-model="jiage.twyxtpqzgj"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="同物业形态片区最高价的项目名称" v-model="jiage.twyxtpqzgjxmmc"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="同物业形态片区最高价的定价时间" v-model="jiage.twyxtpqzgjdjsj" TWYXTPQZGJDJSJ :today="false"  ></bit-date></v-col> -->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="已批预售面积(平米)" :disabled="!canEdit" v-model="jiage.ypysmj"  auto-grow clearable></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="开工、竣工是否违约情况" :disabled="!canEdit" v-model="jiage.kgjgwyqk"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue" clearable></bit-select></v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </div>

        <!-- <div class="modules-div"   v-for="(item,i) in data.jd_f.zhlist" :key="i">
            <v-card flat>
            <div class="bit-title"><bit-title title="价格备案"></bit-title></div>
                <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="data.jd_f.zhlist[i].lh" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="data.jd_f.zhlist[i].zl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否实行价格备案" :disabled="!canEdit" v-model="data.jd_f.zhlist[i].sfsxjgba" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅备案建面均价" :disabled="!canEdit" v-model="data.jd_f.zhlist[i].pzzzjj" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="住宅价格折扣优惠情况" v-model='data.jd_f.zhlist[i].zzjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="商业备案建面均价" :disabled="!canEdit" v-model="data.jd_f.zhlist[i].pzsyjj" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="商业价格折扣优惠情况" v-model='data.jd_f.zhlist[i].syjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="办公备案建面均价" :disabled="!canEdit" v-model="data.jd_f.zhlist[i].pzbgjj" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="办公价格折扣优惠情况" v-model='data.jd_f.zhlist[i].bgjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit" clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="车位备案建面均价" :disabled="!canEdit" v-model="data.jd_f.zhlist[i].pzcwjj" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="车位价格折扣优惠情况" v-model='data.jd_f.zhlist[i].cwjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工业备案建面均价" v-model='data.jd_f.zhlist[i].pzgyjj' :disabled="!canEdit" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="工业价格折扣优惠情况" v-model='data.jd_f.zhlist[i].gyjgzkyhqk' :items="youhui" item-text="text" item-value="value"  :disabled="!canEdit" clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="仓储备案建面均价" v-model='data.jd_f.zhlist[i].pzccjj' :disabled="!canEdit" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="仓储价格折扣优惠情况" v-model='data.jd_f.zhlist[i].ccjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他备案建面均价" :disabled="!canEdit" v-model="data.jd_f.zhlist[i].pzqtjj" clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="其他价格折扣优惠情况" v-model='data.jd_f.zhlist[i].qtjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
                            </v-row>
                    </v-card-text>
                </v-card>
            </v-card>
        
        
        </div> -->
	</template>	
</v-form>
   
</div>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';

export default {
    components: { },
  name:"jiagehuishang",
  props: {
        canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
        
		data: {
			type: Object,
			default: () => {
				return {};
			}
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
      
	},
    mounted(){
		for(let i in this.jiage){
			this.jiage[i] = this.data.jd_f.zhlist[0][i]
		}
    },
    data() {
		return {
		   formRules,
		   nameExit,
		   grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
           sfsxjgba:'是',
            qqwygl:'是',
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
            dialogm1: '',
            choosedArr:[
				{
					hlist:[]
				}
			],
			choosedArrIndex:0,
            allurl:"",

            carouselModel: 0,
		
			danYuanHao:0,
            hasChoose:true, 
            dialogFWXX: false,

            dialog: false,
            nsdj:null,
			mpjj:null,

            itemsFWXX:{
			  ywxl:"",
			},
         
            
            valid_piliang: true,

            zxsp:null,
            zhuanglist:[],
            danyuanIndex:[],
			allChoose:[],

			youhui:[{text:'0.95',value:'0.95'},
			        {text:'0.96',value:'0.96'},
					{text:'0.97',value:'0.97'},
					{text:'0.98',value:'0.98'},
					{text:'0.99',value:'0.99'},
					{text:'无',value:'无'}],

			jiage:{
				//sqbajmdj tdcb jacb yycb yjsf zxfy qtfy sqbajmdj sqwqjmdj sqdjsj twyxtpqzgj twyxtpqzgjxmmc twyxtpqzgjdjsj ypysmj kgjgwyqk
                
				tdcb:'',
				jacb:'',
				yycb:'',
				yjsf:'',
				zxfy:'',
				qtfy:'',
				sqbajmdj:'',
				sqwqjmdj:'',
				sqdjsj:'',
				twyxtpqzgj:'',
				twyxtpqzgjxmmc:'',
				twyxtpqzgjdjsj:'',
				ypysmj:'',
				kgjgwyqk:'',
				
			}
		};
	},  
    methods:{
        savezhuang(){
			//因为每一幢的数据相同 
			this.data.jd_f.zhlist.forEach(item=>{
				for(let key in this.jiage){
					console.log(key)
					item[key] = this.jiage[key]
				}
			})
        },
       
    }
}
</script>

<style lang="scss" scoped>

	
	
	.modules-content.pt-3{
		margin-bottom: 20px;
	}
	.modules-content {
		width: 100%;
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div {
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -12px;
	}
	.del-btn {
		position: relative;
		right: 9px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
	.step-tools{
		position: fixed;
		right:10px;
		bottom: 150px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool{
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #FFC35E, #FFA15B, #FB8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool_none{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool:hover{
			background-image: linear-gradient(to left, #FB8633, #FB8633, #FB8633);
		}
		.tool>i{
			color: #fff;
			font-size: 22px;
		}
	}
	.info-box{
	   
	    width: 100%;
	    .info-box-item{
	        height: 172px;
	        width: 100%;
	        padding-left: 20px;
	        box-sizing: border-box;
	        .info-title{
	            width: 100%;
	            height: 24px;
	            span{
	                  display: inline-block;
	                  width: 6px;
	                  
	                  height: 13px;
	                  background-color: #FFB25A;
	                  margin-right: 8px;
	            }
	        }
	        .info-file{
	            padding: 12px;
	            margin:  0 40px;
	           
	            height: 126px;
	            box-sizing: border-box;
	            position: relative;
	            .input{
	                position: absolute;
	                z-index: 10;
	                left: 12px;
	                top: 12px;
	                width: 102px;
	                height: 102px;
	                background: none;
	                cursor: pointer;
	                input{
	                    display: none;
	                }
	                label{
	                    display: inline-block;
	                    width: 100%;
	                    height: 100%;
	                   cursor: pointer;
	                }
	            }
	            .upload-file {
	                width: 102px ;
	                height: 102px ;
	                border: 1px dashed #8a8a8a;
	                padding-top: 0px ;
	                box-sizing: border-box;
	                margin-top: 0px ;
	                border-radius: 10px;
	                position: relative;
	               img{
	                    width: 100px ;
	                    height: 100px ;
	               }
	               .file-title{
	                   position: absolute;
	                   bottom: -30px;
	                   left: 50%;
	                   height: 30px;
	                   text-align: center;
	                   font-size: 16px;
	                   line-height: 30px;
	                   width: 200px;
	                   overflow:hidden;
	                   text-overflow:ellipsis;
	                    white-space:nowrap;
	                   transform: translate(-50%,0);
	               }
	               .delete-img{
	                    position: absolute;
	                    top:-15px;
	                    right: -15px;
	                    width: 30px;
	                    height: 30px;
	                    cursor: pointer;
	               }
	              
	              }
	        }
	    }
	}
	.a-upload {
		width:150px;
	    padding: 4px 10px;
	    height: 30px;
	    line-height: 20px;
	    position: relative;
	    cursor: pointer;
	    color: #888;
	    background: rgb(241, 242, 243);
	    border: 1px solid #ddd;
	    border-radius: 4px;
	    overflow: hidden;
	    display: inline-block;
		text-align: center;
	    *display: inline;
	    *zoom: 1
	}
	
	.a-upload  input {
	    position: absolute;
	    font-size: 100px;
	    right: 0;
	    top: 0;
	    opacity: 0;
	    filter: alpha(opacity=0);
	    cursor: pointer
	}
	
	.a-upload:hover {
	    color: #444;
	    background: #eee;
	    border-color: #ccc;
	    text-decoration: none
	}


//楼盘表的-----
		.stepper1{
			.error--text{
				color: rgb(85, 85, 85)!important;
			}
		}
		.stepperA{
			.v-carousel__item{
				height: auto!important;
				min-height:80px;
				// max-height:calc(100% - 100px); 
				max-height: calc(100vh - 100px); 
				// max-height: 400x;
			}
		}
		
		.ps__rail-x {
		  display: block;
		  z-index: 99; /*大于fixed table 的z-index*/
		}
		.aaa{
		  color:#3b8347;
		  border: solid 1px #d1d4d6;
		  text-align: center;
		  background-color: #f56839;
		  overflow-x: hidden;
		}
		.chaoChu{
		  white-space: nowrap;
		  overflow-x: scroll;
		}
		.chaoChu_col{
		  display:inline-block;
		  width: 100px;
		  margin-right: 10px;
		  margin-top: 12px;
		}
		
		.neibu_col{
		  position: relative;
		  top: 0;
		  height:100%;
		  overflow-x: scroll;
		  white-space: nowrap;
		  padding: 0;
		}
		.classCard{
		  /* background-color: #007ae1!important;
		  color: #000; */
		  width: 100px;
		  height: 30px;
		}
		.classCardWu{
		  width: 100px;
		  height: 26px;
		  background-color: #EAE9E8!important;
		  border: dashed 1px #ABF1CA;
		}
		.classCardWu2{
		  width: 100px;
		  height: 26px;
		}
		.spanZi{
		  position: absolute;
		  top:10%;
		  bottom: 0%;
		  left: 0;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		.spanZi_jg{
		  position: absolute;
		  bottom: 10%;
		  left: 5%;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		
		.spanIcon{
		  position: absolute;
		  left: 0%;
		  z-index: 5
		}
		#bbb{
		  padding: 0;
		//   margin-top: 15.9px;
		  margin-left: 10px;
		  /*  */
		  height: 50px;
		}
		.checkBox{
		  display: inline;
		}
.paddingbox{
	padding-bottom: 100px !important;
}
</style>