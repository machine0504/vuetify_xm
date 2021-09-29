<template>
    <div class='iframe' v-if='!isLoad'>
        <iframe width="100%" :src='this.href' height="100%" v-if='isChongQing'>

        </iframe>
        <div v-if='!isChongQing' class="result-area" ref="resultRef">
				<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				:height="resultRefH-1"
				:mobile-breakpoint="959"
				hide-default-footer
				fixed-header
				disable-pagination
				disable-filtering
				disable-sort
		
				>
				<!-- 操作 -->
				<template v-slot:item.signUrl="{ item }">
					<span style="width: 0 !important;">
                        <a :href="item.signUrl">点击前往签字页面</a>
                    </span>
					
				</template>
				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
				</v-data-table>
        </div>
    </div>
</template>

<script>
export default {
    name:'qianziiframe',
    data(){
        return {
            ywbh:'',
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            isChongQing: window.baseConfig.versionType.indexOf('重庆')!=-1,
            href:'',
            listData:[],
            headers:[
                { text: '姓名', align: 'center', value: 'userName' },
                { text: '电话号码', align: 'center', value: 'userNumber' },
                { text: '签字链接', align: 'center', value: 'signUrl' },
            ]
        }
    },
    mounted(){
        //  document.cookie = "key=value; SameSite=None; Secure"
        this.ywbh = this.$route.query.ywbh
        this.$loading.show()
        let isshow = false
        this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh}).then(res=>{
           let qianziArr = res.signUrlData
           this.listData = res.signUrlData
           qianziArr.forEach(item=>{
               if(item.userNumber == this.grInfo.zjhm){
                   this.href  =  item.signUrl
                   this.isLoad = false
                   isshow =true
               }
           })
         
           if(!isshow){
               this.$message.error('您没有相关业务信息')
               this.$router.repalce('/index')
           }
        })
    },
}
</script>

<style scoped>
 .iframe{
     height:100%;
 }
</style>