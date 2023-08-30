<template>
    <!-- 活动 -->
<div class="modules-div">
    <div class="modules-content">
        <v-card outlined>
            <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="房屋性质" v-model="wxzj.fwxz"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="房屋用途" v-model="wxzj.zz"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交存标准" v-model="wxzj.bz"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交存银行" v-model="wxzj.yh"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交存账户" v-model="wxzj.zh"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交存金额" suffix="元" v-model="wxzj.jcje"></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </div>
</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
name:'wxzjys',
props:{
    
},
data(){
    return{
        formRules,
        hdData:{},
        wxzj:{
            fwxz:'商品房',
            zz:'住宅',
            bz:'50元/平方米',
            yh:'中国建设银行',
            zh:'1234567890',
            jcje:'2000',
        }
    }
},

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
.add-btn{
    min-width: initial !important;
    padding: 0 !important;
}
.del-btn{
    position: absolute;
    right: 5px;
    top: 2px;
    z-index: 1;
    min-width: initial !important;
    padding: 0 !important;
}
</style>
