<template>
    <div class="page" v-if='!isLoad'>
        <div  :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
            <div @click='testsave' class="bit-title">
                <bit-title :title="'录入权力人信息'">
                    <template slot="btn">
                        <!-- 代理人模式 所有权-->
                        <template v-if="canEdit()">
                            <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        </template>
                    </template>
                </bit-title>
            </div>
            <template v-if="datainfo&&datainfo.jd_gr&&datainfo.jd_gr.length > 0">
				<template v-for="(gr, index) in datainfo.jd_gr">
                    <template v-if="gr.qllb == ywdy.hddy.hdczqllb&&(gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
                        <div class="modules-content" :key="'index_jd_gr' + index">
							<v-card outlined>
                                <div class="tool-btn-div" v-if="caneditinfo&&jd_length>1">
                                    <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                </div>
                                <v-card-text class="pa-1 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input 
                                                :disabled="!canEdit()" 
                                                :required="canEdit()"
                                                auto-grow 
                                                :label="'权力人姓名(名称)'"  
                                                v-model="gr.grqch"
                                                :rules="canEdit()?formRules.NOEmpty:[]"
                                            ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select
                                                :disabled="!canEdit()" 
                                                noDefault
                                                :required="canEdit()" 
                                                auto-grow 
                                                label="证件种类" 
                                                v-model="gr.zjlb" 
                                                :items="tempSelectList.zjzl_ty" 
                                                itemValue="dickey" 
                                                itemText="dicvalue" 
                                                :rules="canEdit()?formRules.NOEmpty:[]"
                                            ></bit-select>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input
                                                :disabled="!canEdit()" 
                                                :required="canEdit()"
                                                auto-grow 
                                                label="证件号码" 
                                                v-model="gr.zjhm"
                                                :rules="(gr.zjlb=='居民身份证'&&canEdit())?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
                                            ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select 
                                            :disabled="!canEdit()"
                                            required 
                                            auto-grow 
                                            label="共有情况" 
                                            v-model="gr.ql_gyqk"
                                            :items="tempSelectList.gyqk"
                                            itemValue="dicvalue" 
                                            itemText="dickey"
                                            @change="selectchange"
                                            noDefault
                                            >
                                            </bit-select>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.ql_gyqk == '按份共有'">
                                            <bit-input
                                                :disabled="!canEdit()"
                                                required 
                                                auto-grow 
                                                label="共有份额"
                                                v-model="gr.ql_gyfe"
                                                suffix="%"
                                                :rules="formRules.gyfeRules">
                                                </bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input 
                                                :disabled="!canEdit()" 
                                                :required="canEdit()"
                                                auto-grow 
                                                :label="'联系电话'"  
                                                v-model="gr.lxdh"
                                                :rules="canEdit()?formRules.NOEmpty:[]"
                                            ></bit-input>
                                        </v-col>
                                    </v-row>
                                </v-card-text>
                            </v-card>
                        </div>
                    </template>
                </template>
            </template>
            <div class="bit-title">
                <bit-title :title="'录入不动产信息'">
                </bit-title>
            </div>
            <div v-if="datainfo&&datainfo.jd_f" class="modules-content" :key="'index_jd_gr' + index">
                <v-card outlined>
                    <v-card-text class="pa-1 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    :disabled="!canEdit()" 
                                    :required="canEdit()"
                                    auto-grow 
                                    :label="'房屋/土地坐落'"  
                                    v-model="datainfo.jd_f.zl"
                                    :rules="canEdit()?formRules.NOEmpty:[]"
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    disabled 
                                    auto-grow 
                                    :label="'不动产单元号'"  
                                    v-model="datainfo.jd_f.zddjdydm"
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    disabled 
                                    auto-grow 
                                    :label="'用途'"  
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    disabled 
                                    auto-grow 
                                    :label="'面积'"  
                                ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input 
                                    disabled 
                                    auto-grow 
                                    :label="'土地使用期限'"  
                                ></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name:'apply_tddj',
    data(){
        return {
            isLoad:true,
            datainfo:{},
            caneditinfo:false,
            tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywdy = await this.getYwdy()
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        this.isLoad = false

    },
    methods:{
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //修改
		canEdit(){
			if(this.caneditinfo){
				return true
			}else{
				return  false
			}
		},
        selectchange(){
			 this.$forceUpdate();
		},
        addGrFn(){
            let gr = {}
            this.datainfo.jd_gr.push({
                qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
                grlb:'受让方',
                grqch: gr.grqch?gr.grqch:'',
                zjlb: gr.zjlb?gr.zjlb:'居民身份证',
                zjhm: gr.zjhm?gr.zjhm:'',
                lxdh: gr.lxdh?gr.lxdh:'',
                hj: gr.hj?gr.hj:'',
                wxno: gr.wxno?gr.wxno:'',
                dz: gr.dz?gr.dz:'',
                mz: gr.mz?gr.mz:'',
                gj: gr.gj?gr.gj:'',
                sshy: gr.sshy?gr.sshy:'',
                fzjg: gr.fzjg?gr.fzjg:'',
                sfyx: '1'
            })
		},
        async delGrFn(gr){
			await this.$loading.show();
            if(this.$bit.returnQLRLenFn(this.datainfo,this.ywdy.hddy).jdLen>1||gr.grlb.indexOf('代理')!=-1){
                gr.sfyx = '0';
                this.datainfo.zjr.splice(this.datainfo.zjr.findIndex(val => val.sfyx && val.sfyx === '0'), this.datainfo.zjr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
                this.datainfo.jd_gr.splice(this.datainfo.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0'), this.datainfo.jd_gr.findIndex(val => val.sfyx && val.sfyx === '0')>-1?1:0);
                await this.$loading.hide();
            }else{
                await this.$loading.hide();
                await this.$message.warning('至少需要一个权利人!');
            }	
		},

        testsave(){
            let saveobj = {
                ywxh:this.ywxh,
                hd:{
                    ywxlxh:this.ywdy.ywxl[0].ywdyxh
                },
                jd_f:{
                    zddjdydm:'202020303030BB09876F'
                },
                jd_gr:[],
                jd_ql:{},
            }
            this.$api.saveData(saveobj)
        },
    },
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height: 100%;
}
.page-content{
    box-sizing: border-box;
    padding: 10px;
    height: calc(100% - 120px);
    overflow-y: scroll;
    overflow-x: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: calc(100% - 60px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
</style>