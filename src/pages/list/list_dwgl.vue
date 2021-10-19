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
			params:{}
        }
    },
    async mounted(){
     
       //  this.init()
	   this.$loading.show()
	  this.params = this.$route.query.params
      this.init()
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
						 this.$bit.router.replace('/detail_dwgl', { ywxh: this.$route.query.ywxh });
				})
			})
		},
      async init(callback){
		  console.log(this.params)
			this.data.jd_gr = []
			this.data.ywxh = this.params.ywxh
			this.data.hd = {};
			this.data.hd.ywxlxh = 21211
			let kfqyInfo = {
				grxx:[]
			}
			let faren = {
				grlb: "法定代表人",
				zjlb:'居民身份证',
				zjhm:"",
                js:"法定代表人",
				grqch: this.params.fddbrqc,
			}
			let fzren = {
				grlb: "法定代理人",
				zjlb:'居民身份证',
				zjhm:this.params.fzrzjhm,
                js:"法定代理人",
				grqch: this.params.fzrqch,
				lxdh:this.params.fzrlxdh,
			
			}
			kfqyInfo.grxx.push(fzren)
			kfqyInfo.grxx.push(faren)
			
			kfqyInfo.dwlb = '开发企业'
			kfqyInfo.dwxh = null
			kfqyInfo.dwqch = this.params.dwqch
			kfqyInfo.grlb = '出让方'
			kfqyInfo.qllb = '所有权'
			kfqyInfo.zjlb = '统一社会信用代码'
			kfqyInfo.dz = this.params.txdz
			kfqyInfo.zjhm = this.params.zjhm
			kfqyInfo.zzjgdm = this.params.zzjgdm
			kfqyInfo.sshy = this.params.sshy
			kfqyInfo.yyzz = this.params.yyzz
			kfqyInfo.lxdh = this.params.dwlxdh
			kfqyInfo.zzzjhm = this.params.qyzzzsh
				
				this.data.jd_gr.push(kfqyInfo)
				
				let aaa = {};
				aaa.grlb = "出让方";
				aaa.grqch = this.params.dwqch;
				aaa.zjhm = this.params.zjhm;
				aaa.zjlb = '统一社会信用代码';
				aaa.lxdh = this.params.lxdh;
				this.jdrData.push(aaa);
						
					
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
				this.$loading.show()
			    this.$api.saveData(this.data).then(res=>{
					this.$loading.show()
					this.$api.queryDetailData({ywbh:res}).then(yxh=>{
						this.$loading.show()
						this.$http.post('/organization/create/relation',{ywbh:res,dwxh:yxh.jd_gr[0].dwxh}).then(resm=>{
							this.$loading.show()
							this.$router.replace({path:'/detail_dtyq_ywbh',query:{ywbh:res,ywxh:this.params.ywxh}})
						})
					})
				})
   		},
        
       
    }
}
</script>