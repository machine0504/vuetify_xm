<template>
    <div class='page'>
        <div class='ycsksb-box'>
            <div class='pdf-content'>
                <div ref='pdfdiv' :id="`demo_`"></div>
            </div>
        </div>
        <div class='button-box'>
            	<v-btn   class='huituianniu' rounded @click="huitui"> 取消</v-btn>
                <v-btn class='tijiaoanniu' rounded @click='tijiao' style='margin-left:30px'>同意</v-btn>
        </div>
    </div>
</template>

<script>
import Pdfh5 from 'pdfh5';
import axios from 'axios';
export default {
    name:'YCsksb',
    data(){
        return {
            ywbh:'',
            versionType:window.baseConfig.versionType,
        }
    },
    mounted(){
        this.ywbh = this.$route.query.ywbh
        this.initceshi()
    },
    methods:{
        initceshi(){
            this.$loading.show()
            this.$http.post('/electronicPhotoLib/dzzzsl/findTaxDeclarationForm',{ywbh:this.ywbh}).then(res=>{
                let pdfurl = window.baseConfig.baseUrl + `/file/download?id=${res.wjxh}`
                axios.get(pdfurl, {responseType: 'arraybuffer'}).then(res => {
                    this.pdfh5 = new Pdfh5(`#demo_`, {
                        data: res.data
                    });
                });
            })
      
            
        },
        async tijiao(){
            this.$loading.show()
            if(this.versionType.indexOf('连云港')>=0){
                this.$http.post('/sfzj/taxDeclaration', { ywbh: this.ywbh }).then(res=>{
                    this.$message.success('税款申报成功')
                    this.$router.replace(`/goPay?ywbh=${this.ywbh}&ywxh=${this.$route.query.ywxh}`)
                })
            }else{
                let flowid =  await this.$http.post( '/adiAllPost/dsj-dzyq-scqzwj', {ywbh: this.ywbh} )
                await this.$http.post( '/jgdzqz/tlbcdzqzflowid', {ywbh: this.ywbh,flowId: flowid.flowId} )
                this.$loading.show()
                this.$http.post('/jgdzqz/tldzqzxz', {ywbh: this.ywbh} ).then(res=>{
                    this.$loading.show()
                    this.$http.post('/sfzj/taxDeclaration', { ywbh: this.ywbh }).then(res=>{
                        this.$message.success('税款申报成功')
                        this.$router.replace(`/goPay?ywbh=${this.ywbh}&ywxh=${this.$route.query.ywxh}`)
                    })
                })
            }
            
           
            
        },
        huitui(){
            if(this.$route.query.pos){
                this.$router.replace(`/goPosPay?ywbh=${this.ywbh}&ywxh=${this.$route.query.ywxh}`)
            }else{
                this.$router.replace(`/goPay?ywbh=${this.ywbh}&ywxh=${this.$route.query.ywxh}`)
            }
            
        },
    }

}
</script>

<style lang="scss" scoped>
@import '../thirdLogin/suxiaodeng/pdfh5.css';
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
   
    height: 100%;
}
.ycsksb-box{
    overflow: hidden;
    box-sizing: border-box;
    height: 800px;
    height: calc(100% - 120px);
}
.pdf-content{
    height: 100%;
    overflow-y: scroll;
    padding-bottom: 30px;
}
.button-box{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}        
</style>