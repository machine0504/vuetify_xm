<template>
    <div class="modules-div">
        <div class="bit-title">
            <bit-title title="抵押信息"></bit-title>
        </div>
        <div class="modules-content">
            <v-card class="pt-6" outlined>
                <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input    auto-grow label="自来水用户号" 
                ></bit-input>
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
            this.info = res
        })
    },
    data(){
        return{
            info:null
        }
    },
    

    }

</script>