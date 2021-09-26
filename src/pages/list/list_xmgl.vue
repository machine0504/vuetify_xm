<template>
    <div></div>
</template>

<script>
export default {
    name:'list_xmgl',
    data(){
        return {
            jdrData:[],
            ywdy:null,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
        }
    },
    async mounted(){
        // await this.getYwdy()
        // this.$loading.show()
        // this.saveCreatYwFn()
        if(localStorage.getItem("xmgl_ywbh")){
             localStorage.removeItem('xmgl_ywbh')
        }
       
        this.$bit.router.replace('/detail_xmgl', { ywxh: this.$route.query.ywxh });
    },
    methods:{
        getYwdy(){
			return new Promise((reslove,reject)=>{
                 this.$loading.show()
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						
						
						reslove()
				})
			})
		},
        async setJdrData(){
			this.jdrData = []
			//获取将登人从getSession
				if(this.jdrData.length == 0){
				 await this.$http.get("/v1/user/getSession").then(res => {
						console.log("res");
						console.log(res);
						let aaa = {};
						if(res.dwinfo){
							aaa.grlb = "出让方";
							aaa.grqch = res.dwinfo.dwqch;
							aaa.zjhm = res.dwinfo.zjhm;
							aaa.zjlb = res.dwinfo.zjlb;
							aaa.lxdh = res.dwinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}else{
							aaa.grlb = "出让方";
							aaa.grqch = res.userinfo.grqch;
							aaa.zjhm = res.userinfo.zjhm;
							aaa.zjlb = res.userinfo.zjlb;
							aaa.lxdh = res.userinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}
						this.jdrData.push(aaa);
						console.log(this.jdrData)
					}).catch(err=>{
						console.log(err);
					});
				}
		},
        async saveCreatYwFn() {
			document.activeElement.blur();
			this.$loading.show();
			
			await this.setJdrData();
			//组装数据
			let data = {};
			data.ywbh = '';
			data.ywxh = this.$route.query.ywxh;
			//活动
			data.hd = {};
			data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh; //业务序号细类
			//将登人 
			data.jd_gr = [];
			// await data.jd_gr.push(this.setSrf(this.jdrData))
				console.log(this.grInfo)
				let kfqyInfo = {}
				await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					kfqyInfo = {...res}
					kfqyInfo.fddbr.grxh = null;
					kfqyInfo.fddbr.dwxh = null;
					kfqyInfo.dwlb = '开发企业'
					kfqyInfo.grxx = [kfqyInfo.fddbr]
					kfqyInfo.dwxh = null
					kfqyInfo.grqch = this.grInfo.dwinfo.dwqch
					kfqyInfo.grlb = '出让方'
					
					delete kfqyInfo.fddbr
					delete kfqyInfo.js
					let ss = JSON.parse(JSON.stringify(this.grInfo))
					delete ss.dwinfo
					ss.grlb = '法定代理人'
					ss.grxh = null
					ss.dwxh = null
					kfqyInfo.grxx.push(ss)
					kfqyInfo.qllb = '所有权'
				});
				console.log(kfqyInfo)
				data.jd_gr.push(kfqyInfo)
			
				//将登权利（从将登人里面取得）
				data.jd_ql = {};
				data.jd_ql.syq = [];
				data.jd_ql.dyq = [];
				data.jd_ql.xzq = [];
				data.jd_ql.yyq = [];
				for(let i = 0; this.jdrData.length > i; i++){
					if(this.jdrData[i].grlb == "出让方"){//出让方
						let syq = {...this.jdrData[i],qllb:"所有权",gyqk:"单独所有"};
						
						data.jd_ql.syq.push(syq);
						syq.qllb = "抵押权"
						data.jd_ql.dyq.push(syq);
						syq.qllb = "限制权"
						data.jd_ql.xzq.push(syq);
						syq.qllb = "用益权"
						data.jd_ql.yyq.push(syq);
					}
				}
			
				
					//将登房
				data.jd_f = {};
				
				data.zjr = [];
				
			
				 this.$loading.show();
				 this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						this.$loading.show();
						
						this.$bit.router.push('/detail_xmgl', { ywbh: res, ywxh: this.$route.query.ywxh });
					}).catch(async err => {
						 this.$loading.hide();
					});
			
		},
    }
}
</script>