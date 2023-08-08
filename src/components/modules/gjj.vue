<template>
    <div class="modules-div" v-if="info">
        <div class="bit-title">
            <bit-title title="抵押信息"></bit-title>
        </div>
        <div class="modules-content">
            <v-card class="pt-6" outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input  disabled  auto-grow label="贷款开始时间" v-model="info.DKKSSJ" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input  disabled  auto-grow label="贷款结束时间" v-model="info.DKJSSJ" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input   disabled auto-grow label="网签合同号" v-model="info.WQHTBH" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled   auto-grow label="贷款金额" v-model="info.ZZQSE" ></bit-input>
                        </v-col>
                    </v-row>
                    <v-row class="pa-0 ma-0" v-for="(item,index) in info.JYZ" :key="'111'+index">
                        <v-row class="pa-0 ma-0" v-if="item.LB=='抵押人'">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input  disabled  auto-grow label="抵押人姓名" v-model="item.QC" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input  disabled  auto-grow label="抵押人手机号码" v-model="item.SJHM" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input  disabled  auto-grow label="抵押人证件号码" v-model="item.ZJHM" ></bit-input>
                            </v-col>
                        </v-row>
                    </v-row>
                    <v-row class="pa-0 ma-0" v-for="(item,index) in info.FWXX" :key="'111'+index">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input  disabled  auto-grow label="房屋坐落" v-model="item.FWZL" ></bit-input>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </div>
    </div>
</template>
<script>
export default {
    name:'gjj',
    props: {
        ywbh: {
            type: String,
            default: () => {
                return '';
            },
        },
    },
    created(){
        console.log('111111')
        this.$http.post('/spfzjjg/gjjGetDkxx',{ywbh:this.ywbh}).then(res=>{
            let data = JSON.parse(res)
            console.log(data)
            this.info = data.data
        })
    },
    data(){
        return{
            info:null
        }
    },
    

    }

</script>