<template>
    <div class="page">
        <div  class="page-content-two"  >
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
                v-if='!isEdit'
            >
            <v-tab href="#tab_user" key="tab_user">
                    <span>业务</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <bit-input 
						auto-grow 
						uppercase
						:label="'业务名称'"  
						v-model="ywmc"
						suffix="元"
					></bit-input>
                </v-tab-item>

                <v-tab href="#zijin" key="zijin">
                    <span>资金信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="zijin" key="zijin">
                  
                </v-tab-item>
            </v-tabs>
       
        </div>
    </div>
</template>

<script>

export default {
    name:'fwfh_xq',
    data(){
        return{
            ywmc:'维修资金付款'
        }
    }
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
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: 100%;
    overflow-y: scroll;
    overflow-x: hidden;
}
</style>