<template>
<v-form ref="form_dtyq" lazy-validation >
	<div class="page-zjjg" ref="pageZjjg" v-if="!ifShow">
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			:class="{ vertical: $bit.deviceType == 'PC' }"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType == 'PC' ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true"
			:prev-icon="undefined"
			:next-icon="undefined"
            v-if='tabArr.length>0'
		>
		    <!-- 所有业务 -->
			<template v-for='yq in tabArr'>
				<v-tab :href="'#'+yq.yqbt +'tab'"  :key="yq.yqbt+'tab'" :title="yq.yqbt">
					<span>{{yq.yqbt}}</span>
				</v-tab>
				<v-tab-item :value="yq.yqbt+'tab'" :key="yq.yqbt+'tab'">
					<div class="modules-div" >
                        <div class="modules-content" v-for='(fenzu,fenzu_index) in yq.fzxxList' :key="fenzu.fzmc+fenzu_index">
                            <div class="bit-title"><bit-title :title="fenzu.fzmc"></bit-title></div>
                            <v-card outlined>
                                <v-card-text class="pa-2 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col
                                            v-for="zd in fenzu.ziduanList"
                                            :key="'zd' + zd.zdzwmc"
                                            class="pa-0 px-2"
                                            cols="12"
                                            sm="12"
                                            md="6"
                                            lg="4"
                                        >
                                            <template v-if="zd.xslx == 'input'">
                                            <bit-input
                                                :disabled="zd.sm.disabled"
                                                :append-icon="zd.sm.appendIcon"
                                                auto-grow
                                                :clearable="zd.sm.clearable"
                                                :required='zd.sm.required'
                                                :suffix="zd.sm.suffix"
                                                :maxlength="zd.sm.maxlength"
                                                :label="zd.zdzwmc"
                                                v-model="zd.modelVal"
                                                :hint="zd.sm.message"
                                            >
                                            </bit-input>
                                            </template>
                                            <template v-if="zd.xslx == 'date'">
                                            <bit-date
                                                :label="zd.zdzwmc"
                                                auto-grow
                                                v-model="zd.modelVal"
                                                :clearable="zd.sm.clearable"
                                                :today="false"
                                                :disabled="zd.sm.disabled"
                                                :required='zd.sm.required'
                                              
                                            ></bit-date>
                                            </template>
                                            <template v-if="zd.xslx == 'select'">
                                            <bit-select
                                                :label="zd.zdzwmc"
                                                auto-grow
                                                v-model="zd.modelVal"
                                                :clearable="zd.sm.clearable"
                                                :disabled="zd.sm.disabled"
                                                :items="zd.sm.items"
                                                :itemText="zd.sm.itemText"
                                                :itemValue="zd.sm.itemValue"
                                                :required='zd.sm.required'
                                                :noDefault='true'
                                            ></bit-select>
                                            </template>
                                        </v-col>
                                    </v-row>
                                </v-card-text>
                            </v-card>
                        </div>
                        <!-- 添加仅让政府看到的信息 -->
                    </div>
                    <!-- 附件展示框 -->
				</v-tab-item>
			</template>
        
		</v-tabs>

	</div>
</v-form>
</template>

<script>
import Vue from 'vue'
import { nameExit } from '@/pages/apply/name';
import { formRules } from "@/common/validate-rules.js";





export default {
	inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],

	name:'dtyq_pz',
	data() {
		return {
            tabArr: [],
            tab:{},
            ywdy: null,
            ywbh: null,
            ywxh: null,
            ifShow: true,
            nameExit,
            grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
            btnType: {},
            zjlbData: [],
            canEdit: true,
       
         
        };
	},
	async mounted() {
       this.$api.getDtyq({ ymly: this.$route.query.ym }).then(res=>{
           this.tabArr = res.yqList
           this.ifShow = false
       })
       
	},
	watch:{
      
        
    },
	methods: {

    }
};
</script>
<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height:  calc(100% - 140px)
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
    overflow-x: hidden;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
    
}
.add-btn-two {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
    position: absolute;
    top:0px;
   right:0px    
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
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  
  
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}

.bit-required-dtyq{
    color: #ff5252 !important;
    font-weight: 700;
	label{
        padding-bottom: 4px;
    }
  
}
::v-deep.v-text-field .v-label{
    color: #ff5252 !important;
}
::v-deep .v-messages__message{
    color: #ff5252 !important;
}
.titlestring{
    color: #ff5252 !important;
}
.jghs-zt{
    font-size: 16px;
    height: 20px;
    line-height: 20px;
    padding-top: 10px;
    color: #f6844a;
}
</style>
