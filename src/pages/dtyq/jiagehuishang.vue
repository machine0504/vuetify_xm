<template>
    <div>
         <div class="bit-title"><bit-title title="价格自律信息"></bit-title></div>
         <v-card outlined>
            <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col v-if="ywdata.jd_f.zhlist[0].kgjgwyqk!=''&&ywdata.jd_f.zhlist[0].kgjgwyqk!=null&&ywdata.jd_f.zhlist[0].kgjgwyqk!=undefined" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="开工、竣工是否违约情况" disabled :items="$selectList.boolean"  item-text="dickey" item-value="dicvalue"   :noDefault='true'  v-model="ywdata.jd_f.zhlist[0].kgjgwyqk"></bit-select>
                    </v-col>
                     <v-col  v-if="ywdata.jd_f.zhlist[0].twyxtpqzgj!=''&&ywdata.jd_f.zhlist[0].twyxtpqzgj!=null&&ywdata.jd_f.zhlist[0].twyxtpqzgj!=undefined"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled label="同物业形态片区最高价" v-model="ywdata.jd_f.zhlist[0].twyxtpqzgj" suffix="元/㎡"></bit-input>
                    </v-col>
                     <v-col v-if="ywdata.jd_f.zhlist[0].twyxtpqzgjxmmc!=''&&ywdata.jd_f.zhlist[0].twyxtpqzgjxmmc!=null&&ywdata.jd_f.zhlist[0].twyxtpqzgjxmmc!=undefined" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled label="同物业形态片区最高价的项目名称" v-model="ywdata.jd_f.zhlist[0].twyxtpqzgjxmmc" suffix="元/㎡"></bit-input>
                    </v-col>
                     <v-col v-if="ywdata.jd_f.zhlist[0].twyxtpqzgjdjsj!=''&&ywdata.jd_f.zhlist[0].twyxtpqzgjdjsj!=null&&ywdata.jd_f.zhlist[0].twyxtpqzgjdjsj!=undefined" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled label="同物业形态片区最高价的定价时间" v-model="ywdata.jd_f.zhlist[0].twyxtpqzgjdjsj" suffix="元/㎡"></bit-input>
                    </v-col>
                     <v-col v-if="ywdata.hd.sjly!=''&&ywdata.hd.sjly!=null&&ywdata.hd.sjly!=undefined" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select label="同物业形态是否为首次申报价格会商" disabled :items="$selectList.boolean"  item-text="dickey" item-value="dicvalue"   :noDefault='true'  v-model="ywdata.hd.sjly"></bit-select>
                    </v-col>
                    <v-col  v-if="ywdata.hd.sjly+''=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input  auto-grow  label="同物业形态上期备案建面单价" disabled v-model="ywdata.jd_f.zhlist[0].sqbajmdj" suffix="元/㎡"></bit-input>
                    </v-col>
                    <v-col  v-if="ywdata.hd.sjly+''=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow  label="同物业形态上期网签建面单价" disabled v-model="ywdata.jd_f.zhlist[0].sqwqjmdj" suffix="元/㎡"></bit-input>
                    </v-col>
                    <v-col v-if="ywdata.hd.sjly+''=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date auto-grow  label="同物业形态上期定价时间" disabled v-model="ywdata.jd_f.zhlist[0].sqdjsj" date :today="false"></bit-date>
                    </v-col>
                    <v-col  v-if="ywdata.hd.sjly+''=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow  label="同物业形态已批预售面积" disabled v-model="ywdata.jd_f.zhlist[0].ypysmj" ></bit-input>
                    </v-col>
                     <v-col v-if="ywdata.jd_ql.syq[0].cjjg&&ywdata.jd_ql.syq[0].cjjg!=''&&ywdata.jd_ql.syq[0].cjjg!=null&&ywdata.jd_ql.syq[0].cjjg!=undefined"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled label="议定价格" v-model="ywdata.jd_ql.syq[0].cjjg" suffix="元/㎡"></bit-input>
                    </v-col>
                    <v-col v-if="ywdata.jd_ql.syq[0].htsxrq&&ywdata.jd_ql.syq[0].htsxrq!=''&&ywdata.jd_ql.syq[0].htsxrq!=null&&ywdata.jd_ql.syq[0].htsxrq!=undefined" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :today="false" disabled auto-grow label="会商日期" v-model="ywdata.jd_ql.syq[0].htsxrq" date   ></bit-date>
                    </v-col>
                </v-row>
            </v-card-text>
         </v-card>
         <div class="bit-title"><bit-title title="价格自律意见"></bit-title></div>
         <v-card outlined>
            <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" v-if="yishen&&yishen!=''&&yishen!=null&&yishen!=undefined"  cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow label="一审意见" disabled    v-model="yishen"></bit-input>
                    </v-col>
                    <v-col   v-if="ershen&&ershen!=''&&ershen!=null&&ershen!=undefined&&sjywmc=='价格会商'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled label="二审意见" v-model="ershen" ></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
         </v-card>
         <div v-if="sjywmc!='价格会商'" class="bit-title"><bit-title title="幢历史价格"></bit-title></div>
         <v-card v-if="sjywmc!='价格会商'" outlined>
            <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <!-- <v-col v-for='item in pricHistory' :key='item.lh'  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled :label="item.lh+'历史议定价格'" v-model="item.price" ></bit-input>
                    </v-col> -->
                    <v-col v-for='(item,index) in pricHistory' :key='item.ywbh' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled :label="'历史议定价格'+(index+1)" v-model="item.cjjg" ></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
         </v-card>
    </div>
</template>

<script>
export default {
    name:'jiagehuishang',
     props:{
        ywdata:{
			type:Object,
			default:()=>{
				return false
			}
		},
        yishen:{
			type:String,
			default:()=>{
				return ''
			}
		},
        ershen:{
			type:String,
			default:()=>{
				return ''
			}
		},
        pricHistory:{
            type:Array,
            default:()=>{
				return []
			}
        },
        sjywmc:{
            type:String,
			default:()=>{
				return ''
			}
        }
       
    },
}
</script>