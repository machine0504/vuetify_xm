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
            data:{},
        }
    },
    async mounted(){
        // await this.getYwdy()
        // this.$loading.show()
        // this.saveCreatYwFn()
        if(localStorage.getItem("dwgl_ywbh")){
             localStorage.removeItem('dwgl_ywbh')
        }
       
        this.$bit.router.replace('/detail_dwgl', { ywxh: this.$route.query.ywxh });
    },
    methods:{
        getYwdy(){
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						
						
						reslove()
				})
			})
		},
      async init(callback){
			this.data.jd_gr = []
			this.data.ywxh = this.ywxh
			this.data.hd = {};
			this.data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh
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
					//kfqyInfo.grxx.push(ss)
					kfqyInfo.qllb = '所有权'
				});	
				this.data.jd_gr.push(kfqyInfo)

				if(this.jdrData.length == 0){
				 await this.$http.get("/v1/user/getSession").then(res => {
						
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
						
					}).catch(err=>{
						
					});
				}
				this.data.jd_ql = {};
				this.data.jd_ql.syq = [];
				this.data.jd_ql.dyq = [];
				this.data.jd_ql.xzq = [];
				this.data.jd_ql.yyq = [];
				for(let i = 0; this.jdrData.length > i; i++){
					if(this.jdrData[i].grlb == "出让方"){//出让方
						let syq = {...this.jdrData[i],qllb:"所有权",gyqk:"单独所有"};
						this.data.jd_ql.syq.push(syq);
						syq.qllb = "抵押权"
						this.data.jd_ql.dyq.push(syq);
						syq.qllb = "限制权"
						this.data.jd_ql.xzq.push(syq);
						syq.qllb = "用益权"
						this.data.jd_ql.yyq.push(syq);
					}
				}
                
				this.data.jd_f = {}
                this.data.jd_f.zl = '宗地拟坐落'
                this.data.jd_f.zddjdydm = '999999'
				this.data.jd_f.zhlist = []
				this.data.jd_f.zhlist.push({
                    zl:'幢虚拟坐落',
                    zhdjdydm:'999999'
                })
				this.data.jd_f.zhlist[0].hlist= []
				this.data.jd_f.zhlist[0].hlist.push({zl:'房屋虚拟坐落',hdjdydm:'999999'})
				this.kaifaqiye = this.data.jd_gr[0]
               
                this.kaifaqiye.grxx.push(this.fzr)
                this.kaifaqiye.grxx.push(this.dlr)
				
		},
        
       
    }
}
</script>